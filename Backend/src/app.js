import dotenv from "dotenv"
import express from "express"
import cors from "cors"
import errorMiddleware from "./middleswares/error.middleware.js"
import healthCheckRouter from "./routes/healthCheck.routes.js"
import authCheckRouter from "./routes/authCheck.router.js"
const app = express()


dotenv.config({
    path:"./.env"
})

//basic config
app.use(express.json({limit:"16kb"})); //reads the data from frontend in json 
app.use(express.urlencoded({limit:"16kb" , extended:true})); // read data from url 
app.use(express.static("public")); //serves static files from public which do not required backend

//cors
app.use(cors({
    origin:process.env.CORS_ORIGIN?.split(",") || "http://localhost:5173",
    credentials:true,
    methods:["GET", "POST", "PUT", "DELETE","PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type","Authorization"]
}))


app.use("/api/v1/healthcheck" ,healthCheckRouter);
app.use("/api/v1/login" , authCheckRouter);

app.get("/",(req, res)=>{
    res.send("Hello my dear");
})





app.use(errorMiddleware);
export default app; 