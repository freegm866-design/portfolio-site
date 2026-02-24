export type Project = {
  title: string
  description: string
  techStack: string[]
  imageUrl: string
  href: string
}

export const projects: Project[] = [
  {
    title: '项目一：作品集网站',
    description:
      '一个简洁现代的个人作品集网站，包含关于我、项目展示与联系方式等模块，支持移动端适配与平滑滚动。',
    techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    imageUrl: 'https://placehold.co/1200x800/png?text=Project+Screenshot',
    href: '#',
  },
  {
    title: '项目二：待办清单应用',
    description:
      '支持增删改查、筛选与本地持久化的 TODO 应用，注重交互细节与性能体验。',
    techStack: ['React', 'TypeScript', 'LocalStorage'],
    imageUrl: 'https://placehold.co/1200x800/png?text=Project+Screenshot',
    href: '#',
  },
  {
    title: '项目三：数据看板',
    description:
      '以卡片与图表展示关键指标的仪表盘页面，提供响应式布局与良好的可读性。',
    techStack: ['React', 'TypeScript', 'Tailwind CSS'],
    imageUrl: 'https://placehold.co/1200x800/png?text=Project+Screenshot',
    href: '#',
  },
]

