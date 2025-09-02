import React from 'react'
import avatarImg from "../../assets/7358602-removebg-preview.png"
import TextChanger from '../Porjects/TextChanger'

const Home = () => {
  return (
    <div className='text-white flex w-full justify-between 
    items-start p-10 md:p-20'>
        <div className='md:w-2/4 md:pt-10'>
        <h1 className='text-3xl md:text-6xl font-bold flex leading-normal tracking-tighter'>
            <TextChanger/>
        </h1>
        <p className='text-sm md:text-2xl tracking-tight mt-4'>
            Lorem ipsum, dolor sit amet  consectetur ab blanditiis laboriosam atque assumenda animi accusamus? Accusamus
        </p>
        <button className='mt-5 md:mt-10 text-white py-2 px-3
         text-sm md:text-lg md:py-2 md:px-4
         hover:opacity-85 duration-300 hover:scale-105 font-semibold bg-[#465697] rounded-full'>Contact Me</button>
        </div>
        <div>
            <img src={avatarImg} alt="" />
        </div>

    </div>
  )
}

export default Home