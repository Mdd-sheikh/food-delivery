import React, { useEffect, useState } from 'react'
import './Orderlist.css'
import axios from 'axios';
import { toast } from 'react-toastify';

const Orderlist = ({url}) => {
  

  const [list, setlist] = useState([]);
console.log(list.data);


  const fetchlist = async () => {
    try {
      const response = await axios.get(`${url}/api/food/list`)
      setlist(response.data.data)
    } catch (error) {
      console.error({ messege: "api is not working", success: false })
    }
  }

  const removeitem = async(foodid) =>{
    const response = await axios.post(`${url}/api/food/remove`,{id:foodid})
    await fetchlist()
    if(response.data.success){
      toast.success("item removed")
    }
    else{
      toast.error("item not removed ")
    }
     
  }

  useEffect(() => {
    fetchlist()
  }, [])
  return (
    <div className='list add flex-col'>
      <p>all food list</p>
      <div className="list-table">
        <div className="list-table-format title">
          <b>image</b>
          <b>name</b>
          <b>category</b>
          <b>pricce</b>
          <b>action</b>

        </div>
        {list.map((item, index) => {
          return (
            <div className='list-table-format' key={index}>
              <img src={`${url}/images/` + item.image} alt="" />
              <p>{item.name}</p>
              <p>{item.category}</p>
              <p>{item.description}</p>
              <p>{item.price}</p>
              <p className='cursor' onClick={()=>removeitem(item._id)}>X</p>

            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Orderlist