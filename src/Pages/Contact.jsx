import { MailCheck, MapPin, Phone, Send, } from 'lucide-react';
import React from 'react'

export const Contact = () => {
  return (
    <div className='py-5 px-6'>

      <div className='flex flex-col justify-center items-center'>
        <h1 className='text-5xl font-bold font-mono text-center'>Contact</h1>
        <p className='text-lg font-light tracking-wider mt-1.5'>Feel free to reach out for collaboration, opportunities, or just to say hello!</p>
      </div>


      <div className='flex flex-row gap-3 mt-6 p-6 justify-around items-center'>

        {/* left */}
        <div className='flex flex-col gap-3.5 items-start'>
          <div className='flex justify-center items-center gap-2.5'>
            <div >
              <MailCheck size={30} />
            </div>
            <div>
              <h1>Email</h1>
              <p>chandrunath59@gmail.com</p>
            </div>
          </div>
          <div className='flex justify-center items-center gap-2.5'>
            <div >
              <Phone size={30} />
            </div>
            <div>
              <h1>Phone</h1>
              <p>9600158605</p>
            </div>
          </div>
          <div className='flex justify-center items-center gap-2.5'>
            <div >
              <MapPin size={30} />
            </div>
            <div>
              <h1>Location</h1>
              <p>Vandavasi, Tamilnadu</p>
            </div>
          </div>
        </div>

        {/* right */}
        <div className='flex flex-col gap-3.5' >
          <div className='flex gap-2.5'>
            <Send />
            <h1 className='w-full text-xl font-bold'>Send a Message</h1>
          </div>
          <div className='flex flex-col gap-3.5 justify-center items-center px-10 py-2 w-[400px]' >
            <input
              className="w-full border border-gray-300 rounded-xl px-3 py-1.5 text-black 
             placeholder-gray-500 outline-none transition-all duration-300
             focus:border-black focus:ring-2 focus:ring-gray-200" placeholder='Name*' />
            <input
              className="w-full border border-gray-300 rounded-xl px-3 py-1.5 text-black 
             placeholder-gray-500 outline-none transition-all duration-300
             focus:border-black focus:ring-2 focus:ring-gray-200" placeholder='Email*' />
            <input
              className="w-full border border-gray-300 rounded-xl px-3 py-1.5 text-black 
             placeholder-gray-500 outline-none transition-all duration-300
             focus:border-black focus:ring-2 focus:ring-gray-200" placeholder='Subject' />
            <input
              className="w-full border border-gray-300 rounded-xl px-3 py-1.5 text-black 
             placeholder-gray-500 outline-none transition-all duration-300
             focus:border-black focus:ring-2 focus:ring-gray-200" placeholder='Your Message*' />
            <button className='flex gap-2 bg-black text-white px-4 py-2 rounded-2xl w-full'><span><Send /><image /></span>Send Message</button>
          </div>
        </div>
      </div>
    </div>
  )
}
export default Contact;