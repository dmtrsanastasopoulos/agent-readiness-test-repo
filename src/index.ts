export const hello = "world";
export const version = "1.1.0";

export function greet(name: string): string {
  const trimmedName = name.trim().replace(/[\r\n\t\u2028\u2029]+/g, " ");
  return `Hello, ${trimmedName || "stranger"}!`;
}
