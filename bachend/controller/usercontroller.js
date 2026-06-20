import userModel from "../model/usermodel.js";
import jwt from 'jsonwebtoken'
import bcrypt from 'bcrypt'
import validator from 'validator'


// login user 
const loginUser = async (req, res) => {
    const { email, password } = req.body

    try {
        const user = await new userModel.findOne({ email })

        if (!user) {
            return res.json({ success: false, messege: "user doen't exists" })
        }

        const ismatch = await bcrypt.compare(password, user.password)
        if (!ismatch) {
            return res.json({ success: false, messege: "invalid creditial" })
        }

        const token = createToken(user._id)
        res.json({ success: true, token })
    } catch (error) {
        console.log(error);
        res.json({ success: false, messege: "error" })

    }


}

const createToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET)
}


// registration user
const registerUser = async (req, res) => {
    try {
        const { name, password, email } = req.body;

        const exist = await userModel.findOne({ email })
        if (exist) {
            return res.json({ success: false, messege: "your email is already exist" })
        }


        // validating email format and strong passsword 
        if (!validator.isEmail(email)) {
            return res.json({ success: false, messege: "please enter valid email" })
        }

        if (password.length < 8) {
            return res.json({ success: false, messege: "please enter strong passsword" })
        }


        // hashing
        const salt = await bcrypt.genSalt(10)
        const hassPassword = await bcrypt.hash(password, salt)

        const newUser = new userModel({
            name: name,
            email: email,
            password: hassPassword
        })

        const user = await newUser.save()
        const token = createToken(user._id)
        res.json({ success: true, token })
    } catch (error) {
        console.log(error);
        res.json({ success: false, messege: "error" })

    }
}

export { loginUser, registerUser };