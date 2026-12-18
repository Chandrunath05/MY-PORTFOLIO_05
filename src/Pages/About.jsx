import React from 'react'
import { FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa';
export const About = () => {
    return (
        <div className='py-5 px-6 gap-7 flex flex-col justify-center items-center h-[80vh]'>
            <div className='flex flex-col gap-2 justify-center items-center'>
                <h1 className='text-5xl font-bold font-mono text-center'>About</h1>
                <p className='text-lg font-light tracking-wider mt-1.5'>A brief introduction about who  i am and what i do.</p>
            </div>
            <div className='p-4'>
                <p>I'm Chandrunath, an Electronics and Communication Engineering graduate, currently working as a NOC Engineer at V5 Global.

                    I also completed an internship as a Software Developer at Keel Info Solution, where I gained practical experience in software development and web technologies.

                    I have technical knowledge of Java, Spring Boot, React.js, Angular, JavaScript, and MySQL. I'm passionate about building responsive web applications, learning new technologies, and continuously improving my development skills.

                    My goal is to transition into software development and build innovative, user-friendly applications.</p>
            </div>
            <div className='flex justify-center items-center gap-6 mt-4'>
                <a href='https://github.com/Chandrunath05' target="_blank"> <FaGithub size={35} /></a>
                <a href='https://www.instagram.com/itzs.chandru?dmpr=MXExejV3cXE2enl3NA==' target="_blank"><FaInstagram size={35} /></a>
                <a href='https://www.linkedin.com/in/chandrunath-k-3b2696252/' target="_blank"><FaLinkedin size={35} /></a>
                
            </div>
        </div>
    )
}
export default About;