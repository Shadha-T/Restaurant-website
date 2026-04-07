import React from 'react'
import './SideBar.css'
import { IoAddCircleSharp } from "react-icons/io5";
import { FaList } from "react-icons/fa";
import { MdBorderColor } from "react-icons/md";
import {NavLink} from 'react-router-dom'


const SideBar = () => {
  return (
    <div>
        <div className="sidebar">
            <div className="sidebar-options">
                <NavLink to='/add' className="sidebar-option">
                   <IoAddCircleSharp  className="img" />
                 
                    <p>Add Items</p>
                </NavLink>
                 <NavLink to='/list' className="sidebar-option">
                 <FaList   className="img" />
                    <p>List Items</p>
                </NavLink>
                 <NavLink to='/orders' className="sidebar-option">
                   <MdBorderColor  className="img" />
                    <p>Order Items</p>
                </NavLink>
            </div>
        </div>
    </div>
  )
}

export default SideBar