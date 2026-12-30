export const hello = "world";
export const version = "1.1.0";

export function greet(name: string): string {
  const trimmedName = name.trim();
  return `Hello, ${trimmedName || "stranger"}!`;
}
