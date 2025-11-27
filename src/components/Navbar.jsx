import React from 'react'
import { FaUser } from 'react-icons/fa'
import { HiSun } from 'react-icons/hi'
import { RiSettings3Fill } from 'react-icons/ri'

const Navbar = () => {
  return (
    <>
      <div className="nav flex items-center justify-between px-[100px] h-[90px] border-b-[1px] border-gray-800">
        <div className="logo w-full">
         <h3 className='text-[50px] font-bold sp-text text-center border-[1px] border-gray-800 rounded-2xl'>GenUI</h3>
        </div>
      </div>
    </>
  )
}

export default Navbar