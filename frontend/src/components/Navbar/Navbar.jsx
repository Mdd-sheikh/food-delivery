import React, { useContext, useState } from 'react'
import './Navbar.css'
import { assets } from '../../assets/assets'
import { Link, useNavigate } from 'react-router-dom'
import { Context } from '../../Context/StoreContext'

const Navbar = ({ setShowLogin }) => {
    const [menu, setmenu] = useState("home")
    const {token,setToken} = useContext(Context)
    const navigate = useNavigate;
    const logout = () =>{
        localStorage.removeItem("token")
        setToken("")
    }
    return (
        <div className='navbar'>
            <Link to="/"><img src={assets.logo} alt="" className="logo" /></Link>
            <ul className="navbar-menu">
              <Link to="/"> <li onClick={() => setmenu("home")} className={menu === "home" ? "active" : ""}>home</li></Link>
                <li onClick={() => setmenu("menu")} className={menu === "menu" ? "active" : ""}>menu</li>
                <li onClick={() => setmenu("mobile-app")} className={menu === "mobile-app" ? "active" : ""}>mobile-app</li>
                <li onClick={() => setmenu("contact-us")} className={menu === "contact-us" ? "active" : ""}>contact</li>
            </ul>
            <div className="navbar-right">
                <img src={assets.search_icon} alt="" />
                <div className="navbar-search-icon">
                    <Link to="/cart"> <img src={assets.basket_icon} alt="" /></Link>
                    <div className="dot"></div>
                </div>
                {!token?<button onClick={() => setShowLogin(true)}>Sign Up</button>:
                <div className='navbar-profile'>
                     <img src={assets.profile_icon} alt="" />
                     <ul className="nav-profile-dropdown">
                        <li><img src={assets.bag_icon} alt="" /><p>Orders</p></li>
                        <hr />
                        <li onClick={logout}><img src={assets.logout_icon} alt="" /><p>Logout</p></li>
                     </ul>
                </div>}
                
            </div>

        </div>  
    )
}

export default Navbar