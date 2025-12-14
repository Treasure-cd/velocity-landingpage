import React, { useState } from 'react'
import { ChevronDown } from "lucide-react";
import { motion } from "motion/react";

function NavLink({ children, hasList }) {
  return (
    <motion.div
      className="relative inline-flex items-center gap-1 cursor-pointer px-4 font-bold"
      initial="initial"
      whileHover="hover"
      variants={{}}
    >
      <motion.span className="flex items-center gap-1">
        {children}

        {hasList && (
          <motion.span
            variants={{
              initial: { rotate: 0 },
              hover: { rotate: 180 },
            }}
            transition={{ duration: 0.3 }}
          >
            <ChevronDown size={16} />
          </motion.span>
        )}
      </motion.span>

      <motion.div
        className="absolute left-0 right-0 bottom-0 h-0.5 bg-white origin-center mx-4"
        variants={{
          initial: { scaleX: 0 },
          hover: { scaleX: 1 },
        }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
}




const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <nav className="sticky top-0 w-full flex items-center p-4 bg-linear-to-b from-[#0a0a0aec] via-[#0a0a0aaf] to-[#0a0a0a46] z-100">
        <div className='flex items-center ml-3'>
          <div className='bg-red-600 rounded-full h-8.5 w-8.5 lg:h-10 lg:w-10'/>
         <h3 className='mt-1 ml-1.5 text-xl lg:text-2xl '>Velocity Digital</h3>
        </div>
        <div className="absolute left-1/2 transform -translate-x-1/2 space-x-6 hidden lg:flex">
            <NavLink>Home</NavLink>
            <NavLink>About</NavLink>
            <NavLink hasList>Our Services</NavLink>
        </div>

          <div className="ml-auto hidden lg:flex">
            <NavLink>Contact Us</NavLink>
        </div>
      <button
        className="ml-auto lg:hidden text-xl px-4"
        onClick={() => setIsOpen(!isOpen)}
      >
        ☰
      </button>

{isOpen && (
  <div
    className="w-full absolute top-full left-0 overflow-hidden"
  >
    <div className="bg-[#202020ee] backdrop-blur-md border-t border-white/10 p-4 flex flex-col space-y-4">
      <a href="#">Home</a>
      <a href="#">About</a>
      <a href="#">Our Services</a>
      <a href="#">Contact Us</a>
    </div>
  </div>
)}



        
    </nav>
  )
}

export default NavBar