import React from 'react'
import { assets } from '../assets/assets'

const Contact = () => {
    
      

     return (
        <div>
        
        <div className='text-center text-2xl pt-10 text-gray-500 font-bold mt-20 mb-10 '>
          <p>CONTACT <span className='text-gray-700 font-semibold'>US</span></p>
        </div>

        <div className='my-10 flex flex-col md:flex-row gap-10 justify-center  text-gray-600 text-sm mb-28  '>
          <img className='w-full md:max-w-[360px]' src={assets.contact_image} alt="" />

          <div className='flex flex-col justify-center  item-start gap-6  '>
            <p className='font-semibold text-lg text-gray-600 '>Our Office </p>
            <p className='text-gray-500'>5440 Milano Mahagun <br /> Washington, USA </p>
            <p className='text-gray-500'>Tel : 550-8768 <br /> Email : grestack@gmail.com</p>
            <p className='font-semibold text-lg text-gray-600'>Careers At Prescripto</p>
            <p className='text-gray-500'>Learn more about our team and job opening</p>
            <button className='border border-black px-8 py-4 text-sm hover:bg-black hover:text-white transition-all duration-500 '>Explore Jobs</button>
          </div>
        </div>

        </div>
     )
}

export default Contact