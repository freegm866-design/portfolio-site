import type { FC } from 'react'

type HeroProps = {
  /** 主页主标题，例如个人名字或身份 */
  title: string
  /** 简短的自我介绍文案 */
  subtitle: string
  /** 头像图片地址 */
  avatarUrl: string
}

export const Hero: FC<HeroProps> = ({ title, subtitle, avatarUrl }) => {
  return (
    <section className="min-h-screen bg-background text-foreground">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-10 px-4 py-20 md:flex-row md:justify-between">
        <div className="space-y-6 text-center md:text-left">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
            Portfolio
          </p>
          <h1 className="bg-gradient-to-r from-indigo-400 via-sky-400 to-cyan-300 bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-5xl md:text-6xl">
            {title}
          </h1>
          <p className="max-w-xl text-base text-slate-300 sm:text-lg">
            {subtitle}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 md:justify-start">
            <a
              href="#projects"
              className="rounded-full bg-gradient-to-r from-indigo-500 via-sky-500 to-cyan-400 px-6 py-2.5 text-sm font-medium text-background shadow-lg shadow-sky-500/40 transition hover:brightness-110"
            >
              查看项目
            </a>
            <a
              href="#contact"
              className="rounded-full border border-slate-700 px-6 py-2.5 text-sm font-medium text-slate-100 transition hover:border-sky-400 hover:text-sky-300"
            >
              联系我
            </a>
          </div>
        </div>

        <div className="relative mt-6 h-40 w-40 shrink-0 md:mt-0 md:h-56 md:w-56">
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-indigo-500 via-sky-500 to-cyan-400 opacity-60 blur-3xl" />
          <div className="relative flex h-full w-full items-center justify-center rounded-full border border-slate-800 bg-gradient-to-b from-slate-900 to-slate-950 shadow-[0_0_60px_rgba(56,189,248,0.35)]">
            <img
              src={avatarUrl}
              alt="Avatar"
              className="h-32 w-32 rounded-full object-cover ring-2 ring-slate-700 md:h-40 md:w-40"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

