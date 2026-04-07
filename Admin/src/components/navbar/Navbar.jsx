import React from 'react'
import './Navbar.css'
import { assets } from '../../assets/assets'
import { FaCircleUser } from "react-icons/fa6";

const Navbar = () => {
  return (
    <div className='navbar'>
        <img className='logo' src={assets.logo} alt="" />
        <FaCircleUser  className="profile"/>
    </div>
  )
}

export default Navbar