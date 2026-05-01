export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-20">
      <div className="grid md:grid-cols-[200px_1fr] gap-12">
        {/* Sidebar */}
        <aside>
          <h2 className="text-sm text-primary uppercase tracking-wider mb-4">About</h2>
          <div className="w-12 h-0.5 bg-primary" />
        </aside>

        {/* Content */}
        <div className="space-y-12">
          {/* Intro */}
          <section className="space-y-6">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground text-balance">
              I build practical, reliable full-stack applications with clean design and strong backend logic.
            </h1>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                I'm Omer Faruk Celik, a Computer Science student at York University
                and a full-stack developer focused on building real-world applications with Next.js, Django REST Framework, and PostgreSQL.
              </p>
              <p>
                I recently worked as a Software Developer at Young Professionals Canada,
                where I helped build a secure multi-tenant web application with role-based access, JWT authentication, dashboards, and database-driven workflows.

              </p>
              <p>
                I also have experience in data analysis, IT support, and user-focused projects, which helps me approach software with both technical and
                practical problem-solving in mind.
              </p>
            </div>
          </section>

          {/* Skills */}
          <section className="space-y-6">
            <h3 className="text-lg font-semibold text-foreground">Technical Skills</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[
                "Next.js",
                "TypeScript",
                "React",
                "Django REST Framework",
                "PostgreSQL",
                "Supabase",
                "Python",
                "Git",
                "REST APIs",
              ].map((skill) => (
                <div
                  key={skill}
                  className="px-4 py-2 bg-secondary rounded-md text-sm text-secondary-foreground"
                >
                  {skill}
                </div>
              ))}
            </div>
          </section>

          {/* Fun Facts */}
          <section className="space-y-6">
            <h3 className="text-lg font-semibold text-foreground">Quick Facts</h3>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-3">
                <span className="text-primary">—</span>
                Favorite position: Central Midfielder (the playmaker)
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary">—</span>
                Favorite club: Liverpool (YNWA!)
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary">—</span>
                Morning person who codes best with tea
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary">—</span>
                Always learning something new
              </li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  )
}
