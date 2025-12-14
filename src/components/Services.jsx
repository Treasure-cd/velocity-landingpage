import React from 'react'
import { motion } from 'motion/react'

export const Services = () => {
  return (
    <section className="py-24 px-4 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-12 max-w-2xl">
        <h2 className="text-4xl font-bold tracking-tight text-gray-50 mb-4">
          Velocity Full Stack Growth
        </h2>
        <p className="text-xl text-gray-200">
          We don't just "post" things. We build systems that print revenue.
        </p>
      </div>

      {/* The Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
        
        {/* Card 1: SEO (Large - Spans 2 cols) */}
        <BentoCard 
          title="SEO & Authority" 
          subtitle="Dominate search results."
          className="md:col-span-2 bg-slate-900 text-white"
        >
            {/* Abstract visual for SEO - A climbing graph */}
            <div className="absolute bottom-6 right-6 flex items-end gap-1 h-20 opacity-50">
                <motion.div animate={{ height: [20, 60] }} transition={{ duration: 2, repeat: Infinity, repeatType:"reverse" }} className="w-4 bg-red-600 rounded-t-sm" />
                <motion.div animate={{ height: [35, 80] }} transition={{ duration: 2.2, repeat: Infinity, repeatType:"reverse" }} className="w-4 bg-red-600 rounded-t-sm" />
                <motion.div animate={{ height: [45, 100] }} transition={{ duration: 2.5, repeat: Infinity, repeatType:"reverse" }} className="w-4 bg-red-600 rounded-t-sm" />
            </div>
        </BentoCard>

        {/* Card 2: Social Media (Square) */}
        <BentoCard 
          title="Social Growth" 
          subtitle="Community, not just followers."
          className="bg-purple-100 text-purple-900"
        >
             {/* Visual: Notification bubble */}
             <motion.div 
                whileHover={{ scale: 1.1, rotate: 10 }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-purple-500 rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-lg"
             >
                ❤️
             </motion.div>
        </BentoCard>

        {/* Card 3: PPC/Ads (Tall - Spans 2 rows vertically on desktop) */}
        <BentoCard 
          title="Paid Ads (PPC)" 
          subtitle="Stop burning cash. Start scaling."
          className="md:row-span-2 bg-blue-900 text-white"
        >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,var(--tw-gradient-stops))] from-blue-400/30 to-transparent" />
            <div className="absolute bottom-6 left-6 font-mono text-sm opacity-80">
                <div className='text-red-300'>ROAS: 4.5x</div>
                <div className='text-red-300'>CPC: $0.45</div>
                <div className='text-red-300'>CTR: 3.2%</div>
            </div>
        </BentoCard>

        <BentoCard 
          title="Content Creation" 
          subtitle="Visuals that stop the scroll."
          className="bg-gray-400 text-gray-950"
        >
            {/* Visual: Play button */}
            <div className="absolute top-6 right-6 w-12 h-12 border-2 border-red-500 rounded-full flex items-center justify-center">
                <div className="w-0 h-0 border-t-8 border-t-transparent border-l-12 border-l-gray-950 border-b-8 border-b-transparent ml-1"></div>
            </div>
        </BentoCard>

        <BentoCard 
          title="Brand Strategy" 
          subtitle="The blueprint for everything."
          className="md:col-span-2 bg-orange-50 text-red-900 border border-orange-100"
        >
             <div className="absolute bottom-0 right-0 w-32 h-32 bg-red-600 rounded-tl-full opacity-40"></div>
        </BentoCard>

      </div>
    </section>
  )
}

const BentoCard = ({ children, title, subtitle, className }) => {
    return (
        <motion.div 
            whileHover={{ y: -5 }}
            transition={{ type: "spring", stiffness: 300 }}
            className={`relative overflow-hidden rounded-3xl p-8 flex flex-col justify-between group ${className}`}
        >
            <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-2">{title}</h3>
                <p className="opacity-80 max-w-[80%]">{subtitle}</p>
            </div>
            {children}
        </motion.div>
    )
}

export default Services