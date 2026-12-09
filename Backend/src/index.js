import dotenv from "dotenv"
import app from "./app.js";
import connectDB from "./db/dbconnect.js";
import dns from "dns"

dns.setServers(["1.1.1.1","8.8.8.8"]);

dotenv.config({
    path:"./.env"
})

const port = process.env.PORT || 3000;

connectDB()
.then(()=>{
    app.listen(port , ()=>{
    console.log(`server is running on port: http://localhost:${port}`)
})
})
.catch((error)=>{
    console.log("MongoDb connection error")
})