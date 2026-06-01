import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import type { Project } from '../../types'
import Tag from './Tag'

interface ProjectCardProps {
  project: Project
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
      <Link
        to={`/projects/${project.id}`}
        className="block rounded-xl overflow-hidden bg-surface/50 border border-surface hover:shadow-lg transition-shadow duration-200 group"
      >
        <div className="h-48 bg-surface flex items-center justify-center text-text-secondary text-sm">
          {project.image ? (
            <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
          ) : (
            <span className="font-mono">[ 项目截图 ]</span>
          )}
        </div>
        <div className="p-6">
          <p className="text-xs font-mono text-accent mb-2">{project.tags[0]}</p>
          <h3 className="text-lg font-semibold text-text-primary mb-2 group-hover:text-accent transition-colors">
            {project.title}
          </h3>
          <p className="text-sm text-text-secondary leading-relaxed">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-2 mt-4">
            {project.tags.slice(1, 3).map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
