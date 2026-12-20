import type * as React from "react"
import type { ComponentDocFrontmatter } from "@/types/mdx"

interface MdxModule {
  default: React.ComponentType<{
    components?: Record<string, React.ComponentType<never>>
  }>
  frontmatter?: ComponentDocFrontmatter
}

const mdxModules = import.meta.glob<MdxModule>(
  "/src/content/components/*/index.mdx",
  { eager: true }
)

const rawMdxModules = import.meta.glob<string>(
  "/src/content/components/*/index.mdx",
  { eager: true, query: "?raw", import: "default" }
)

export interface ComponentDocEntry {
  id: string
  Component: MdxModule["default"]
  frontmatter: ComponentDocFrontmatter
  rawMdx: string
}

function extractComponentId(path: string): string | null {
  const match = path.match(/\/src\/content\/components\/([^/]+)\/index\.mdx$/)
  return match?.[1] ?? null
}

export function getComponentDoc(id: string): ComponentDocEntry | null {
  const key = `/src/content/components/${id}/index.mdx`
  const mod = mdxModules[key]
  if (!mod) {
    return null
  }

  return {
    id,
    Component: mod.default,
    frontmatter: mod.frontmatter ?? { title: id, description: "" },
    rawMdx: rawMdxModules[key] ?? "",
  }
}

export function getAllComponentDocs(): ComponentDocEntry[] {
  return Object.keys(mdxModules)
    .map(extractComponentId)
    .filter((id): id is string => Boolean(id))
    .map((id) => getComponentDoc(id))
    .filter((doc): doc is ComponentDocEntry => Boolean(doc))
}
