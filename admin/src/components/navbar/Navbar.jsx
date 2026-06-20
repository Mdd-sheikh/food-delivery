import React from 'react'
import './Navbar.css'
import assests from '../../assets/assests'

const Navbar = () => {
  return (
    <div className='navbar'>
        <div className="navbar-container">
            <img src={assests.logo} alt="" />
            <img src={assests.profile_icon} alt="" />
        </div>
    </div>
  )
}

export default Navbar