/** PostCSS plugin: writes what browsers from 2020 understand next to the newer CSS the styles use. */
const { list } = require('postcss');

const PHYSICAL_PROPERTIES = {
  'margin-inline': ['margin-left', 'margin-right'],
  'margin-block': ['margin-top', 'margin-bottom'],
  'padding-inline': ['padding-left', 'padding-right'],
  'padding-block': ['padding-top', 'padding-bottom'],
  'inset-inline': ['left', 'right'],
  'inset-block': ['top', 'bottom'],
  'inset-inline-start': ['left'],
  'inset-inline-end': ['right'],
  'inset-block-start': ['top'],
  'inset-block-end': ['bottom'],
};
const WHOLE_VALUE_PROPERTIES = { 'border-block': ['border-top', 'border-bottom'] };
const MOVEMENT_PROPERTIES = ['translate', 'scale', 'rotate'];
const VISIBLE_AREA_UNIT = /(\d)[sd](vh|vw)\b/g;

function addPhysical(declaration) {
  const properties = PHYSICAL_PROPERTIES[declaration.prop];
  if (properties) {
    const values = list.space(declaration.value);
    properties.forEach((prop, index) => declaration.cloneBefore({ prop, value: values[index] ?? values[0] }));
  }
  WHOLE_VALUE_PROPERTIES[declaration.prop]?.forEach((prop) => declaration.cloneBefore({ prop }));
}

function addWindowUnits(declaration) {
  const value = declaration.value.replace(VISIBLE_AREA_UNIT, '$1$2');
  if (value !== declaration.value) {
    declaration.cloneBefore({ value });
  }
}

/** Transform and translate add up, so the older one may only apply where the newer one is unknown. */
function addTransform(declaration, { AtRule, Rule, Declaration }) {
  const rule = declaration.parent;
  if (!MOVEMENT_PROPERTIES.includes(declaration.prop) || isInsideKeyframes(rule)) {
    return;
  }
  const value = `${declaration.prop}(${list.space(declaration.value).join(', ')})`;
  const fallback = new Rule({ selector: rule.selector });
  fallback.append(new Declaration({ prop: 'transform', value }));
  const supports = new AtRule({ name: 'supports', params: 'not (translate: 0)' });
  supports.append(fallback);
  rule.after(supports);
}

function isInsideKeyframes(rule) {
  return rule.parent?.type === 'atrule' && rule.parent.name.endsWith('keyframes');
}

const plugin = () => ({
  postcssPlugin: 'old-browsers',
  OnceExit(root, { AtRule, Rule, Declaration }) {
    const declarations = [];
    root.walkDecls((declaration) => declarations.push(declaration));
    declarations.forEach((declaration) => {
      addPhysical(declaration);
      addWindowUnits(declaration);
      addTransform(declaration, { AtRule, Rule, Declaration });
    });
  },
});
plugin.postcss = true;

module.exports = plugin;
