

const {databaseConnect} = require("../config/db")



exports.findById = async (req, res) => {



    try {


        const prodcustCollection = databaseConnect.con
        
    } catch (error) {

        return res.status(500).json({
            sucess:false,
            message:"Server error",
            error:error.message
        })
        
    }
    
}