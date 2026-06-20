import express from 'express'
import cors from 'cors'
import { connextDb } from './config/db.js'
import foodRouter from './routes/foodRoute.js'
import userRouter from './routes/userRoute.js'
import dotevn from 'dotenv'
import cartRoute from './routes/cartRoute.js'


dotevn.config()
const app = express()
const port = 4000
// app config
app.use(cors())
app.use(express.json())



// api endpoints

app.use("/api/food", foodRouter)
app.use("/images", express.static('uploads'))
app.use("/api/user", userRouter) 
app.use("/api/cart",cartRoute)  

// mongoose for data show 

connextDb()


// middleware 
app.get("/", (req, res) => {
    res.send("api is working")
})

app.listen(port, () => {
    console.log(`server is running on  http://localhost:${port}`);

})



