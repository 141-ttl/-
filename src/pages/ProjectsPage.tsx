import { useState, useMemo } from 'react'
import { projects } from '../data/projects'
import SectionTitle from '../components/shared/SectionTitle'
import ProjectCard from '../components/shared/ProjectCard'
import FadeInSection from '../components/shared/FadeInSection'
import Tag from '../components/shared/Tag'

export default function ProjectsPage() {
  const [activeTag, setActiveTag] = useState<string | null>(null)

  const allTags = useMemo(() => {
    const tagSet = new Set(projects.flatMap((p) => p.tags))
    return Array.from(tagSet).sort()
  }, [])

  const filteredProjects = useMemo(() => {
    if (!activeTag) return projects
    return projects.filter((p) => p.tags.includes(activeTag))
  }, [activeTag])

  return (
    <div className="max-w-5xl mx-auto px-6 pt-24 pb-20">
      <FadeInSection>
        <SectionTitle>所有项目</SectionTitle>
        <p className="text-text-secondary mb-8">
          按技术标签筛选感兴趣的内容
        </p>
      </FadeInSection>

      {/* Tag filter bar */}
      <FadeInSection>
        <div className="flex flex-wrap gap-2 mb-12">
          <Tag active={activeTag === null} onClick={() => setActiveTag(null)}>
            全部
          </Tag>
          {allTags.map((tag) => (
            <Tag
              key={tag}
              active={activeTag === tag}
              onClick={() => setActiveTag(activeTag === tag ? null : tag)}
            >
              {tag}
            </Tag>
          ))}
        </div>
      </FadeInSection>

      {/* Project grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <FadeInSection key={project.id}>
            <ProjectCard project={project} />
          </FadeInSection>
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <p className="text-center text-text-secondary py-12">
          没有找到匹配的项目
        </p>
      )}
    </div>
  )
}
