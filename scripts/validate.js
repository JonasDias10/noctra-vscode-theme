const { readFileSync } = require("node:fs");
const path = require("node:path");

const DEPRECATED_KEYS = [
  "chat.inputWorkingBorderColor2",
  "chat.inputWorkingBorderColor3",
  "chat.voiceSpeakingGlow",
  "editorActiveLineNumber.foreground",
  "editorIndentGuide.activeBackground",
  "editorIndentGuide.background",
  "modernActivityBar.activeBackground",
  "modernActivityBar.activeForeground",
  "modernActivityBar.hoverBackground",
  "modernActivityBar.hoverForeground",
  "quickInput.list.focusBackground",
];
const TRANSPARENT_KEYS = [
  "chat.findMatchBackground",
  "chat.findMatchHighlightBackground",
  "chat.linesAddedForeground",
  "chat.linesRemovedForeground",
  "chat.requestBubbleBackground",
  "chat.requestBubbleHoverBackground",
  "chat.requestCodeBorder",
  "chat.voiceGlowBaseColor",
  "chat.voiceListeningGlow",
  "chat.voiceSpeakingGlow",
  "commandCenter.debuggingBackground",
  "diffEditor.insertedLineBackground",
  "diffEditor.insertedTextBackground",
  "diffEditor.removedLineBackground",
  "diffEditor.removedTextBackground",
  "editor.findMatchHighlightBackground",
  "editor.findRangeHighlightBackground",
  "editor.findRangeHighlightBorder",
  "editor.foldBackground",
  "editor.hoverHighlightBackground",
  "editor.inactiveSelectionBackground",
  "editor.rangeHighlightBackground",
  "editor.selectionHighlightBackground",
  "editor.symbolHighlightBackground",
  "editor.wordHighlightBackground",
  "editor.wordHighlightStrongBackground",
  "editor.wordHighlightTextBackground",
  "editorError.background",
  "editorInfo.background",
  "editorOverviewRuler.findMatchForeground",
  "editorOverviewRuler.rangeHighlightForeground",
  "editorOverviewRuler.selectionHighlightForeground",
  "editorOverviewRuler.wordHighlightForeground",
  "editorOverviewRuler.wordHighlightStrongForeground",
  "editorOverviewRuler.wordHighlightTextForeground",
  "editorWarning.background",
  "inlineEdit.modifiedBackground",
  "inlineEdit.modifiedChangedLineBackground",
  "inlineEdit.modifiedChangedTextBackground",
  "inlineEdit.originalBackground",
  "inlineEdit.originalChangedLineBackground",
  "inlineEdit.originalChangedTextBackground",
  "merge.commonContentBackground",
  "merge.commonHeaderBackground",
  "merge.currentContentBackground",
  "merge.currentHeaderBackground",
  "merge.incomingContentBackground",
  "merge.incomingHeaderBackground",
  "minimap.findMatchHighlight",
  "minimap.selectionHighlight",
  "minimap.selectionOccurrenceHighlight",
  "terminal.dropBackground",
  "terminal.findMatchBackground",
  "terminal.findMatchHighlightBackground",
];
const HEX = /^#([0-9a-f]{6}|[0-9a-f]{8})$/i;
const FONT_STYLE = /^(|(italic|bold|underline|strikethrough)( (italic|bold|underline|strikethrough))*)$/;

const root = path.join(__dirname, "..");
const readJson = (file) => JSON.parse(readFileSync(path.join(root, file), "utf8"));

const errors = readJson("package.json").contributes.themes.flatMap(({ path: file }) => {
  const { colors, tokenColors } = readJson(file);
  const colorErrors = Object.entries(colors).flatMap(([key, value]) => [
    ...(DEPRECATED_KEYS.includes(key) ? [`${file}: deprecated key ${key}`] : []),
    ...(TRANSPARENT_KEYS.includes(key) && !/^#.{6}(?!ff).{2}$/i.test(value)
      ? [`${file}: ${key} must be transparent`]
      : []),
    ...(HEX.test(value) ? [] : [`${file}: invalid color ${key}: ${value}`]),
  ]);
  const tokenErrors = tokenColors
    .filter(({ settings }) => !FONT_STYLE.test(settings.fontStyle ?? ""))
    .map(({ settings }) => `${file}: invalid fontStyle "${settings.fontStyle}"`);
  return [...colorErrors, ...tokenErrors];
});

if (errors.length > 0) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log("Theme is valid");
