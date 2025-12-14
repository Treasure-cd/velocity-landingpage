import React, { useEffect, useRef } from "react";
import NavBar from "./NavBar";
import { App } from "./classes/App";
import { motion, useInView } from 'framer-motion';
import { TypingEffect } from "./TypingEffect";
import * as THREE from "three";

const Hero = () => {
  const threeContainerRef = useRef(null);
  const appRef = useRef(null);


  useEffect(() => {
    if (!threeContainerRef.current) return;
    if (appRef.current) return;

    const distortion_uniforms = {
      uDistortionX: new THREE.Uniform(new THREE.Vector2(80, 3)),
      uDistortionY: new THREE.Uniform(new THREE.Vector2(-40, 2.5)),
    };

    const distortion_vertex = `
      #define PI 3.14159265358979
      uniform vec2 uDistortionX;
      uniform vec2 uDistortionY;

      float nsin(float val){
        return sin(val) * 0.5 + 0.5;
      }

      vec3 getDistortion(float progress){
        progress = clamp(progress, 0., 1.);
        float xAmp = uDistortionX.r;
        float xFreq = uDistortionX.g;
        float yAmp = uDistortionY.r;
        float yFreq = uDistortionY.g;

        return vec3(
          xAmp * nsin(progress * PI * xFreq - PI / 2.),
          yAmp * nsin(progress * PI * yFreq - PI / 2.),
          0.
        );
      }
    `;

    const myCustomDistortion = {
      uniforms: distortion_uniforms,
      getDistortion: distortion_vertex,
    };

    const options = {
      length: 400,
      width: 20,
      roadWidth: 9,
      islandWidth: 2,
      nPairs: 50,
      roadSections: 3,
      distortion: myCustomDistortion,
    };

    const app = new App(threeContainerRef.current, options);
    appRef.current = app;
    
    app.loadAssets().then(() => app.init());

    return () => {
      if (appRef.current) {
        appRef.current.dispose?.();
        appRef.current = null;
      }
    };
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden bg-black">
      <div ref={threeContainerRef} className="absolute inset-0 w-full h-full z-0" />
      <div className="absolute inset-0 bg-linear-to-b from-black/60 via-transparent to-black/60 z-0"></div>
      <div className="absolute inset-0 z-0">
        <div className="flex h-full flex-col items-center justify-center text-white text-center pb-30">
    <p className="mt-6 text-xl md:text-2xl text-gray-300 max-w-2xl mb-2">
      Drive Your Brand Into The Future
      </p>
    <TypingEffect 
    />

          <button className="px-8 py-4 mt-4 border border-gray-700 rounded-full hover:bg-red-600 hover:border-red-600 hover:text-white transition-all uppercase text-sm font-bold tracking-widest text-gray-300">
            Get Started
          </button>



        </div>
      </div>
    </section>
  );
};

export default Hero;