import React from 'react'
import './Footer.css'
import { assets } from '../../assets/asset'
import { FaSquareFacebook } from "react-icons/fa6";
import { BsInstagram } from "react-icons/bs";
import { FaTwitterSquare } from "react-icons/fa";

const Footer = () => {
  return (
    <div className='footer' id='footer'>
        <div className="footer-content">
            <div className="footer-content-left">
    <img src={assets.logo} alt="" />
    <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Similique eum esse, odio aliquam accusantium placeat, nemo expedita suscipit, animi enim exercitationem illo dolores ullam vitae! Dolor incidunt quisquam aliquam voluptas.</p>
    <div className='footer-social-icons'>
<FaSquareFacebook  className='social'/>
<BsInstagram className='social' />
<FaTwitterSquare className='social'/>
    </div>
            </div>
            <div className="footer-content-center">
    <h2>COMPANY</h2>
    <li>Home</li>
    <li>About</li>
    <li>Delivery</li>
    <li>Privacy Policy</li>
            </div>
            <div className="footer-content-right">
    <h2>Get In Touch</h2>
    <ul>
        <li>+0987654321</li>
        <li>fooddelivery@gmail.com</li>
    </ul>
            </div>

        </div>
        <hr />
        <p className='footer-copyright'>Copyright 2026 fooddelivery.com - All Rights Reserved</p>
    </div>
  )
}

export default Footer