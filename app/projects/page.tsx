import { ArrowUpRight } from "lucide-react"
import Link from "next/link"

const projects = [
  {
    title: "JobTracks AI",
    description:
      "A full-stack job application tracker with AI-powered insights to analyze resume-job fit and recommend improvements. Features authentication, application tracking, status dashboards, and future AI-based matching.",
    tags: ["Next.js", "PostgreSQL", "Django REST", "JWT", "Supabase"],
    link: "https://github.com/omerfarukcelik/jobtracks-ai",
  },
  {
    title: "Multi-Tenant Mentorship Platform",
    description:
      "Developed a secure multi-tenant web application with role-based dashboards for admins, caseworkers, and mentees. Implemented JWT authentication, CRUD operations, and tenant-based data isolation.",
    tags: ["Next.js", "PostgreSQL", "Django REST", "JWT", "Supabase"],
    link: "# --- IGNORE ---",
  },
  {
    title: "GestureIT – Gesture-Based Android App",
    description:
      "Collaborated on a gesture-based Android application as part of a team project. Contributed to gesture implementation, usability testing, and performance analysis.",
    tags: ["Java", "Android Studio", "UX Research"],
    link: "https://github.com/AmmarR58/EECS-4443-Group-Project",
  },
  {
    title: "Toronto Blue Jays Pitching Analysis",
    description:
      "Performed data analysis using SQL and Excel to evaluate pitching performance across multiple conditions. Utilized advanced SQL queries including window functions and subqueries.",
    tags: ["SQL", "Excel", "Data Analysis"],
    link: "https://github.com/omerfarukcelik/Blue-Jays-Pitching-2022",
  },
  {
    title: "Ultra-Marathon Running Analysis",
    description:
      "Conducted exploratory data analysis using Python, Pandas, and Seaborn to identify performance trends and patterns in endurance race data.",
    tags: ["Python", "Pandas", "Seaborn", "Jupyter Notebook"],
    link: "https://github.com/omerfarukcelik/Ultra-Marathon-Running",
  },
]

export default function ProjectsPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-20">
      <div className="grid md:grid-cols-[200px_1fr] gap-12">
        {/* Sidebar */}
        <aside>
          <h2 className="text-sm text-primary uppercase tracking-wider mb-4">Projects</h2>
          <div className="w-12 h-0.5 bg-primary" />
        </aside>

        {/* Content */}
        <div className="space-y-6">
          <p className="text-muted-foreground leading-relaxed max-w-2xl">
            A selection of projects I&apos;ve worked on. Some are passion projects, some were
            built for clients, and some from my university coursework.
          </p>

          {/* Project Grid */}
          <div className="grid gap-6 pt-6">
            {projects.map((project, index) => (
              <Link
                key={index}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group block p-6 bg-secondary/50 rounded-lg border border-border hover:border-primary/50 transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-3">
                    <h3 className="text-lg font-medium text-foreground group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 bg-background text-muted-foreground text-xs rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <ArrowUpRight
                    size={20}
                    className="text-muted-foreground group-hover:text-primary transition-colors shrink-0"
                  />
                </div>
              </Link>
            ))}
          </div>

          {/* More Coming */}
          <p className="text-sm text-muted-foreground pt-8">
            More projects coming soon. Check out my{" "}
            <a
              href="https://github.com/omerfarukcelik"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              GitHub
            </a>{" "}
            for the latest.
          </p>
        </div>
      </div>
    </div>
  )
}
