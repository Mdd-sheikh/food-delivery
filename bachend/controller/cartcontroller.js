import userModel from "../model/usermodel.js";

// ad cart item from cart
const addToCart = async (req, res) => {
    try {
        let userdata = await userModel.findOne({ _id: req.body.userId })
        let cartData = await userdata.cartData;
        if (!cartData[req.body.itemid]) {
            cartData[req.body.itemId] = 1;
        }
        else {
            cartData[req.body.itemId] += 1;
        }
        await userModel.findByIdAndUpdate(req.body.userId, { cartData });
        res.json({ success: true, messege: "added to cart" })
    } catch (error) {
        console.log(error);
        res.json({ success: false, messege: "not added" })

    }
}

// remove card item from cart
const removeFromCart = async (req, res) => {

}


// fetch cart data
const getCart = async (req, res) => {

}

export { addToCart, removeFromCart, getCart }