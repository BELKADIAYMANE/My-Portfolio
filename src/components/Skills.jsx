import React from 'react'

function Skills(){
    const skills=["Java",
    "Spring Boot",
    "React",
    "PostgreSQL",
    "Git",
    "Docker","Python","FastApi","Design patterns","JWT","Machine Learning","Quantum Computing"];
  return (

    <section id="skills"
    className="min-h-screen ">
      <h1 className=" text-center text-3xl font-bold text-amber-100 pt-9 pb-5"> Skills</h1>
      <p className="text-center text-stone-200 text-lg font-bold">Technologies and tools I use to build software applications</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 pt-16 px-6 md:px-12 lg:px-24 font-bold text-lg">
      {skills.map(skill => <p
       key={skill}
       className="bg-slate-200 rounded-lg text-center p-1 font-semibold hover:bg-slate-300 transition duration-200">{skill}</p>)}
      </div> 
        </section>
     
  )
}
export default Skills;
