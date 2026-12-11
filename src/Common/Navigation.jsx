import React from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from '../Pages/Home';
import About from '../Pages/About';
import Skills from '../Pages/Skills';
import Contact from '../Pages/Contact';

export const Navigation = () => {
    return (
        <BrowserRouter>
            <nav className='flex justify-center  gap-5 border-2 rounded-2xl p-1 '>
                <Link to='/'>Home</Link>
                <Link to='/About'>About</Link>
                <Link to='/Project'>Project</Link>
                <Link to='/Contact'>Contact</Link>
            </nav>

            <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/About' element={<About />} />
                <Route path='/Project' element={<Skills />} />
                <Route path='/Contact' element={<Contact />} />
            </Routes>
        </BrowserRouter>

    )
}
export default Navigation;