import * as React from "react"
import { IconBrandReact, IconBrandTypescript } from "@tabler/icons-react"
import {
  CodeBlockCommand,
  convertNpmCommand,
} from "@/components/code-block-command"
import { CodeFileBlock } from "@/components/code-file-block"
import { Step, Steps } from "@/components/steps"
import {
  Tabs,
  TabsContent,
  TabsIndicator,
  TabsList,
  TabsTrigger,
} from "@/components/tabs"

export interface ComponentInstallationProps {
  title: string
  registryName: string
  targetPath: string
  sourceCode: string
  dependencies?: string[]
  includeCnHelper?: boolean
  docPath?: string
}

export function ComponentInstallation({
  title,
  registryName,
  targetPath,
  sourceCode,
  dependencies = [],
  includeCnHelper = true,
  docPath,
}: ComponentInstallationProps) {
  const [origin, setOrigin] = React.useState("")

  React.useEffect(() => {
    setOrigin(window.location.origin)
  }, [])

  const resolvedDocPath = docPath ?? `/components/${registryName}.md`
  const docUrl = `${origin}${resolvedDocPath}`
  const packageList = dependencies.length > 0 ? dependencies.join(", ") : "none"

  const promptText = `Install ${title} from the VaatUI shadcn registry into this project.

1. Check the project setup:
   - components.json must exist at the project root. If it doesn't, stop and ask me before running \`shadcn init\`.
   - The project must use Tailwind CSS v4. If it uses v3, stop and tell me.

2. Run this with the project's package manager (npx, pnpm dlx, yarn dlx or bunx):
   shadcn@latest add kirtanpatel01/vaatui/${registryName}
   If the CLI asks to overwrite a file, answer no and tell me which file.

3. Confirm the CLI added (paths are relative to the aliases in components.json):
   - ${targetPath}
   - npm packages: ${packageList}

4. Run the project's type check and fix only errors in the files above.

5. Read ${docUrl} for usage and props, then tell me what was installed.`

  let stepNumber = 0
  const nextStep = () => {
    stepNumber += 1
    return stepNumber
  }

  return (
    <div className="not-typeset my-4">
      <Tabs defaultValue="cli">
        <TabsList>
          <TabsTrigger value="cli">CLI</TabsTrigger>
          <TabsTrigger value="prompt">Prompt</TabsTrigger>
          <TabsTrigger value="manual">Manual</TabsTrigger>
          <TabsIndicator />
        </TabsList>

        <TabsContent value="cli">
          <CodeBlockCommand
            {...convertNpmCommand(
              `npx shadcn@latest add kirtanpatel01/vaatui/${registryName}`
            )}
          />
        </TabsContent>

        <TabsContent value="prompt">
          <CodeFileBlock
            filename="Prompt"
            language="md"
            code={promptText}
            wrap
          />
        </TabsContent>

        <TabsContent value="manual">
          <div className="pt-4">
            <Steps>
              {dependencies.length > 0 ? (
                <Step
                  number={nextStep()}
                  title="Install the following dependencies"
                >
                  <CodeBlockCommand
                    {...convertNpmCommand(
                      `npm install ${dependencies.join(" ")}`
                    )}
                  />
                </Step>
              ) : null}

              {includeCnHelper ? (
                <Step number={nextStep()} title="Add a cn helper">
                  <CodeFileBlock
                    filename="lib/utils.ts"
                    language="ts"
                    icon={<IconBrandTypescript />}
                    code={`export { cn } from "cn"`}
                  />
                </Step>
              ) : null}

              <Step
                number={nextStep()}
                title="Copy and paste the following code into your project"
              >
                <CodeFileBlock
                  filename={targetPath}
                  language="tsx"
                  icon={<IconBrandReact />}
                  code={sourceCode}
                  collapsible
                />
              </Step>

              <Step
                number={nextStep()}
                title="Update the import paths to match your project setup"
              />
            </Steps>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
