import React from 'react'
import './Sidebar.css'
import assests from '../../assets/assests';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
    return (
        <div className="sidebar">
            <div className="sidebar-options">
                <NavLink to="/add"><div className="sidebar-option">
                    <img src={assests.profile_icon} alt="" />
                    <p>Add Items</p>

                </div></NavLink>


                <NavLink to="orderlist"> <div className="sidebar-option">
                    <img src={assests.profile_icon} alt="" />
                    <p>list</p>

                </div></NavLink>
                <NavLink to="order"> <div className="sidebar-option">
                    <img src={assests.profile_icon} alt="" />
                    <p>Order</p>

                </div></NavLink>
            </div>
        </div>
    )
}

export default Sidebar;