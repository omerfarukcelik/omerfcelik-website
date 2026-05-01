import { Download } from "lucide-react"

const experience = [
  {
    period: "Jun 2025 – Sep 2025",
    title: "Software Developer",
    company: "Young Professionals Canada",
    description:
      "Leading frontend architecture for a SaaS platform. Building reusable component libraries and mentoring junior developers.",
    skills: ["React", "TypeScript", "Next.js", "GraphQL"],
  },
  {
    period: "Oct 2024 – Dec 2024",
    title: "Geek Squad In-Store Agent",
    company: "Best Buy",
    description:
      "Developed and maintained multiple client projects from concept to deployment. Implemented CI/CD pipelines and improved deployment times by 40%.",
    skills: ["Node.js", "React", "PostgreSQL", "AWS"],
  },
  {
    period: "May 2023 – Dec 2023",
    title: "Digital Systems Co-op",
    company: "Teck Resources",
    description:
      "Built responsive websites and web applications for various clients. Collaborated closely with designers to implement pixel-perfect UIs.",
    skills: ["JavaScript", "HTML/CSS", "WordPress", "PHP"],
  },
  {
    period: "Sep 2022 – May 2023",
    title: "Computing Support Assistant",
    company: "York University",
    description:
      "Built responsive websites and web applications for various clients. Collaborated closely with designers to implement pixel-perfect UIs.",
    skills: ["JavaScript", "HTML/CSS", "WordPress", "PHP"],
  },
]

const education = [
  {
    period: "Sept 2020 — Dec 2025",
    degree: "B.A. Computer Science",
    school: "University of York Univeristy",
  },
]

export default function ResumePage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-20">
      <div className="grid md:grid-cols-[200px_1fr] gap-12">
        {/* Sidebar */}
        <aside className="space-y-4">
          <h2 className="text-sm text-primary uppercase tracking-wider">Resume</h2>
          <div className="w-12 h-0.5 bg-primary" />
          <a
            href="/assets/omer-faruk-celik-resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mt-4"

          >
            {/* <Download size={16} /> */}
            Download PDF
          </a>
        </aside>

        {/* Content */}
        <div className="space-y-16">
          {/* Experience Section */}
          <section className="space-y-8">
            <h3 className="text-lg font-semibold text-foreground">Experience</h3>
            <div className="space-y-12">
              {experience.map((job, index) => (
                <div key={index} className="grid md:grid-cols-[140px_1fr] gap-4 md:gap-8">
                  <span className="text-sm text-muted-foreground">{job.period}</span>
                  <div className="space-y-3">
                    <div>
                      <h4 className="font-medium text-foreground">{job.title}</h4>
                      <p className="text-primary text-sm">{job.company}</p>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {job.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {job.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2 py-1 bg-secondary text-secondary-foreground text-xs rounded"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Education Section */}
          <section className="space-y-8">
            <h3 className="text-lg font-semibold text-foreground">Education</h3>
            <div className="space-y-8">
              {education.map((edu, index) => (
                <div key={index} className="grid md:grid-cols-[140px_1fr] gap-4 md:gap-8">
                  <span className="text-sm text-muted-foreground">{edu.period}</span>
                  <div>
                    <h4 className="font-medium text-foreground">{edu.degree}</h4>
                    <p className="text-primary text-sm">{edu.school}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Certifications */}
          {/* <section className="space-y-8">
            <h3 className="text-lg font-semibold text-foreground">Certifications</h3>
            <ul className="space-y-3 text-muted-foreground text-sm">
              <li className="flex items-start gap-3">
                <span className="text-primary">—</span>
                AWS Certified Developer Associate
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary">—</span>
                Meta Frontend Developer Professional Certificate
              </li>
            </ul>
          </section> */}
        </div>
      </div>
    </div>
  )
}
