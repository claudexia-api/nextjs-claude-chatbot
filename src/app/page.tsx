"use client"

import { useChat } from "ai/react"

export default function Page() {
  const { messages, input, handleInputChange, handleSubmit, isLoading } =
    useChat({ api: "/api/chat" })

  return (
    <main
      style={{
        maxWidth: 720,
        margin: "0 auto",
        padding: "32px 24px 96px",
      }}
    >
      <header style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 24, marginBottom: 4 }}>
          Claude chatbot
        </h1>
        <p style={{ opacity: 0.6, fontSize: 14, margin: 0 }}>
          Powered by{" "}
          <a
            href="https://claudexia.tech"
            target="_blank"
            rel="noreferrer"
            style={{ color: "#9cf" }}
          >
            Claudexia
          </a>{" "}
          · model: claude-sonnet-4.6
        </p>
      </header>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {messages.length === 0 ? (
          <p style={{ opacity: 0.5, fontSize: 14 }}>
            Ask anything to get started.
          </p>
        ) : null}

        {messages.map((m) => (
          <div
            key={m.id}
            style={{
              padding: 12,
              borderRadius: 8,
              background:
                m.role === "user" ? "#1a1a1a" : "#0d2030",
              border: "1px solid #1f1f1f",
              whiteSpace: "pre-wrap",
              fontSize: 14,
              lineHeight: 1.5,
            }}
          >
            <div
              style={{
                fontSize: 11,
                opacity: 0.5,
                marginBottom: 4,
                textTransform: "uppercase",
                letterSpacing: 0.5,
              }}
            >
              {m.role === "user" ? "you" : "claude"}
            </div>
            {m.content}
          </div>
        ))}
      </div>

      <form
        onSubmit={handleSubmit}
        style={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          padding: "16px 24px",
          background: "#0a0a0aee",
          borderTop: "1px solid #1f1f1f",
          backdropFilter: "blur(8px)",
        }}
      >
        <div style={{ maxWidth: 720, margin: "0 auto", display: "flex", gap: 8 }}>
          <input
            value={input}
            onChange={handleInputChange}
            placeholder="Ask Claude anything..."
            disabled={isLoading}
            style={{
              flex: 1,
              padding: "12px 14px",
              borderRadius: 6,
              border: "1px solid #2a2a2a",
              background: "#111",
              color: "#f5f5f5",
              fontSize: 14,
            }}
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            style={{
              padding: "12px 18px",
              borderRadius: 6,
              border: "none",
              background: "#3b82f6",
              color: "#fff",
              fontSize: 14,
              cursor: "pointer",
              opacity: isLoading || !input.trim() ? 0.5 : 1,
            }}
          >
            {isLoading ? "…" : "Send"}
          </button>
        </div>
      </form>
    </main>
  )
}
