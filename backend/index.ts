import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import router from "./routers"
import cookieParser from "cookie-parser"
import errorMiddleware from "./middlewares/error.middleware";

dotenv.config()


const app = express()
app.use(cookieParser())
const port = process.env.PORT || 5001
app.use(cors({
    origin: process.env.FRONTEND_URL , 
    credentials: true
}));
app.use(express.json())
app.set('trust proxy', true);



app.use("/api",router)


app.use(errorMiddleware);

app.listen(port ,()=>{
    console.log(`Server is running port : ${port}`);
    
})