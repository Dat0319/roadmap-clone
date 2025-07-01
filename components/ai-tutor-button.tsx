"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Bot, X } from "lucide-react"
import { AITutorChat } from "./ai-tutor-chat"

export function AITutorButton() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={() => setIsOpen(true)}
          className="h-14 w-14 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 shadow-lg"
        >
          <Bot className="h-6 w-6" />
        </Button>
      </div>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-end p-6">
          <div className="bg-slate-800 border border-slate-700 rounded-lg shadow-2xl w-full max-w-md h-96 flex flex-col">
            <div className="flex items-center justify-between p-4 border-b border-slate-700">
              <div className="flex items-center space-x-2">
                <Bot className="h-5 w-5 text-purple-400" />
                <h3 className="font-semibold text-white">AI Tutor</h3>
              </div>
              <Button variant="ghost" size="sm" onClick={() => setIsOpen(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
            <AITutorChat />
          </div>
        </div>
      )}
    </>
  )
}
