import { motion } from "motion/react"
import { Instagram, Linkedin, Twitter, ArrowUpRight } from "lucide-react"

const Footer = () => {
  return (
    <footer className="bg-black text-white pt-20 pb-10 px-4 overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-gray-700 to-transparent opacity-50"></div>

      <div className="max-w-7xl mx-auto flex flex-col h-full justify-between">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-24">
          {/* The Huge Headline */}
          <div className="max-w-3xl">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter leading-[0.9] mb-8"
            >
              Let's make <br />
              <span className="text-gray-500">noise.</span>
            </motion.h2>
          </div>

          {/* The Big Button */}
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="group relative cursor-pointer">
            <div className="absolute inset-0 bg-red-500 rounded-full blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-500"></div>
            <button className="relative bg-white text-black text-xl md:text-2xl font-bold py-6 px-12 rounded-full flex items-center gap-4">
              Start a Project
              <div className="w-8 h-8 bg-black rounded-full text-white flex items-center justify-center group-hover:rotate-45 transition-transform duration-300">
                <ArrowUpRight size={18} />
              </div>
            </button>
          </motion.div>
        </div>

        {/* MIDDLE SECTION: Links & Info */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-t border-gray-800 pt-16 mb-16">
          {/* Column 1: Identity */}
          <div className="md:col-span-1">
            <h3 className="text-2xl font-bold mb-4">VELOCITY DIGITAL.</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              We build brands that people actually want to talk about. Based in Uyo, working globally.
            </p>
          </div>

          {/* Column 2: Sitemap */}
          <div>
            <h4 className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-6">Sitemap</h4>
            <ul className="space-y-4">
              {["Services", "Work", "About", "Careers"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-lg hover:text-red-500 transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Socials */}
          <div>
            <h4 className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-6">Socials</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-2 group cursor-pointer hover:text-red-500 transition-colors">
                <Instagram size={20} /> <span>Instagram</span>
              </li>
              <li className="flex items-center gap-2 group cursor-pointer hover:text-red-500 transition-colors">
                <Twitter size={20} /> <span>Twitter / X</span>
              </li>
              <li className="flex items-center gap-2 group cursor-pointer hover:text-red-500 transition-colors">
                <Linkedin size={20} /> <span>LinkedIn</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h4 className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-6">Contact</h4>
            <a
              href="mailto:hello@velocitydig.com"
              className="text-xl font-medium block hover:text-red-500 transition-colors mb-2"
            >
              hello@velocitydig.com
            </a>
            <p className="text-gray-400 text-sm">+2349038393859</p>
          </div>
        </div>

        {/* BOTTOM SECTION: Legal */}
        <div className="flex flex-col md:flex-row justify-between items-center text-xs text-gray-600">
          <p>&copy; 2025 Velocity Digital Inc. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
