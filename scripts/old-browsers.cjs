/** PostCSS plugin: writes what browsers from 2020 understand next to the newer CSS the styles use. */
const { list } = require('postcss');

const PHYSICAL_PROPERTIES = {
  'margin-inline': ['margin-left', 'margin-right'],
  'margin-block': ['margin-top', 'margin-bottom'],
  'padding-inline': ['padding-left', 'padding-right'],
  'padding-block': ['padding-top', 'padding-bottom'],
  inset: ['top', 'right', 'bottom', 'left'],
  'inset-inline': ['left', 'right'],
  'inset-block': ['top', 'bottom'],
  'inset-block-start': ['top'],
  'inset-block-end': ['bottom'],
};
const WHOLE_VALUE_PROPERTIES = { 'border-block': ['border-top', 'border-bottom'] };
/** Left and right swap in Arabic, so newer browsers must not see these next to the logical one. */
const ONE_SIDED_PROPERTIES = { 'inset-inline-start': 'left', 'inset-inline-end': 'right' };
const MOVEMENT_PROPERTIES = ['translate', 'scale', 'rotate'];
const VISIBLE_AREA_UNIT = /(\d)[sd](vh|vw)\b/g;

/** Browsers before 2022 throw away the whole block, so the build stops instead. */
function refuseRangeQuery(rule) {
  if (/[<>]/.test(rule.params)) {
    throw rule.error('Older browsers ignore this query. Write it with min-width and max-width.');
  }
}

function addPhysical(declaration) {
  const properties = PHYSICAL_PROPERTIES[declaration.prop];
  if (properties) {
    const values = list.space(declaration.value);
    properties.forEach((prop, index) => declaration.cloneBefore({ prop, value: values[index] ?? values[index - 2] ?? values[0] }));
  }
  WHOLE_VALUE_PROPERTIES[declaration.prop]?.forEach((prop) => declaration.cloneBefore({ prop }));
}

function addOneSided(declaration, nodes) {
  const prop = ONE_SIDED_PROPERTIES[declaration.prop];
  if (prop) {
    addWhereUnknown(declaration, { condition: 'inset-inline: 0', prop, value: declaration.value }, nodes);
  }
}

/** A value with a variable is only judged when it is used, too late to fall back to an earlier line. */
function addWindowUnits(declaration, nodes) {
  const value = declaration.value.replace(VISIBLE_AREA_UNIT, '$1$2');
  if (value !== declaration.value) {
    addWhereUnknown(declaration, { condition: 'height: 100svh', prop: declaration.prop, value }, nodes);
  }
}

/** Transform and translate add up, so the older one may only apply where the newer one is unknown. */
function addTransform(declaration, nodes) {
  if (MOVEMENT_PROPERTIES.includes(declaration.prop) && !isInsideKeyframes(declaration.parent)) {
    const value = `${declaration.prop}(${list.space(declaration.value).join(', ')})`;
    addWhereUnknown(declaration, { condition: 'translate: 0', prop: 'transform', value }, nodes);
  }
}

function addWhereUnknown(declaration, { condition, prop, value }, { AtRule, Rule, Declaration }) {
  const rule = declaration.parent;
  const fallback = new Rule({ selector: rule.selector });
  fallback.append(new Declaration({ prop, value }));
  const supports = new AtRule({ name: 'supports', params: `not (${condition})` });
  supports.append(fallback);
  rule.after(supports);
}

function isInsideKeyframes(rule) {
  return rule.parent?.type === 'atrule' && rule.parent.name.endsWith('keyframes');
}

const plugin = () => ({
  postcssPlugin: 'old-browsers',
  OnceExit(root, { AtRule, Rule, Declaration }) {
    root.walkAtRules('media', refuseRangeQuery);
    const declarations = [];
    root.walkDecls((declaration) => declarations.push(declaration));
    declarations.forEach((declaration) => {
      addPhysical(declaration);
      addOneSided(declaration, { AtRule, Rule, Declaration });
      addWindowUnits(declaration, { AtRule, Rule, Declaration });
      addTransform(declaration, { AtRule, Rule, Declaration });
    });
  },
});
plugin.postcss = true;

module.exports = plugin;
