

const {createClient} = require("redis")
const {env_variables} = require("../config/env")




const redisClient = createClient({
    url:env_variables.redis
})

exports.connectRedis = async() => {

    try {

        if(!redisClient.isOpen){
            redisClient.connect()
            console.log("Connected to redis succcessfully")
        }
        
    } catch (error) {

        console.error(`Error connecting to redis:${error.message}`)
        
    }

}