import React from 'react'

function Contact(){
    const ContactInfo=[
        {
            email:"aymanebelkadi73@gmail.com",
            github:"https://github.com/BELKADIAYMANE",
            linkedin:"https://www.linkedin.com/in/aymane-belkadi-b06987261/",
            
        }
    ]
return (
    <section id="contact"
    className="min-h-screen">
        <h1 className="text-white text-center text-4xl font-bold pt-6">Contact Me</h1>

        <h2 className="text-white pt-6 text-center text-2xl px-2 lg:px-4">Interested in my profile? Here is my contact information. I would be happy to connect and discuss opportunities.</h2>
        
         <div className="pt-12   px-4 md:px-12 lg:px-24">
        {ContactInfo.map((contact=>
        <div className=" text-center bg-slate-900 rounded-xl p-6 space-y-4 max-w-3xl mx-auto shadow-lg "
        key={contact.email}>
            <p className="flex">
                <span className="text-amber-300 w-32 ">Email:</span>{" "}
                
                <a href={`mailto:${contact.email}`}
                className="text-white hover:text-blue-300 transition duration-200">{contact.email}</a>
            </p>
            
             <p className='flex'>
                <span className="text-amber-300 w-32 ">Github:</span>{" "}
                
                <a href={contact.github}
                 target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-blue-300 transition duration-200">Aymane Belkadi</a>
            </p>
            <p className='flex '>
                <span className="text-amber-300 w-32 " >Linkedin:</span>{" "}
                
                <a href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-blue-300 transition duration-200 break-all">Aymane Belkadi</a>
            </p>
            

            






        </div>




        ))
        

        }
        </div>







    </section>
  )
  
}
export default Contact;

