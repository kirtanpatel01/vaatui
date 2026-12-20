import type * as React from "react"
import type { TOCItemType } from "@/components/toc-minimap"

export interface ComponentDocFrontmatter {
  title: string
  description: string
  toc?: TOCItemType[]
}

declare module "*.mdx" {
  export const frontmatter: ComponentDocFrontmatter
  export default function MDXContent(props: {
    components?: Record<string, React.ComponentType<never>>
  }): React.ReactElement
}
