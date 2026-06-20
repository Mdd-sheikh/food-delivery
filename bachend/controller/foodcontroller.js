import foodmodel from "../model/foodmodel.js";
import fs from 'fs'

const addFood = async (req, res) => {
    let image_filename = `${req.file.filename}`

    const food = new foodmodel({
        name: req.body.name,
        description: req.body.description,
        price: req.body.price,
        category: req.body.category,
        image: image_filename
    })
    try {
        await food.save()
        res.json({ success: true, message: "food added" })
    } catch (error) {
        console.error("error")
        res.json({ success: false, message: "not added" })
    }
}

// all food list 
const listFood = async (req, res) => {
    try {
        const foods = await foodmodel.find({})
        res.json({ success: true, data: foods })
    } catch (error) {
        console.log(error);
        res.json({ success: false, messege: "error" })

    }
}

const removeFood = async (req, res) => {

    try {
        const food = await foodmodel.findById(req.body.id);
        fs.unlink(`uploads/${food.image}`, () => {})

        await foodmodel.findByIdAndDelete(req.body.id);
        res.json({ messege: "food remove", success: true })
    } catch (error) {
        console.log(error);
        res.json({ messege: "not removed", success: false })

    }
}
export { addFood, listFood, removeFood }

