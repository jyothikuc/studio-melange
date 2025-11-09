'use client'

import { X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { Project } from '@/lib/strapi'

interface ProjectModalProps {
  project: Project | null
  isOpen: boolean
  onClose: () => void
}

export default function ProjectModal({
  project,
  isOpen,
  onClose,
}: ProjectModalProps) {
  if (!project) return null

  const { attributes } = project

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          >
            {/* Modal Content */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            >
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 z-10 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition"
                aria-label="Close modal"
              >
                <X size={24} className="text-gray-900" />
              </button>

              {/* Project Image */}
              <div className="bg-gray-200 h-64 md:h-96 flex items-center justify-center">
                <span className="text-gray-400 text-lg">
                  {attributes.title} Image
                </span>
              </div>

              {/* Project Details */}
              <div className="p-6 md:p-8">
                <div className="mb-4">
                  <span className="inline-block px-3 py-1 bg-sky-blue/20 text-sky-blue rounded-full text-sm font-medium">
                    {attributes.category}
                  </span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-2 text-gray-900">
                  {attributes.title}
                </h2>
                <p className="text-xl text-gray-600 mb-6">{attributes.subtitle}</p>
                <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                  {attributes.description}
                </p>

                {/* Project Meta */}
                <div className="grid md:grid-cols-3 gap-4 pt-6 border-t border-gray-200">
                  {attributes.location && (
                    <div>
                      <h3 className="text-sm font-semibold text-gray-500 mb-1">
                        Location
                      </h3>
                      <p className="text-gray-900">{attributes.location}</p>
                    </div>
                  )}
                  {attributes.year && (
                    <div>
                      <h3 className="text-sm font-semibold text-gray-500 mb-1">
                        Year
                      </h3>
                      <p className="text-gray-900">{attributes.year}</p>
                    </div>
                  )}
                  {attributes.type && (
                    <div>
                      <h3 className="text-sm font-semibold text-gray-500 mb-1">
                        Type
                      </h3>
                      <p className="text-gray-900">{attributes.type}</p>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

