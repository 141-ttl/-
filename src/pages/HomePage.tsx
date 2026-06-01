import { projects } from '../data/projects'
import Button from '../components/shared/Button'
import SectionTitle from '../components/shared/SectionTitle'
import ProjectCard from '../components/shared/ProjectCard'
import FadeInSection from '../components/shared/FadeInSection'

const featuredIds = ['project-1', 'project-2', 'project-3']
const featuredProjects = projects.filter((p) => featuredIds.includes(p.id))

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="max-w-5xl mx-auto px-6 pt-24 pb-20 text-center">
        <FadeInSection>
          <div className="w-24 h-24 rounded-full bg-surface mx-auto mb-8 flex items-center justify-center text-text-secondary text-sm font-mono">
            [头像]
          </div>
          <h1 className="font-serif text-5xl font-bold text-text-primary mb-4">
            你好，我是 <span className="text-accent">Your Name</span>
          </h1>
          <p className="text-lg text-text-secondary mb-8 max-w-lg mx-auto leading-relaxed">
            全栈开发者 · 构建简洁好用的产品
          </p>
          <div className="flex items-center justify-center gap-4">
            <Button to="/projects" variant="primary">
              查看作品
            </Button>
            <Button to="/#contact" variant="secondary">
              联系我
            </Button>
          </div>
        </FadeInSection>
      </section>

      {/* Featured Projects */}
      <section className="max-w-5xl mx-auto px-6 pb-20">
        <FadeInSection>
          <SectionTitle>精选项目</SectionTitle>
          <p className="text-text-secondary mb-8">
            近期完成的一些代表性作品
          </p>
        </FadeInSection>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProjects.map((project) => (
            <FadeInSection key={project.id}>
              <ProjectCard project={project} />
            </FadeInSection>
          ))}
        </div>
        <div className="text-center mt-10">
          <Button to="/projects" variant="text">
            查看全部项目 →
          </Button>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="bg-surface/30 border-t border-surface/50">
        <div className="max-w-5xl mx-auto px-6 py-20 text-center">
          <FadeInSection>
            <SectionTitle>联系我</SectionTitle>
            <p className="text-text-secondary mb-8 max-w-md mx-auto">
              如果你对我的工作感兴趣，欢迎随时联系交流
            </p>
          </FadeInSection>
          <FadeInSection>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button href="mailto:hello@example.com" variant="primary">
                hello@example.com
              </Button>
              <Button href="https://github.com" variant="secondary">
                GitHub
              </Button>
              <Button href="https://linkedin.com" variant="secondary">
                LinkedIn
              </Button>
            </div>
          </FadeInSection>
        </div>
      </section>
    </div>
  )
}
