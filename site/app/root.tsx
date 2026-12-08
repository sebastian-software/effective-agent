import type { ReactNode } from "ardo/react"
import { ArdoHead, ArdoOutlet, ArdoScripts, useArdoPage } from "ardo/runtime"

import type { PageHandle } from "./page"

// The HTML shell. Each route supplies its head tags through `meta` and its body marks
// through `handle`; public/script.js runs before React hydrates the page.
export function Layout({ children }: { children: ReactNode }) {
  const handle = useArdoPage().handle as PageHandle | undefined
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <ArdoHead />
        <script src="/script.js" defer />
      </head>
      <body id={handle?.bodyId} className={handle?.bodyClass}>
        {children}
        <ArdoScripts />
      </body>
    </html>
  )
}

export default function Root() {
  return <ArdoOutlet />
}
