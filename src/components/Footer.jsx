import React from "react";

function Footer() {
    return (
        <footer className="bg-slate-950 border-t border-slate-800 py-8 mt-16">
            <div className="max-w-6xl mx-auto px-6 flex flex-col items-center space-y-4">

                <h2 className="text-xl font-bold text-white">
                    Aymane Belkadi
                </h2>

                <p className="text-slate-400 text-center">
                    Software Engineer | AI Enthusiast
                </p>

                <div className="flex gap-6">
                    <a
                        href="mailto:aymanebelkadi73@gmail.com"
                        className="text-white hover:text-blue-300 transition duration-200"
                    >
                        Email
                    </a>

                    <a
                        href="https://github.com/BELKADIAYMANE"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white hover:text-blue-300 transition duration-200"
                    >
                        GitHub
                    </a>

                    <a
                        href="https://www.linkedin.com/in/aymane-belkadi-b06987261/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white hover:text-blue-300 transition duration-200"
                    >
                        LinkedIn
                    </a>
                </div>

               

                <p className="text-slate-500 text-sm text-center">
                    © {new Date().getFullYear()} Aymane Belkadi. All rights reserved.
                </p>

            </div>
        </footer>
    );
}

export default Footer;