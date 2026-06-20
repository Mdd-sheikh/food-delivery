import React, { useContext } from 'react'
import './FoodDisplay.css'
import { Context } from '../../Context/StoreContext'
import FoodItem from './FoodItem/FoodItem'



const FoodDisplay = ({category}) => {
    const {food_list} = useContext(Context)
  return (
    <div className='food-display' id='FoodDisplay'>
       <h2>Top Dishes near you</h2>
       <div className="food-display-list">
        {food_list.map((item,index)=>{
            if (category==="all" || category ===item.category) {
              return <FoodItem key={index} id={item._id} name={item.name} description={item.description} price = {item.price} image={item.image}/>
                
               
            }
            
        })}
       </div>
    </div>
  )
}

export default FoodDisplay