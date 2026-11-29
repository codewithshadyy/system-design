

require("dotenv").config()


exports.env_variables = {
    db_url:process.env.DB_URL,
    port:process.env.PORT,
    redis:process.env.REDIS_URL
}


