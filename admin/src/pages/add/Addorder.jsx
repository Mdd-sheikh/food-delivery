import React, { useState } from 'react'
import './Addorder.css'
import assests from '../../assets/assests'
import axios from 'axios'
import { toast } from 'react-toastify'

const Addorder = ({ url }) => {

    const [image, setImage] = useState(false)
    const [food, setFood] = useState({
        name: "",
        description: "",
        price: "",
        image: "",
        category: "",



    })

    const onsubmithandler = async (e) => {
        e.preventDefault()

        const formdata = new FormData();
        formdata.append("name", food.name)
        formdata.append("description", food.description)
        formdata.append("price", Number(food.price))
        formdata.append("category", food.category)
        formdata.append("image", image)

        const response = await axios.post(`${url}/api/food/add`, formdata)
        if (response.data.success) {
            setFood({
                name: "",
                description: "",
                price: "",
                image: "",
                category: "select",



            })
            setImage(false)
            toast.success("food added successfully")
        }
        else {
            toast.error("something went wrong")
        }

    }



    const inputdataHandler = (e) => {
        setFood({ ...food, [e.target.name]: e.target.value })
    }
    return (
        <div className='addorder'>
            <form className='flex-col' onSubmit={onsubmithandler}>


                <div className="add-img-upload flex-col">
                    <p>image upload</p>
                    <label htmlFor="file">
                        <img src={image ? URL.createObjectURL(image) : assests.upload_image} alt="" />
                    </label>
                    <input onChange={(e) => setImage(e.target.files[0])} type="file" name="" id="file" hidden required />
                </div>
                <div className="add-product-name flex-col">
                    <p>Product name</p>
                    <input type="text" placeholder='type here..' name='name' value={food.name} onChange={inputdataHandler} />
                </div>
                <div className="add-product-description flex-col">
                    <p>Description</p>
                    <textarea name="description" rows="6" placeholder='write content here ' value={food.description} required onChange={inputdataHandler}></textarea>
                </div>
                <div className="add-create-price">
                    <div className="add-category flex-col">
                        <p>Product Category</p>
                        <select name="category" id="" value={food.category} onChange={inputdataHandler}>
                            <option value="salad">salad</option>
                            <option value="Rolls">Rolls</option>
                            <option value="Deserts">Deserts</option>
                            <option value="sandwich">sandwich</option>
                            <option value="cake">cake</option>
                            <option value="pure veg">pure veg</option>
                            <option value="pasta">pasta</option>
                            <option value="noodle">Noodle</option>
                        </select>
                    </div>
                    <div className="add-price flex-col">
                        <p>Product price</p>
                        <input type="number" name='price' value={food.price} placeholder='add price' onChange={inputdataHandler} />
                    </div>
                </div>
                <button type='submit' className='add-btn'>Add</button>
            </form>
        </div>
    )
}

export default Addorder