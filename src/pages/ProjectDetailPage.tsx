import { useParams, Link } from 'react-router-dom'
import { projects } from '../data/projects'
import Button from '../components/shared/Button'
import Tag from '../components/shared/Tag'
import FadeInSection from '../components/shared/FadeInSection'

export default function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>()
  const project = projects.find((p) => p.id === id)

  if (!project) {
    return (
      <div className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <h1 className="font-serif text-3xl font-bold text-text-primary mb-4">
          项目未找到
        </h1>
        <p className="text-text-secondary mb-8">你查找的项目可能不存在。</p>
        <Button to="/projects" variant="secondary">返回项目列表</Button>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto px-6 pt-24 pb-20">
      {/* Back link */}
      <FadeInSection>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-accent transition-colors mb-8"
        >
          ← 返回项目列表
        </Link>
      </FadeInSection>

      {/* Hero */}
      <FadeInSection>
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
        <h1 className="font-serif text-4xl font-bold text-text-primary mb-4">
          {project.title}
        </h1>
        <div className="flex items-center gap-4 mb-8">
          {project.links.github && (
            <Button href={project.links.github} variant="secondary">
              GitHub →
            </Button>
          )}
          {project.links.live && (
            <Button href={project.links.live} variant="primary">
              在线预览 →
            </Button>
          )}
        </div>
      </FadeInSection>

      {/* Screenshot */}
      <FadeInSection>
        <div className="rounded-xl overflow-hidden bg-surface mb-10 h-80 flex items-center justify-center text-text-secondary font-mono text-sm">
          [ 项目截图 ]
        </div>
      </FadeInSection>

      {/* Description */}
      <FadeInSection>
        <h2 className="text-xl font-semibold text-text-primary mb-4">
          项目介绍
        </h2>
        <p className="text-text-secondary leading-relaxed text-base">
          {project.longDescription}
        </p>
      </FadeInSection>
    </div>
  )
}
