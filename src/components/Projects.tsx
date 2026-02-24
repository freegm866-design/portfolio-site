import type { FC } from 'react'
import type { Project } from '../data/projects'

type ProjectsProps = {
  /** 项目列表数据 */
  projects: Project[]
}

export const Projects: FC<ProjectsProps> = ({ projects }) => {
  return (
    <section id="projects" className="bg-background text-foreground">
      <div className="mx-auto max-w-5xl px-4 py-20">
        <div className="mb-10 space-y-3">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
            Projects
          </p>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            项目展示
          </h2>
          <p className="max-w-2xl text-sm text-slate-300 sm:text-base">
            这里是我近期的一些项目实践。每个项目都包含截图、简要说明与技术栈。
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group overflow-hidden rounded-2xl border border-slate-800 bg-gradient-to-b from-slate-950 to-slate-900/30 shadow-[0_0_0_1px_rgba(2,6,23,0.8)] transition hover:border-slate-700"
            >
              <a
                href={project.href}
                className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70"
                target={project.href.startsWith('http') ? '_blank' : undefined}
                rel={
                  project.href.startsWith('http')
                    ? 'noreferrer noopener'
                    : undefined
                }
              >
                <div className="relative">
                  <img
                    src={project.imageUrl}
                    alt={`${project.title} 截图`}
                    loading="lazy"
                    className="h-48 w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/90 via-background/15 to-transparent" />
                </div>

                <div className="space-y-3 p-5">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-base font-semibold tracking-tight sm:text-lg">
                      {project.title}
                    </h3>
                    <span className="mt-1 inline-flex items-center rounded-full bg-gradient-to-r from-indigo-500/20 via-sky-500/20 to-cyan-400/20 px-2.5 py-1 text-xs text-slate-200 ring-1 ring-slate-700">
                      查看
                    </span>
                  </div>

                  <p className="text-sm leading-relaxed text-slate-300">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {project.techStack.map((t) => (
                      <span
                        key={`${project.title}-${t}`}
                        className="rounded-full border border-slate-800 bg-slate-950/40 px-3 py-1 text-xs text-slate-200 transition group-hover:border-slate-700"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

