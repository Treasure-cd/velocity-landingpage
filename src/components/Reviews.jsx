import React, { useRef, useState } from 'react';
import { useAnimationFrame } from 'motion/react'; // Ensure you have this package
import ReviewCard from './ReviewCard';
import ProblemQuestion from './ProblemQuestion';

const reviews = [
  { id: 1, text: "Actually delivered on the ROI promises. Rare these days.", author: "Alex Okafor", role: "Founder @ Nova" },
  { id: 2, text: "Our SEO was a mess. Now we rank #1 for our main keyword.", author: "Priyanka Adeyemi", role: "Marketing Lead" },
  { id: 3, text: "Stopped burning money on ads that don't convert. Lifesavers.", author: "Jordan Balogun", role: "E-com Manager" },
  { id: 4, text: "They just get it. Minimal back and forth, maximum output.", author: "Casey Adebayo", role: "Creative Director" },
  { id: 5, text: "I was skeptical about the 'viral' claims, but the numbers don't lie.", author: "Samuel Okoye", role: "Content Creator" },
  { id: 6, text: "Professional, fast, and no corporate fluff. Love working with them.", author: "Morgan Bello", role: "CTO @ DevFlow" },
  { id: 7, text: "Turned our stale social feed into an actual community.", author: "Tayo Ogunleye", role: "Brand Manager" },
  { id: 8, text: "Finally, a dashboard I can actually understand. Great reporting.", author: "Jamiu Lawal", role: "VP of Sales" },
  { id: 9, text: "The rebrand is getting us so many compliments. 10/10.", author: "Rilwan Musa", role: "CEO @ UpStart" },
  { id: 10, text: "Support is top tier. They fixed our tracking issue in 20 mins.", author: "Qudus Ajayi", role: "Operations" },
];


const Reviews = () => {
  const containerRef = useRef(null);
  const x = useRef(0);
  const [isHovered, setIsHovered] = useState(false);


  const SPEED = 50;

  useAnimationFrame((t, delta) => {
    if (!containerRef.current) return;
    
    if (isHovered) return;

    const contentWidth = containerRef.current.scrollWidth / 2;
    x.current -= (SPEED * delta) / 1000;

    if (x.current <= -contentWidth) {
      x.current = 0;
    }

    containerRef.current.style.transform = `translateX(${x.current}px)`;
  });

  return (
    <div className="py-16 overflow-hidden relative">
      {/* Section Header */}
      <div className="text-center mb-10 px-4">
        <ProblemQuestion />
        <p className="mt-4 text-lg text-gray-600">
          Trusted by fast-growing brands worldwide.
        </p>
      </div>

      {/* Scrolling Container Wrapper */}
      <div 
        className="relative w-full"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Gradient Masks for Fade Effect */}
        <div className="absolute top-0 left-0 w-24 h-full bg-linear-to-r from-gray-950 to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 right-0 w-24 h-full bg-linear-to-l from-gray-950 to-transparent z-10 pointer-events-none" />

        {/* The Moving Track */}
        <div 
          ref={containerRef}
          className="flex gap-6 w-max px-4 cursor-grab active:cursor-grabbing"
        >
          {[...reviews, ...reviews].map((review, i) => (
            <ReviewCard
              key={i} // Index is fine here since list is static
              text={review.text}
              author={review.author}
              company={review.role}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Reviews;