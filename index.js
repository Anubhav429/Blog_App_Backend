const express = require('express')
const app = express()

require("dotenv").config();
app.use(express.json())

const allroutes = require("./routes/route")
app.use("/api/v1", allroutes)
const dbconecction = require("./config/db")
dbconecction()
const PORT = process.env.PORT || 4000

app.listen(PORT , ()=>{
    console.log(`APP is running on the PORT ${PORT}`)
})