
const {env} = require("../config/env")
const {createClient} = require("redis")


const redisClient = createClient({
    url:env.redis
})


async function connectRedis(){

    try {

        if(!redisClient.isOpen){
            const conn = await redisClient.connect()
            console.log(`Connected to redis successfully `)
        }
        
    } catch (error) {


           console.log(`Error connectng to redis:${error.message}`)
        process.exit(1)
        
    }
}


module.exports = {
    redisClient, connectRedis
}