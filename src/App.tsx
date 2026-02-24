import './App.css'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'
import { projects } from './data/projects'

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Hero
        title="你的名字"
        subtitle="前端开发者 / 全栈工程师，专注于打造高性能、精致体验的 Web 应用。"
        avatarUrl="https://placehold.co/240x240/png"
      />
      <Projects projects={projects} />
    </div>
  )
}

export default App
