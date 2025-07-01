"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ChevronDown, Menu, X, Bot } from "lucide-react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="border-b border-slate-800 bg-slate-900/95 backdrop-blur supports-[backdrop-filter]:bg-slate-900/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center space-x-8">
            <Link href="/" className="flex items-center space-x-2">
              <img src="/logo.png" alt="Roadmap Logo" className="h-8 w-auto" />
            </Link>

            <nav className="hidden md:flex items-center space-x-6">
              <Link href="/" className="text-slate-300 hover:text-white transition-colors">
                Start Here
              </Link>
              <div className="relative group">
                <button className="flex items-center space-x-1 text-slate-300 hover:text-white transition-colors">
                  <span>Roadmaps</span>
                  <ChevronDown className="h-4 w-4" />
                </button>
              </div>
              <Link
                href="/ai-tutor"
                className="flex items-center space-x-1 text-slate-300 hover:text-white transition-colors"
              >
                <Bot className="h-4 w-4" />
                <span>AI Tutor</span>
              </Link>
              <Link href="/teams" className="text-slate-300 hover:text-white transition-colors">
                Teams
              </Link>
            </nav>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <Button variant="ghost" className="text-slate-300 hover:text-white">
              Login
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700">Sign Up</Button>
          </div>

          <button className="md:hidden text-slate-300" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-slate-800">
            <nav className="flex flex-col space-y-4">
              <Link href="/" className="text-slate-300 hover:text-white transition-colors">
                Start Here
              </Link>
              <Link href="/roadmaps" className="text-slate-300 hover:text-white transition-colors">
                Roadmaps
              </Link>
              <Link
                href="/ai-tutor"
                className="flex items-center space-x-1 text-slate-300 hover:text-white transition-colors"
              >
                <Bot className="h-4 w-4" />
                <span>AI Tutor</span>
              </Link>
              <Link href="/teams" className="text-slate-300 hover:text-white transition-colors">
                Teams
              </Link>
              <div className="flex flex-col space-y-2 pt-4">
                <Button variant="ghost" className="text-slate-300 hover:text-white justify-start">
                  Login
                </Button>
                <Button className="bg-blue-600 hover:bg-blue-700 justify-start">Sign Up</Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
