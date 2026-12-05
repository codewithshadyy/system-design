
const  {connectRedis} = require("./src/config/redis")
const {databaseConnect} = require("./src/config/db")
const {app} = require("./app")
const {env} = require("./src/config/env")




async function startServer(){


    try {

        await connectRedis()
        await databaseConnect()

        app.listen(env.port, () => {
            console.log(`Server up and live on....`)
            setTimeout(() => {

                console.log(`http://localhost:${env.port}`)
                
            }, 1000);
        })
        
    } catch (error) {

        console.log("failed to start the server")


        console.log("Checking Error.......")
        setTimeout(() => {
            console.log(`Error:${error.message}`)
            
        }, 2000);
        
    }
}


startServer()