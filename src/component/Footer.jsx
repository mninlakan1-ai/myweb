import React from 'react'

function Footer() {
  return (
    <>
      <footer className='bg-gray-600 text-white shadow-inner pt-10 py-20'>
        <div className='flex flex-col md:flex-row justify-between gap-8 mx-auto max-w-6xl'>
            <div className='flex-1'>
                <h1 className='font-bold text-xl'>Games Center Website</h1>
                <p>Recommed games for everyone</p>
            </div>
            <div className='flex-1'>
                <h1 className='font-bold text-xl'>About</h1>
                <p>Who love play games this website suitable for you</p>
            </div>
            <div className='flex-1'>
                <h1 className='font-bold text-xl'>Contact</h1>
                <p>Email: m.ninlakan1@gmail.com</p>
                <p>Instragram: ninlakan_8</p>
            </div>
        </div>
      </footer>
    </>
  )
}

export default Footer