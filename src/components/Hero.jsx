import React from 'react'
import Button from './Button';

function Hero(){
  return (
    <div className="text-center  space-y-6 pt-24 min-h-screen">
        <h1  className="text-6xl font-black text-amber-100">
            Aymane Belkadi</h1>
        <h2 className="text-2xl font-black text-amber-100">
            Software Engineer | AI Enthusiast</h2>
        <p className="text-amber-100">
            I build scalable web applications...</p>
    <div className="flex gap-6 justify-center">
      <Button
        text="Download CV"
        color="stone"
        size="large"
        href="CV_1 BELKADI AYMANE.pdf"
      />

      <Button
        text="Contact Me"
        color="stone"
        size="large"
        href="#contact"
        
      />
    </div>
    </div>
  )
}
export default Hero;
