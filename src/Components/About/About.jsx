import React from 'react'
import AboutImg from "../../assets/7358653-removebg-preview.png"
import {IoArrowForward} from "react-icons/io5";
const About = () => {
  return (
    <div className='text-white md:flex overflow-hidden items-center md:flex-wrap
     md:justify-center bg-black shodow-xl mx-0 md:mx-20 bg-opacity-30 rounded-lg p-12'>
        <h2 className='text-2xl md:text-4xl font-bold'>About</h2>
        <div className='md:flex flex flex-col md:flex-row items-center'>
            <img className='md:h-80' src={AboutImg} alt="About img" />
            <ul>
                <div className='flex gap-3 py-4'>
                    <IoArrowForward size={30} className="mt-1" />
                    <span>
                        <h1 className='text-xl md:text-2xl font-semibold leading-normal'>Frondend developer</h1>
                        <p className='text-sm md:text-md leading-tight'>
                            Lorem ipsum dolor sit amet consectetur adipisicing elit.
                             Voluptas explicabo natus reprehenderit laudantium esse vel?
                              Perspiciatis voluptates ipsa, quo ut veritatis ab expedita numquam
                               deleniti mollitia, blanditiis, adipisci magnam laboriosam!
                        </p>
                    </span>
                </div>
                        <div className='flex gap-3 py-4'>
                    <IoArrowForward size={30} className="mt-1" />
                    <span>
                        <h1 className='text-xl md:text-2xl font-semibold leading-normal'>Backend developer</h1>
                        <p className='text-sm md:text-md leading-tight'>
                            Lorem ipsum dolor sit amet consectetur adipisicing elit.
                             Voluptas explicabo natus reprehenderit laudantium esse vel?
                              Perspiciatis voluptates ipsa, quo ut veritatis ab expedita numquam
                               deleniti mollitia, blanditiis, adipisci magnam laboriosam!
                        </p>
                    </span>
                </div>
                                <div className='flex gap-3 py-4'>
                    <IoArrowForward size={30} className="mt-1" />
                    <span>
                        <h1 className='text-xl md:text-2xl font-semibold leading-normal'>Fullstack developer</h1>
                        <p className='text-sm md:text-md leading-tight'>
                            Lorem ipsum dolor sit amet consectetur adipisicing elit.
                             Voluptas explicabo natus reprehenderit laudantium esse vel?
                              Perspiciatis voluptates ipsa, quo ut veritatis ab expedita numquam
                               deleniti mollitia, blanditiis, adipisci magnam laboriosam!
                        </p>
                    </span>
                </div>
            </ul>
        </div>
     </div>
  )
}

export default About