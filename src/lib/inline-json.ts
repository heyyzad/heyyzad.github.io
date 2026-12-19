/** JSON to place inside an inline <script>: "<" is escaped, so no value can close the script tag. */
export function inlineJson(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
