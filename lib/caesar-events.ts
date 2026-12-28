// Dispatch this on window from anywhere on the page to open the Caesar chat.
// Pass a question in the detail to send it as soon as the chat opens.
export const CAESAR_OPEN_EVENT = "caesar:open";

export type CaesarOpenDetail = { question?: string };
