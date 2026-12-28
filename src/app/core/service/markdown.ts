import type { MarkdownBlock, MarkdownItem, MarkdownLine, MarkdownText } from '../models/ai-work/markdown';

interface BlockResult {
  block: MarkdownBlock;
  /** The first line after the block. */
  next: number;
}

const FRONT_MATTER = /^---\n[\s\S]*?\n---\n/;
const PAGE_TITLE = /^\s*# .+\n/;
const HEADING = /^(#{2,6}) (.+)$/;
const LIST_ITEM = /^(\s*)(?:[-*]|(\d+)\.)\s+(.+)$/;
const FENCE = /^\s*```/;
const TABLE_ROW = /^\s*\|/;
/** Stands in for a bar that belongs to the text of a cell. */
const ESCAPED_BAR = '\u0000';
const STYLED_TEXT = /(`[^`]+`|\*\*.+?\*\*|\*[^*\s][^*]*\*)/;

/** Reads the parts of Markdown that the skill files use. The page shows the title itself, so it is left out. */
export function parseMarkdown(source: string): readonly MarkdownBlock[] {
  const lines = source.replaceAll('\r\n', '\n').replace(FRONT_MATTER, '').replace(PAGE_TITLE, '').split('\n');
  const blocks: MarkdownBlock[] = [];
  let index = 0;
  while (index < lines.length) {
    if (!lines[index].trim()) {
      index++;
      continue;
    }
    const { block, next } = readBlock(lines, index);
    blocks.push(block);
    index = next;
  }
  return blocks;
}

function readBlock(lines: readonly string[], index: number): BlockResult {
  const heading = HEADING.exec(lines[index]);
  if (heading) {
    return { block: { kind: 'heading', level: heading[1].length, line: parseLine(heading[2]) }, next: index + 1 };
  }
  if (FENCE.test(lines[index])) {
    return readCode(lines, index);
  }
  if (TABLE_ROW.test(lines[index])) {
    return readTable(lines, index);
  }
  return LIST_ITEM.test(lines[index]) ? readList(lines, index) : readParagraph(lines, index);
}

function readCode(lines: readonly string[], index: number): BlockResult {
  const end = findEnd(lines, index + 1, (line) => FENCE.test(line));
  return { block: { kind: 'code', text: lines.slice(index + 1, end).join('\n') }, next: end + 1 };
}

function readTable(lines: readonly string[], index: number): BlockResult {
  const next = findEnd(lines, index, (line) => !TABLE_ROW.test(line));
  const [head, , ...rows] = lines.slice(index, next).map(parseRow);
  return { block: { kind: 'table', head, rows }, next };
}

function readList(lines: readonly string[], index: number): BlockResult {
  const next = findEnd(lines, index, (line) => !LIST_ITEM.test(line));
  const matches = lines.slice(index, next).map((line) => LIST_ITEM.exec(line)!);
  const start = Number(matches[0][2] ?? 1);
  return { block: { kind: 'list', isOrdered: matches[0][2] !== undefined, start, items: nestItems(matches) }, next };
}

function nestItems(matches: readonly RegExpExecArray[]): readonly MarkdownItem[] {
  const items: { line: MarkdownLine; nested: MarkdownLine[] }[] = [];
  for (const [, indent, , text] of matches) {
    const parent = indent ? items[items.length - 1] : undefined;
    if (parent) {
      parent.nested.push(parseLine(text));
    } else {
      items.push({ line: parseLine(text), nested: [] });
    }
  }
  return items;
}

function readParagraph(lines: readonly string[], index: number): BlockResult {
  const next = findEnd(lines, index + 1, startsBlock);
  return { block: { kind: 'paragraph', line: parseLine(lines.slice(index, next).join(' ')) }, next };
}

function startsBlock(line: string): boolean {
  return !line.trim() || [HEADING, FENCE, TABLE_ROW, LIST_ITEM].some((pattern) => pattern.test(line));
}

function findEnd(lines: readonly string[], from: number, isEnd: (line: string) => boolean): number {
  let index = from;
  while (index < lines.length && !isEnd(lines[index])) {
    index++;
  }
  return index;
}

function parseRow(row: string): readonly MarkdownLine[] {
  return row
    .trim()
    .replace(/^\||\|$/g, '')
    .replaceAll('\\|', ESCAPED_BAR)
    .split('|')
    .map((cell) => parseLine(cell.replaceAll(ESCAPED_BAR, '|').trim()));
}

function parseLine(text: string): MarkdownLine {
  return text.split(STYLED_TEXT).filter(Boolean).map(parseText);
}

function parseText(part: string): MarkdownText {
  if (part.length > 2 && part.startsWith('`') && part.endsWith('`')) {
    return { kind: 'code', text: part.slice(1, -1) };
  }
  if (part.length > 4 && part.startsWith('**') && part.endsWith('**')) {
    return { kind: 'strong', text: part.slice(2, -2).replaceAll('`', '') };
  }
  if (part.length > 2 && part.startsWith('*') && part.endsWith('*')) {
    return { kind: 'emphasis', text: part.slice(1, -1).replaceAll('`', '') };
  }
  return { kind: 'text', text: part };
}
