
import express,{Express} from "express"
import { config } from "dotenv"
import cors from 'cors'
import { connectDB } from "./utils/db"
import routes from "./routes"


const app:Express = express()
config()

const port = process.env.PORT || 8080  


connectDB()


// MIDDLESWARES
app.use(cors({
    origin: process.env.HOST_URL || "*" 
}))

app.use(express.json)




app.use("/api",routes)


//ENDPOINTS


app.listen(port,()=> console.log(`Server running on port ${port}`))

