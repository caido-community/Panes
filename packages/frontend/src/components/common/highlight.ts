import { HighlightStyle } from "@codemirror/language";
import { tags } from "@lezer/highlight";

export const tokenHighlightStyle = HighlightStyle.define([
  {
    tag: [tags.keyword, tags.operatorKeyword],
    color: "var(--color-syntax-js-keyword)",
  },
  {
    tag: [tags.string, tags.special(tags.string), tags.regexp],
    color: "var(--color-syntax-string)",
  },
  { tag: tags.number, color: "var(--color-syntax-number)" },
  {
    tag: [tags.bool, tags.null, tags.atom],
    color: "var(--color-syntax-boolean)",
  },
  {
    tag: [tags.propertyName, tags.attributeName],
    color: "var(--color-syntax-property)",
  },
  {
    tag: [tags.typeName, tags.className, tags.tagName],
    color: "var(--color-syntax-js-type)",
  },
  {
    tag: [tags.definition(tags.variableName), tags.function(tags.variableName)],
    color: "var(--color-syntax-js-variable)",
  },
  {
    tag: [tags.constant(tags.name), tags.standard(tags.name)],
    color: "var(--color-syntax-constant)",
  },
  {
    tag: tags.comment,
    color: "var(--color-syntax-comment)",
    fontStyle: "italic",
  },
  {
    tag: [tags.meta, tags.processingInstruction],
    color: "var(--color-syntax-meta)",
  },
  { tag: tags.punctuation, color: "var(--color-syntax-punctuation)" },
  { tag: tags.heading, fontWeight: "bold" },
  { tag: tags.emphasis, fontStyle: "italic" },
  { tag: tags.strong, fontWeight: "bold" },
  { tag: tags.link, textDecoration: "underline" },
  { tag: tags.invalid, color: "var(--color-fg-danger)" },
]);
