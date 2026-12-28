export interface MarkdownText {
  kind: 'text' | 'code' | 'strong' | 'emphasis';
  text: string;
}

export type MarkdownLine = readonly MarkdownText[];

export interface MarkdownItem {
  line: MarkdownLine;
  nested: readonly MarkdownLine[];
}

export type MarkdownBlock =
  | { kind: 'heading'; level: number; line: MarkdownLine }
  | { kind: 'paragraph'; line: MarkdownLine }
  | { kind: 'code'; text: string }
  | { kind: 'list'; isOrdered: boolean; start: number; items: readonly MarkdownItem[] }
  | { kind: 'table'; head: readonly MarkdownLine[]; rows: readonly (readonly MarkdownLine[])[] };
