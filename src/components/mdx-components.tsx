import * as React from "react"
import { CodePreview, type CodePreviewProps } from "@/components/code-preview"
import {
  CodeFileBlock,
  type CodeFileBlockProps,
} from "@/components/code-file-block"
import {
  ComponentInstallation,
  type ComponentInstallationProps,
} from "@/components/component-installation"
import { PropsTable, type PropsTableProps } from "@/components/props-table"

function MdxCodePreview(props: CodePreviewProps) {
  return (
    <div className="not-typeset my-4">
      <CodePreview {...props} />
    </div>
  )
}

function MdxCodeFileBlock(props: CodeFileBlockProps) {
  return (
    <div className="not-typeset my-4">
      <CodeFileBlock {...props} />
    </div>
  )
}

function MdxPropsTable(props: PropsTableProps) {
  return (
    <div className="not-typeset my-4">
      <PropsTable {...props} />
    </div>
  )
}

function NoteCallout({ children }: { children: React.ReactNode }) {
  return (
    <div className="not-typeset my-3 rounded-lg border border-border bg-muted/50 px-3.5 py-2.5 text-muted-foreground">
      {children}
    </div>
  )
}

export const mdxComponents = {
  CodePreview: MdxCodePreview,
  CodeFileBlock: MdxCodeFileBlock,
  ComponentInstallation: (props: ComponentInstallationProps) => (
    <ComponentInstallation {...props} />
  ),
  PropsTable: MdxPropsTable,
  NoteCallout,
}
