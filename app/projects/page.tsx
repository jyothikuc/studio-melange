'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { getProjects, Project } from '@/lib/strapi'
import ProjectModal from '@/components/ProjectModal'
import BottomNavigation from '@/components/BottomNavigation'

const categories = ['All', 'Architecture', 'Interiors', 'Retail']

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([])
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProjects = async () => {
      setLoading(true)
      const data = await getProjects(
        selectedCategory === 'All' ? undefined : selectedCategory
      )
      setProjects(data)
      setLoading(false)
    }

    fetchProjects()
  }, [selectedCategory])

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project)
    setIsModalOpen(true)
  }

  return (
    <div className="min-h-screen bg-pearl-white">
      {/* Hero */}
      <section className="py-20 px-4 bg-gradient-to-br from-sky-blue to-sky-blue/60 text-white">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Projects</h1>
          <p className="text-xl text-white/90">
            Showcasing our portfolio of innovative architectural solutions
          </p>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="sticky top-0 z-30 bg-white/95 backdrop-blur-md shadow-sm border-b border-sky-blue/10">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex gap-2 overflow-x-auto py-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium whitespace-nowrap transition-all ${
                  selectedCategory === category
                    ? 'bg-sky-blue text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          {loading ? (
            <div className="text-center py-20">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-sky-blue border-t-transparent"></div>
              <p className="mt-4 text-gray-600">Loading projects...</p>
            </div>
          ) : projects.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-600 text-lg">No projects found in this category.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => handleProjectClick(project)}
                  className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition cursor-pointer group"
                >
                  <div className="bg-gray-200 h-64 flex items-center justify-center group-hover:bg-gray-300 transition relative overflow-hidden">
                    <span className="text-gray-400">Project Image</span>
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition"></div>
                  </div>
                  <div className="p-6">
                    <div className="mb-2">
                      <span className="inline-block px-2 py-1 bg-sky-blue/20 text-sky-blue rounded text-xs font-medium">
                        {project.attributes.category}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold mb-2 text-gray-900">
                      {project.attributes.title}
                    </h3>
                    <p className="text-gray-600 mb-4 line-clamp-2">
                      {project.attributes.subtitle}
                    </p>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      {project.attributes.location && (
                        <span>{project.attributes.location}</span>
                      )}
                      {project.attributes.year && (
                        <span>{project.attributes.year}</span>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Project Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

      {/* Bottom Navigation */}
      <BottomNavigation />
    </div>
  )
}
