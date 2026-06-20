import React, { useContext, useState } from 'react'
import './LoginPopup.css'
import { assets } from '../../assets/assets'
import { Context } from '../../Context/StoreContext'
import axios from 'axios'

const LoginPopup = ({ setShowLogin }) => {
    const [currState, setCurrState] = useState("Login")
    const {url,token,setToken} = useContext(Context)

    const [data, setData] = useState({
        name: "",
        email: "",
        password: ""
    })
  console.log(data);
  
    const inputhandler = (e) => {
        const name = e.target.name
        const value = e.target.value
        setData({ ...data, [name]: value })
    }

    const onlogin = async (event) =>{
      event.preventDefault()

      let newUrl = url;
      if(currState==="login"){
        newUrl += "/api/user/login"
      }
      else{
        newUrl += "/api/user/register"
      }
      const response = await axios.post(`${newUrl}`,data)
      if(response.data.success){
         setToken(response.data.token)
         localStorage.setItem("token",response.data.token)
         setShowLogin(false)
      }
      else{
        alert(response.data.messege)
      }
    }
    return (
        <div className='login-popup'>
            <form className="login-popup-container" onSubmit={onlogin}>
                <div className="login-popup-title">
                    <h2>{currState}</h2>
                    <img onClick={() => setShowLogin(false)} src={assets.cross_icon} alt="" />
                </div>
                <div className="login-popup-input">
                    {currState === "Login" ? <></> : 
                    <input type="text" name='name' value={data.name} onChange={inputhandler} placeholder='your name' required />}

                    <input type="email" name='email' value={data.email} placeholder='Your Email' onChange={inputhandler} required />
                    <input type="password" name='password' value={data.password} onChange={inputhandler} placeholder='password' required />
                </div>
                <button>{currState === "sign up" ? "Create account" : "Login"}</button>
                <div className="login-popup-condition">
                    <input type="checkbox" required />
                    <p>By Continue i agree to the term of use & privacy Policy</p>
                </div>
                {currState === "Login" ? <p>create a new account? <span onClick={() => setCurrState("sign up")}>click</span></p> :
                    <p>Already have an account <span onClick={() => setCurrState("Login")}>Login Here</span></p>}
            </form>
        </div>
    )
}

export default LoginPopup