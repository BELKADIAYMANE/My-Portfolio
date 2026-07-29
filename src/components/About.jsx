import React from "react";

function About() {
  return (
    <section
      id="about"
      className="min-h-screen flex justify-center px-6 pt-2 md:pt-4 lg:pt-6"
    >
      <div className="max-w-4xl">
        <p className="text-center text-3xl text-amber-300 font-semibold tracking-widest uppercase mb-3">
          Get to know me 
        </p>

        <h2 className="text-3xl md:text-5xl font-black text-amber-100 mb-8">
          About Me
        </h2>

        <div className="space-y-6 text-lg leading-relaxed text-stone-200">
          <p>
            Hi, I'm{" "}
            <span className="text-amber-300 font-semibold">
              Aymane Belkadi
            </span>
            , a Software Engineer and AI enthusiast currently pursuing my
            Master's in ICT Software Engineering.
          </p>

          <p>
            I enjoy building scalable applications, solving real-world
            problems, and exploring Artificial Intelligence and Machine
            Learning.
          </p>

          <p>
            I'm actively seeking opportunities in Software Engineering, AI,
            and Machine Learning.
          </p>

          <p className="text-amber-200 font-medium">
            Based in Utrecht, the Netherlands.
          </p>
        </div>

        <div className="mt-10">
          <a
            href="#Projects"
            className="inline-block bg-amber-200 text-blue-950 px-6 py-3 rounded-lg font-bold hover:scale-105 transition duration-200"
          >
            View My Projects
          </a>
        </div>
      </div>
    </section>
  );
}

export default About;