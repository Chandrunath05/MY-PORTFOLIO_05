import React from 'react'

export const Home = () => {
  return (
    <div className='flex justify-center items-center flex-col h-[70vh] gap-10'>
      <div>
        <h1 className='text-6xl font-bold font-mono text-center'>Hello,I'm Chandrunath</h1>
        <p className='text-lg font-light tracking-wider mt-1.5'>A passionate developer focused on creating beautiful and functional web experiences.</p>
      </div>
      <div className='flex gap-2.5'>
        <button className='py-2 px-4 bg-black text-white rounded-lg'>Get in touch</button>
        <button className='py-2 px-4 border-1 rounded-lg'>View my work</button>
      </div>
      <div>
        
      </div>
    </div>
  )
}
export default Home;