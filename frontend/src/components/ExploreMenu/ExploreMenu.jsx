import React from 'react'
import './ExploreMenu.css'
import { menu_list } from '../../assets/assets'

const ExploreMenu = ({category,setCategory}) => {
  return (
    <div className='explore-Menu' id='explore-Menu'>
        <h1>Explore our menu</h1>
        <p className='explore-Menu-text'> Diverse menu featuring a delecatable array of dishes. creafted with the
          fitest ingredient and our delicius food</p>
        <div className="explore-Menu-list">
            {menu_list.map((item,index)=>{
                return (
                    <div onClick={()=>setCategory(prev=>prev===item.menu_name?"all":item.menu_name)} key={index} className="explore-Menu-list-item">
                         <img className={category===item.menu_name?"active":""} src={item.menu_image} alt="" />
                         <p>{item.menu_name}</p>
                    </div>
                )
            })}
        </div>
    </div>
  )
}

export default ExploreMenu