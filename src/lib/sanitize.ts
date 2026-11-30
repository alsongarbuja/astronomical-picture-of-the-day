import sanitizeHtml from "sanitize-html";

export function cleanExplanation(html: string = "") {
  return sanitizeHtml(html, {
    allowedTags: ["a", "b", "i", "em", "strong", "br", "p"],
    allowedAttributes: { a: ["href", "rel", "target"] },
    allowedSchemes: ["http", "https"],
    transformTags: {
      a: sanitizeHtml.simpleTransform("a", {
        rel: "noopener noreferrer",
        target: "_blank",
      }),
    },
  });
}