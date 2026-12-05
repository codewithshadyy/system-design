

require("dotenv").config()


const env = {
    DB_URL:process.env.DB_URL,
    redis:process.env.REDIS_URL,
    port:process.env.PORT
}



module.exports = {
    env
}
