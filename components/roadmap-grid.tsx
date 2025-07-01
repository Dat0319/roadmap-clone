import { RoadmapCard } from "./roadmap-card"
import { Plus } from "lucide-react"

const roleBasedRoadmaps = [
  { title: "Frontend", icon: "●", isNew: false },
  { title: "Backend", icon: "■", isNew: false },
  { title: "DevOps", icon: "▲", isNew: false },
  { title: "Full Stack", icon: "◆", isNew: false },
  { title: "AI Engineer", icon: "◉", isNew: true },
  { title: "Data Analyst", icon: "▣", isNew: false },
  { title: "Android", icon: "▼", isNew: false },
  { title: "iOS", icon: "◀", isNew: false },
  { title: "AI and Data Scientist", icon: "◎", isNew: false },
  { title: "Blockchain", icon: "⬢", isNew: false },
  { title: "QA", icon: "✓", isNew: false },
  { title: "PostgreSQL", icon: "▬", isNew: false },
  { title: "Cyber Security", icon: "⬟", isNew: false },
  { title: "UX Design", icon: "○", isNew: false },
  { title: "Software Architect", icon: "△", isNew: false },
  { title: "Technical Writer", icon: "✎", isNew: false },
  { title: "MLOps", icon: "⟲", isNew: false },
  { title: "Game Developer", icon: "▶", isNew: false },
  { title: "Product Manager", icon: "☰", isNew: false },
  { title: "Engineering Manager", icon: "⚬", isNew: false },
  { title: "Developer Relations", icon: "⟷", isNew: false },
]

const skillBasedRoadmaps = [
  { title: "SQL", icon: "▤", isNew: false },
  { title: "Computer Science", icon: "□", isNew: false },
  { title: "React", icon: "⟐", isNew: false },
  { title: "JavaScript", icon: "◐", isNew: false },
  { title: "Python", icon: "◑", isNew: false },
  { title: "Java", icon: "◒", isNew: false },
  { title: "Spring Boot", icon: "◓", isNew: false },
  { title: "Go", icon: "◔", isNew: false },
  { title: "Docker", icon: "⬛", isNew: false },
  { title: "Kubernetes", icon: "⬜", isNew: false },
  { title: "MongoDB", icon: "◈", isNew: false },
  { title: "System Design", icon: "⬣", isNew: false },
]

export function RoadmapGrid() {
  return (
    <div className="container mx-auto px-4 pb-20">
      <section className="mb-16">
        <h2 className="text-2xl font-semibold text-slate-300 mb-8 text-center">Role-based Roadmaps</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {roleBasedRoadmaps.map((roadmap) => (
            <RoadmapCard key={roadmap.title} title={roadmap.title} icon={roadmap.icon} isNew={roadmap.isNew} />
          ))}
        </div>
        <div className="flex justify-center">
          <button className="flex items-center space-x-2 text-slate-400 hover:text-white transition-colors border border-slate-700 hover:border-slate-600 rounded-lg px-4 py-2">
            <Plus className="h-4 w-4" />
            <span>Create your own Roadmap</span>
          </button>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-slate-300 mb-8 text-center">Skill-based Roadmaps</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {skillBasedRoadmaps.map((roadmap) => (
            <RoadmapCard key={roadmap.title} title={roadmap.title} icon={roadmap.icon} isNew={roadmap.isNew} />
          ))}
        </div>
      </section>
    </div>
  )
}
