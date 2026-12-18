/**
 * The text type of the MniDrums dictionaries (the core's `msg` helper builds
 * these). A text with values is a template that can be called like a function:
 * `t().language.switchTo(name)`; `template` keeps the raw text so dictionaries
 * can travel as plain JSON.
 *
 * Template syntax:
 * - `{0}`, `{1}`… the value of that argument;
 * - `{0|one|many}` "one" when the argument is 1, otherwise "many";
 * - `{0>0|more|other}` "more" when the argument is greater than 0, otherwise "other".
 */
export type MessageArg = string | number;

/** A text with values: call it with the values, read `template` to serialize it. */
export type Message<A extends MessageArg[] = MessageArg[]> = ((...args: A) => string) & { readonly template: string };
