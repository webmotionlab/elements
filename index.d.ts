export interface Recipe {
  id: string
  title: string
  category: string
  color: string
  intent: string
  topic?: string
  group?: string
  project?: string
  description: string
  timing: string
  html: string
  css: string
  js: string
  engine: string
}
export const recipes: Recipe[]
export function documentFor(
  id: string,
  options?: { still?: boolean; dark?: boolean },
): string
