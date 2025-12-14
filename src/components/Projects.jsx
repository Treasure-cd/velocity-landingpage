"use client"

import { useState } from "react"
import { motion } from "motion/react"
import { ArrowUpRight } from "lucide-react"

const projects = [
  {
    id: 1,
    client: "Velvet Co.",
    category: "Rebranding & Strategy",
    year: "2024",
    color: "bg-red-600",
    image: "http://plus.unsplash.com/premium_photo-1728759439385-aed7375d1d4f?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 2,
    client: "Nexus Tech",
    category: "SaaS SEO Campaign",
    year: "2024",
    color: "bg-gray-800",
    image: "https://images.unsplash.com/photo-1762791952347-a2297abf582f?q=80&w=725&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 3,
    client: "Oasis Drink",
    category: "Social Media Launch",
    year: "2023",
    color: "bg-red-500",
    image: "https://images.unsplash.com/photo-1724642487344-d13ccaa138dc?q=80&w=890&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 4,
    client: "Apex Gear",
    category: "PPC & Ad Creative",
    year: "2023",
    color: "bg-gray-700", // Medium gray
    image: "https://images.unsplash.com/photo-1703359328090-60343f68171a?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
]

export const SelectedWork = () => {
  const [hoveredProject, setHoveredProject] = useState(null)

  return (
    <section className="py-24 px-4 bg-black">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-gray-800 pb-8">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-white">Selected Work</h2>
          <p className="text-gray-500 mt-4 md:mt-0">(2025)</p>
        </div>

        {/* The Project List */}
        <div className="flex flex-col">
          {projects.map((project) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
              className={`
                group relative flex flex-col md:flex-row items-center justify-between 
                py-12 border-b border-gray-800 cursor-pointer transition-all duration-300
                ${hoveredProject && hoveredProject !== project.id ? "opacity-30 blur-[1px]" : "opacity-100"}
              `}
            >
              {/* Text Content */}
              <div className="w-full md:w-1/2 z-10">
                <span className="text-sm text-gray-500 mb-2 block">{project.category}</span>
                <h3 className="text-3xl md:text-5xl font-bold text-white group-hover:translate-x-4 transition-transform duration-300">
                  {project.client}
                </h3>
              </div>

              {/* Hover Reveal Image (Simulated with a colored div here) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{
                  opacity: hoveredProject === project.id ? 1 : 0,
                  scale: hoveredProject === project.id ? 1 : 0.8,
                  rotate: hoveredProject === project.id ? -2 : 0,
                }}
                transition={{ duration: 0.3 }}
                className={`
                  hidden md:block absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 
                  w-[400px] h-[250px] rounded-xl shadow-2xl pointer-events-none z-20 overflow-hidden
                  ${project.color}
                `}
              >
                <img src={project.image || "/placeholder.svg"} alt={project.client} className="w-full h-full object-cover" />
                <div className="w-full h-full flex items-center justify-center text-white font-bold opacity-20 text-4xl">
                  PROJECT IMAGE
                </div>
              </motion.div>

              {/* Button / Arrow */}
              <div className="w-full md:w-auto flex justify-end mt-4 md:mt-0 z-10">
                <div className="flex items-center gap-2 text-gray-400 group-hover:text-red-500 transition-colors">
                  <span className="font-medium">View Case Study</span>
                  <ArrowUpRight className="group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button className="px-8 py-4 border border-gray-700 rounded-full hover:bg-red-600 hover:border-red-600 hover:text-white transition-all uppercase text-sm font-bold tracking-widest text-gray-300">
            View All Projects
          </button>
        </div>
      </div>
    </section>
  )
}

export default SelectedWork
