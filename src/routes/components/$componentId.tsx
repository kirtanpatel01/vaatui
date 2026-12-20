import { createFileRoute, Link } from "@tanstack/react-router"
import { getComponentById } from "@/data/components-catalog"
import { getComponentDoc } from "@/lib/component-docs"
import { mdxComponents } from "@/components/mdx-components"
import { CopyPageButton } from "@/components/copy-page-button"
import { TOCMinimap } from "@/components/toc-minimap"
import { Container } from "@/components/ui/container"
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { IconArrowLeft } from "@tabler/icons-react"

export const Route = createFileRoute("/components/$componentId")({
  component: ComponentDetailPage,
})

function ComponentDetailPage() {
  const { componentId } = Route.useParams()
  const component = getComponentById(componentId)
  const doc = getComponentDoc(componentId)

  if (!component && !doc) {
    return (
      <main className="py-6 text-center">
        <Container>
          <h1 className="mb-2 text-2xl font-bold">Component not found</h1>
          <p className="mb-6 text-muted-foreground">
            Could not find component "{componentId}".
          </p>
          <Button
            variant="outline"
            nativeButton={false}
            render={<Link to="/components" />}
          >
            <IconArrowLeft data-icon="inline-start" />
            Back to Components
          </Button>
        </Container>
      </main>
    )
  }

  const title = doc?.frontmatter.title ?? component?.name ?? componentId
  const description =
    doc?.frontmatter.description ?? component?.description ?? ""

  if (doc) {
    const DocContent = doc.Component
    const tocItems = doc.frontmatter.toc ?? []
    const markdownPath = `/components/${componentId}.md`

    return (
      <Container className="py-10">
        {tocItems.length > 0 ? (
          <TOCMinimap
            items={tocItems}
            className="fixed top-1/2 right-6 hidden -translate-y-1/2 xl:block"
          />
        ) : null}

        <Breadcrumb className="mb-6">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink render={<Link to="/" />}>Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink render={<Link to="/components" />}>
                Components
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{title}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="typeset typeset-docs">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h1>{title}</h1>
            <div className="not-typeset">
              <CopyPageButton
                markdown={doc.rawMdx}
                markdownPath={markdownPath}
              />
            </div>
          </div>
          <p>{description}</p>

          <DocContent components={mdxComponents} />
        </div>
      </Container>
    )
  }

  return (
    <main className="flex flex-1 flex-col py-6">
      <Container className="flex flex-1 flex-col">
        <Breadcrumb className="mb-4">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink render={<Link to="/" />}>Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink render={<Link to="/components" />}>
                Components
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{title}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="typeset typeset-docs mb-8">
          <h1>{title}</h1>
          <p>{description}</p>
        </div>

        <div className="flex min-h-[460px] w-full flex-1 items-center justify-center overflow-hidden p-6 sm:p-12">
          {component?.render()}
        </div>
      </Container>
    </main>
  )
}
