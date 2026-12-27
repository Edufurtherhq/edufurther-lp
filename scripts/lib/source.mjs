/**
 * Reads a TypeScript or JavaScript file as a syntax tree, so a check can tell
 * code, comments, strings and JSX text apart. A regex cannot: an apostrophe in
 * JSX text, or the // in a URL, looks like the start of something else.
 */
import ts from 'typescript';

const KINDS = {
  ts: ts.ScriptKind.TS,
  mts: ts.ScriptKind.TS,
  tsx: ts.ScriptKind.TSX,
  js: ts.ScriptKind.JSX,
  mjs: ts.ScriptKind.JSX,
  jsx: ts.ScriptKind.JSX,
};

/** The syntax tree of `source`; the file name's extension picks the grammar. */
export function parseSource(fileName, source) {
  const kind = KINDS[fileName.split('.').pop()] ?? ts.ScriptKind.TSX;
  return ts.createSourceFile(fileName, source, ts.ScriptTarget.Latest, true, kind);
}

/** Calls `visit` on every node, parents first. */
function walkNodes(root, visit) {
  visit(root);
  ts.forEachChild(root, (child) => walkNodes(child, visit));
}

/** The 1-based line of a character offset. */
export const lineAt = (tree, pos) => tree.getLineAndCharacterOfPosition(pos).line + 1;

const isText = (node) =>
  ts.isStringLiteral(node) ||
  ts.isNoSubstitutionTemplateLiteral(node) ||
  ts.isTemplateHead(node) ||
  ts.isTemplateMiddle(node) ||
  ts.isTemplateTail(node);

/** Strings and the literal parts of templates, as { node, raw, start }. */
export function stringsIn(tree) {
  const found = [];
  walkNodes(tree, (node) => {
    if (isText(node)) found.push({ node, raw: node.getText(tree), start: node.getStart(tree) });
  });
  return found;
}

/** Text written between JSX tags, as { node, raw, start }. */
export function jsxTextIn(tree) {
  const found = [];
  walkNodes(tree, (node) => {
    if (ts.isJsxText(node)) found.push({ node, raw: node.getFullText(tree), start: node.pos });
  });
  return found;
}

/** Every module a file names: import, export from, import(), require(), import types. */
export function importsIn(tree) {
  const found = [];
  walkNodes(tree, (node) => {
    let spec;
    if (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) spec = node.moduleSpecifier;
    else if (ts.isExternalModuleReference(node)) spec = node.expression;
    else if (ts.isImportTypeNode(node)) spec = node.argument.literal;
    else if (
      ts.isCallExpression(node) &&
      (node.expression.kind === ts.SyntaxKind.ImportKeyword ||
        (ts.isIdentifier(node.expression) && node.expression.text === 'require'))
    )
      spec = node.arguments[0];
    if (spec && ts.isStringLiteralLike(spec))
      found.push({ spec: spec.text, line: lineAt(tree, spec.getStart(tree)) });
  });
  return found;
}

/** The JSX attribute or object key a string is the value of, or null. */
export function ownerName(node) {
  let at = node.parent;
  while (
    at &&
    (ts.isJsxExpression(at) ||
      ts.isTemplateExpression(at) ||
      ts.isTemplateSpan(at) ||
      ts.isConditionalExpression(at) ||
      ts.isParenthesizedExpression(at) ||
      ts.isAsExpression(at))
  )
    at = at.parent;
  if (at && (ts.isJsxAttribute(at) || ts.isPropertyAssignment(at))) return at.name.text ?? null;
  return null;
}
