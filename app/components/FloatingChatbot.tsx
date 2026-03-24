"use client"

import React, { useState, useRef, useEffect } from "react"
import { m, AnimatePresence } from "motion/react"
import { SITE_NAP } from "@/config/siteConfig"

type Message = {
  id: string
  role: "bot" | "user"
  text: string
}

export const FloatingChatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    { id: "1", role: "bot", text: "Hi! I'm Mithun's AI assistant. Ask me about his projects, skills, or how to contact him!" }
  ])
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, isTyping])

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isTyping) return

    const userText = input.trim()
    const userMessage: Message = { id: Date.now().toString(), role: "user", text: userText }
    setMessages((prev: Message[]) => [...prev, userMessage])
    setInput("")
    setIsTyping(true)

    // Prepare for streaming
    const botMessageId = (Date.now() + 1).toString()
    setMessages((prev: Message[]) => [...prev, { id: botMessageId, role: "bot", text: "" }])

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: messages.concat(userMessage).map((m) => ({ role: m.role === "bot" ? "assistant" : "user", content: m.text }))
        }),
      })

      if (!response.ok) throw new Error("Failed to fetch response")

      const reader = response.body?.getReader()
      const decoder = new TextDecoder()
      let accumulatedText = ""

      if (reader) {
        while (true) {
          const { done, value } = await reader.read()
          if (done) break
          const chunk = decoder.decode(value)
          accumulatedText += chunk
          
          setMessages((prev: Message[]) => 
            prev.map((msg: Message) => msg.id === botMessageId ? { ...msg, text: accumulatedText } : msg)
          )
        }
      }
    } catch (error) {
      console.error("Chat Error:", error)
      setMessages((prev: Message[]) => 
        prev.map((msg: Message) => msg.id === botMessageId ? { ...msg, text: "Sorry, I encountered an error. Please try again later." } : msg)
      )
    } finally {
      setIsTyping(false)
    }
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4 font-switzer">
      <AnimatePresence>
        {isOpen && (
          <m.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex h-[500px] w-[340px] sm:w-[400px] flex-col overflow-hidden rounded-3xl border border-gray-100 bg-white/95 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] ring-1 ring-black/5"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-gray-100/50 bg-gray-50/50 p-5">
              <div className="flex items-center gap-3">
                <div className="relative flex h-8 w-8 items-center justify-center rounded-full bg-black text-white shadow-inner">
                   <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Z"></path><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg>
                   <span className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5 animate-pulse rounded-full bg-green-500 ring-2 ring-white" />
                </div>
                <div>
                  <h3 className="text-[15px] font-semibold text-gray-900 leading-tight">Mithun's AI</h3>
                  <span className="text-[11px] font-medium text-gray-500 uppercase tracking-wider">Online & Reasoning</span>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)} 
                className="flex h-8 w-8 items-center justify-center rounded-full text-gray-400 hover:bg-gray-100 hover:text-gray-900 transition-all active:scale-95"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
              </button>
            </div>

            {/* Chat Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4 scroll-smooth">
              {messages.map((msg: Message) => (
                <div key={msg.id} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div 
                    className={`max-w-[88%] rounded-2xl px-4 py-3 text-[14px] leading-relaxed shadow-sm ${
                      msg.role === "user" 
                      ? "bg-black text-white rounded-br-sm" 
                      : "bg-gray-100 text-gray-800 rounded-bl-sm border border-gray-200/50"
                    }`}
                  >
                    {msg.text || (msg.role === "bot" && (
                      <div className="flex gap-1 py-1">
                        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-gray-400" />
                        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-gray-400 [animation-delay:0.2s]" />
                        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-gray-400 [animation-delay:0.4s]" />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Form */}
            <form onSubmit={handleSend} className="border-t border-gray-100 p-4 bg-white/50 backdrop-blur-sm">
              <div className="flex relative items-center">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about AI, projects or contact..."
                  className="w-full rounded-2xl border border-gray-200 bg-gray-50/50 px-5 py-3.5 pr-14 text-[14px] placeholder:text-gray-400 focus:border-black focus:outline-none focus:ring-4 focus:ring-black/5 transition-all"
                  disabled={isTyping}
                />
                <button 
                  type="submit" 
                  disabled={!input.trim() || isTyping}
                  className="absolute right-2 top-2 flex h-[38px] w-[38px] items-center justify-center rounded-xl bg-black text-white shadow-lg disabled:bg-gray-200 disabled:shadow-none transition-all active:scale-90"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 7-7 7 7M12 19V5"/></svg>
                </button>
              </div>
              <p className="mt-3 text-center text-[10px] text-gray-400 font-medium uppercase tracking-widest">
                Powered by Groq LLama 3
              </p>
            </form>
          </m.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group relative flex h-16 w-16 items-center justify-center rounded-full bg-black text-white shadow-2xl hover:shadow-[0_15px_30px_rgba(0,0,0,0.25)] transition-all duration-500 hover:-translate-y-2 active:scale-95"
        aria-label="Toggle Chatbot"
      >
        <m.div
            animate={{ 
                rotate: isOpen ? 90 : 0,
                scale: [1, 1.05, 1],
            }}
            transition={{
                scale: { repeat: Infinity, duration: 3, ease: "easeInOut" }
            }}
            className="flex items-center justify-center"
        >
          {isOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
          ) : (
            <div className="relative">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 8V4H8"></path>
                    <rect width="16" height="12" x="4" y="8" rx="2"></rect>
                    <path d="M2 14h2"></path>
                    <path d="M20 14h2"></path>
                    <path d="M15 13v2"></path>
                    <path d="M9 13v2"></path>
                </svg>
                <m.div 
                    animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-blue-500 blur-[2px]"
                />
            </div>
          )}
        </m.div>
        
        {/* Glow effect */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-600/20 to-purple-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </button>
    </div>
  )
}
