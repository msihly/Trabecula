const CSS_OBJ_VAR_NAMES = ["classes", "css"];

const getBasicIdentifier = (node) => {
  if (node.type === "Identifier") return node.name;
  else if (node.type === "Literal") return node.value;
  else if (node.type === "TemplateLiteral")
    return node.expressions.length ? null : node.quasis[0].value.raw;
  else return null;
};

const getDirectClassName = (node) =>
  node.object.type === "Identifier" && CSS_OBJ_VAR_NAMES.includes(node.object.name)
    ? getBasicIdentifier(node.property)
    : null;

const getPropsClassName = (node) => {
  const { parent } = node;

  const classesName = getBasicIdentifier(node.property);
  if (!classesName || !CSS_OBJ_VAR_NAMES.includes(classesName)) return null;
  if (parent.type !== "MemberExpression") return null;
  if (node.object.object && node.object.object.type !== "ThisExpression") return null;

  const propsName = getBasicIdentifier(parent.object);
  if (propsName && propsName !== "props") return null;
  if (!propsName && parent.object.type !== "MemberExpression") return null;
  if (parent.parent.type === "MemberExpression") return null;

  return getBasicIdentifier(parent.property);
};

const getStylesObject = (styles) => {
  if (styles?.type === "ObjectExpression") return styles;
  else if (styles?.type === "ArrowFunctionExpression" && styles.body.type === "ObjectExpression")
    return styles.body;
  else if (styles?.type === "ArrowFunctionExpression" && styles.body.type === "BlockStatement")
    return styles.body.body.find(
      (bodyNode) =>
        bodyNode.type === "ReturnStatement" && bodyNode.argument?.type === "ObjectExpression",
    )?.argument;
  else return undefined;
};

const unusedClasses = {
  meta: {
    messages: { unused: "Class `{{name}}` is unused" },
    schema: [],
    type: "problem",
  },
  create: (context) => {
    const definedClasses = new Map();
    const usedClasses = new Set();

    return {
      CallExpression: (node) => {
        if (node.callee.name !== "makeClasses") return;

        const stylesObj = getStylesObject(node.arguments[0]);
        if (!stylesObj) return;

        stylesObj.properties.forEach((property) => {
          if (property.computed || property.type === "SpreadElement") return;
          definedClasses.set(property.key.value || property.key.name, property);
        });
      },
      MemberExpression: (node) => {
        const className = getDirectClassName(node) ?? getPropsClassName(node);
        if (className) usedClasses.add(className);
      },
      "Program:exit": () => {
        definedClasses.forEach((property, name) => {
          if (!usedClasses.has(name))
            context.report({ data: { name }, messageId: "unused", node: property });
        });
      },
    };
  },
};

module.exports = { rules: { "unused-classes": unusedClasses } };
