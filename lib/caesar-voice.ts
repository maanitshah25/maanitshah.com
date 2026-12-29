// Caesar is told never to use em or en dashes, but a model can slip. This is
// the backstop: no dash of that kind reaches a visitor.
export function stripDashes(text: string): string {
  return text
    // Number ranges: "2024–2026" reads as "2024 to 2026".
    .replace(/(\d)\s*[\u2012-\u2015]\s*(?=\d)/g, "$1 to ")
    // A dash opening a line is a list marker or a stray, so drop it.
    .replace(/^[^\S\n]*[\u2012-\u2015]+[^\S\n]*/gm, "")
    // A dash after punctuation, or closing a line, needs no comma.
    .replace(/([.,!?:;])[^\S\n]*[\u2012-\u2015]+[^\S\n]*/g, "$1 ")
    .replace(/[^\S\n]*[\u2012-\u2015]+[^\S\n]*$/gm, ".")
    // Typed stand-ins (" -- " and " - ") read as dashes too.
    .replace(/[^\S\n]+-{1,2}[^\S\n]+/g, ", ")
    .replace(/[^\S\n]*[\u2012-\u2015]+[^\S\n]*/g, ", ")
    .trim();
}
