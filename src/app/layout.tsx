import type { ReactNode } from "react"

export const metadata = {
  title: "Next.js Claude Chatbot — powered by Claudexia",
  description:
    "Production-ready Next.js 15 + Claude chatbot starter, deploy in 5 minutes.",
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body
        style={{
          fontFamily:
            "system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
          margin: 0,
          background: "#0a0a0a",
          color: "#f5f5f5",
        }}
      >
        {children}
      </body>
    </html>
  )
}
