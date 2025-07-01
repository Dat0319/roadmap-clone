import { ArrowLeft, Circle } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

interface RoadmapDetailProps {
  slug: string
}

const roadmapData: Record<string, any> = {
  frontend: {
    title: "Frontend Developer",
    description: "Step by step guide to becoming a modern frontend developer",
    icon: "🎨",
    sections: [
      {
        title: "Internet & Web Fundamentals",
        topics: [
          "How does the internet work?",
          "What is HTTP?",
          "Browsers and how they work",
          "DNS and how it works",
          "What is Domain Name?",
          "What is hosting?",
        ],
      },
      {
        title: "HTML",
        topics: [
          "Learn the basics",
          "Writing Semantic HTML",
          "Forms and Validations",
          "Conventions and Best Practices",
          "Accessibility",
          "SEO Basics",
        ],
      },
      {
        title: "CSS",
        topics: ["Learn the basics", "Making Layouts", "Responsive Design", "CSS Grid", "Flexbox"],
      },
      {
        title: "JavaScript",
        topics: [
          "Syntax and Basic Constructs",
          "Learn DOM Manipulation",
          "Learn Fetch API / Ajax",
          "ES6+ and modular JavaScript",
          "Understand the concepts",
        ],
      },
    ],
  },
  backend: {
    title: "Backend Developer",
    description: "Step by step guide to becoming a modern backend developer",
    icon: "⚙️",
    sections: [
      {
        title: "Internet Fundamentals",
        topics: [
          "How does the internet work?",
          "What is HTTP?",
          "What is Domain Name?",
          "What is hosting?",
          "What is DNS?",
        ],
      },
      {
        title: "Programming Language",
        topics: ["JavaScript", "Python", "Java", "Go", "Rust", "C#", "PHP"],
      },
      {
        title: "Version Control Systems",
        topics: ["Basic Usage of Git", "Repo hosting services"],
      },
      {
        title: "Databases",
        topics: ["Relational Databases", "NoSQL databases", "ORMs", "ACID", "Transactions", "N+1 Problem"],
      },
    ],
  },
}

export function RoadmapDetail({ slug }: RoadmapDetailProps) {
  const roadmap = roadmapData[slug] || {
    title: "Roadmap Not Found",
    description: "This roadmap is coming soon!",
    icon: "🚧",
    sections: [],
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <Link href="/">
          <Button variant="ghost" className="text-slate-400 hover:text-white mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Roadmaps
          </Button>
        </Link>

        <div className="flex items-center space-x-4 mb-4">
          <span className="text-4xl">{roadmap.icon}</span>
          <div>
            <h1 className="text-3xl font-bold text-white">{roadmap.title}</h1>
            <p className="text-slate-400">{roadmap.description}</p>
          </div>
        </div>
      </div>

      <div className="grid gap-6">
        {roadmap.sections.map((section: any, index: number) => (
          <div key={index} className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
            <h2 className="text-xl font-semibold text-white mb-4">{section.title}</h2>
            <div className="grid gap-3">
              {section.topics.map((topic: string, topicIndex: number) => (
                <div
                  key={topicIndex}
                  className="flex items-center space-x-3 p-3 bg-slate-700/50 rounded-lg hover:bg-slate-700 transition-colors cursor-pointer"
                >
                  <Circle className="h-5 w-5 text-slate-400" />
                  <span className="text-slate-200">{topic}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {roadmap.sections.length === 0 && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🚧</div>
          <h2 className="text-2xl font-semibold text-white mb-2">Coming Soon</h2>
          <p className="text-slate-400">This roadmap is currently being developed. Check back soon!</p>
        </div>
      )}
    </div>
  )
}
