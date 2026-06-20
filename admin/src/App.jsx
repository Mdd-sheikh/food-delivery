import React from 'react'
import './App.css'
import Navbar from './components/navbar/Navbar'
import Sidebar from './components/sidebar/Sidebar'
import { Routes, Route } from 'react-router-dom'
import Addorder from './pages/add/Addorder'
import Orderlist from './pages/list/Orderlist'
import Order from './pages/order/Order'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
   const url = "http://localhost:4000"

  return (
    <>
   
      <div className="food-del-admin">
         <ToastContainer/>
        <Navbar />
        <hr />
        <div className="sidebar-main">
          <Sidebar />
          <Routes>
            <Route path='/add' element={<Addorder url = {url}/>} />
            <Route path='/orderlist' element={<Orderlist url = {url}/>} />
            <Route path='/order' element={<Order url = {url}/>} />
          </Routes>
        </div>
      </div>
    </>
  )
}

export default App
