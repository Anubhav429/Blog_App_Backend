const mongoose = require("mongoose")
const dbconecction = ()=>{
    mongoose.connect(process.env.MONGODB_URL)
    .then(()=>{
        console.log("DB connection Successfull")

    })
    .catch(()=>{
        console.log("Issue in DB connection")

    })
}
module.exports = dbconecction