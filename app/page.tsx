import { Github, Linkedin, Mail, Phone } from "lucide-react"
import { Guilloche } from "@/components/guilloche"
import { SiteHeader } from "@/components/site-header"
import { education, experiences, profile, projects, skills } from "@/lib/content"

const textLink = "inline-flex items-center gap-2 py-1 underline decoration-1 underline-offset-4 hover:decoration-2"
const external = { target: "_blank", rel: "noopener noreferrer" }

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto max-w-6xl px-5 pb-20 sm:px-8 md:pb-28">
      <h2 id={`${id}-title`} className="display mb-8 text-3xl md:mb-10 md:text-4xl">
        {title}
      </h2>
      {children}
    </section>
  )
}

export default function Portfolio() {
  return (
    <div id="top">
      <SiteHeader />
      <main>
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-20 pt-10 sm:px-8 md:grid-cols-[1.15fr_1fr] md:pb-28 md:pt-16">
          <div>
            <h1 className="display text-balance text-[2.6rem] leading-[1.04] sm:text-6xl lg:text-[4.1rem]">
              {profile.headline}
            </h1>
            <p className="mt-6 max-w-[34rem] text-lg leading-relaxed">{profile.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="bg-ink px-6 py-3 font-semibold text-note hover:bg-plum"
              >
                Email me
              </a>
              <a href={profile.cv} download className="border border-ink px-6 py-3 font-semibold hover:bg-ink hover:text-note">
                Download CV
              </a>
            </div>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
              <a href={profile.github} {...external} className={textLink}>
                <Github className="h-5 w-5" aria-hidden /> GitHub
              </a>
              <a href={profile.linkedin} {...external} className={textLink}>
                <Linkedin className="h-5 w-5" aria-hidden /> LinkedIn
              </a>
            </div>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-[30rem]">
            <Guilloche className="h-full w-full" />
            <img
              src={profile.photo}
              alt={profile.name}
              width={560}
              height={560}
              className="absolute left-1/2 top-1/2 h-[56%] w-[56%] -translate-x-1/2 -translate-y-1/2 rounded-full object-cover"
            />
          </div>
        </section>

        <Section id="experience" title="Experience">
          <div className="border-b border-ink/30">
            {experiences.map((job) => (
              <article key={job.company} className="grid gap-4 border-t border-ink/30 py-8 md:grid-cols-[1fr_2fr] md:gap-10">
                <div>
                  <h3 className="text-xl font-bold">{job.company}</h3>
                  <p className="mt-1 font-semibold text-plum">{job.title}</p>
                  <p className="mt-3">{job.period}</p>
                  <p>{job.location}</p>
                </div>
                <ul className="max-w-[42rem] list-disc space-y-2 pl-5 leading-relaxed marker:text-plum">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Section>

        <Section id="projects" title="Projects">
          <div className="grid gap-x-12 gap-y-12 md:grid-cols-2">
            {projects.map((project) => (
              <article key={project.title} className="border-t-4 border-ink pt-5">
                <h3 className="text-2xl font-bold">{project.title}</h3>
                <p className="mt-3 leading-relaxed">{project.description}</p>
                <p className="mt-4 font-semibold text-plum">{project.technologies.join(", ")}</p>
                {project.link && (
                  <a href={project.link} {...external} className={`${textLink} mt-3`}>
                    View project
                  </a>
                )}
              </article>
            ))}
          </div>
        </Section>

        <Section id="skills" title="Skills">
          <dl className="border-b border-ink/30">
            {skills.map((skill) => (
              <div key={skill.group} className="grid gap-1 border-t border-ink/30 py-4 md:grid-cols-[1fr_2fr] md:gap-10">
                <dt className="font-bold">{skill.group}</dt>
                <dd className="leading-relaxed">{skill.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="education" title="Education">
          <h3 className="text-2xl font-bold">{education.degree}</h3>
          <p className="mt-2 text-lg">{education.school}</p>
          <p className="mt-2">
            {education.year}, {education.gpa}
          </p>
        </Section>
      </main>

      <footer id="contact" className="bg-ink text-note">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
          <h2 className="display text-3xl md:text-5xl">Let’s work together</h2>
          <p className="mt-5 max-w-[36rem] text-lg leading-relaxed">
            I’m open to new opportunities in backend, fintech and payments. Email is the quickest way to reach me.
          </p>
          <div className="mt-8 flex flex-col items-start gap-3 text-lg">
            <a href={`mailto:${profile.email}`} className={textLink}>
              <Mail className="h-5 w-5" aria-hidden /> {profile.email}
            </a>
            <a href={`tel:${profile.phone}`} className={textLink}>
              <Phone className="h-5 w-5" aria-hidden /> {profile.phone}
            </a>
            <a href={profile.linkedin} {...external} className={textLink}>
              <Linkedin className="h-5 w-5" aria-hidden /> LinkedIn
            </a>
            <a href={profile.github} {...external} className={textLink}>
              <Github className="h-5 w-5" aria-hidden /> GitHub
            </a>
          </div>
          <p className="mt-14">
            © {new Date().getFullYear()} {profile.name}, {profile.location}
          </p>
        </div>
      </footer>
    </div>
  )
}
