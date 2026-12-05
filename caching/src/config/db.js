const {env} = require("./env")


const mongoose =  require("mongoose")

async function databaseConnect(){

    try {
        const conn = await mongoose.connect(env.DB_URL)

        console.log("Connected to the mongoDB succesfully")

        

        
    } catch (error) {

        console.log(`Couldn't connect to the databse`)
        console.log(`Error:${error.message}`)
        process.exit(1)
        
    }
}


module.exports = {
    databaseConnect
}