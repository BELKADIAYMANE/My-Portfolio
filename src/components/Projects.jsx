import React from 'react'

 function Projects(){
    const projects=[
        {
            Title:"Trade Management System",
            Description:"Full-stack web application for managing import and export requests with JWT authentication.",
            Technologies:"Java, Spring Boot, React, PostgreSQL",
            Github:"https://github.com/BELKADIAYMANE/TradeManagementSystem"
        },
        {
            Title:"Quantum-Inspired Scheduling and Optimization",
            Description:"Research project using quantum-inspired optimization and machine learning for sustainable microgrids.",
            Technologies:"Python, QAOA, VQC, QSVC",
            Github:"https://github.com/BELKADIAYMANE/Quantum-Inspired-Scheduling-and-Optimization-for-Sustainable-Microgrid-Operation"
        },
        {
            Title:"Smart City Management System",
            Description:"Java application for managing buildings, residents, sensors, and smart devices in a smart city.",
            Technologies:"Java, OOP",
            Github:"https://github.com/BELKADIAYMANE/The-Smart-City-Management-System-project"
        },
];
  return (
    <section
    id="Projects"
    className="min-h-screen">
        <h1
        className="font-black text-center text-amber-100 text-3xl pt-8 pb-8 ">Projects</h1>

        {
           <div className="pt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-6 md:px-12 lg:px-24">
            {projects.map(project=>(
                <div key={project.Title}
                className="bg-slate-900 rounded-xl p-6 space-y-4"
                >
                    <h2>
                        <span className="font-bold text-amber-300">Title:</span>{" "}
                        <span className="text-white">{project.Title}</span>
                    
                    </h2>
                    <p>
                         <span className="font-bold text-amber-300">Description:</span>{" "}
                         <span className="text-white">{project.Description}</span>
</p>
                    <p>
                        <span className="font-bold text-amber-300">Technologies:</span>{" "}
                        <span className="text-white">{project.Technologies}</span>
                    </p>
                    
                   <p>
    <span className="font-bold text-amber-300">GitHub:</span>{" "}
    <a
        href={project.Github}
        target="_blank"
        rel="noopener noreferrer"
        className="text-white hover:text-blue-300 underline"
    >
        View Repository
    </a>
    </p>
</div>)
                

)}
</div>
}

        
        
            
            
    </section>
  )
}
export default Projects;
