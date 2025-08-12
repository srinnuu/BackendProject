let express = require('express');
let ClientUserRouter = express.Router();
let {
    createClientUserHandler,
    getAllClientUserHandler,
    getByIdClientUserHadler,
    deleteByIdClientUserHandler,
    updateByIdClientUserHandler
}=require("../controller/clientUserController")

let checkInput=function(req,res,next){
    if (req.method=="POST"){
        let userDetails=req.body
        let isEmpty=Object.keys(userDetails).length==0
        if (isEmpty){
            res.status(404).json({
                status:"failure",
                message:"user details is empty"
            })
        }
    }else{ 
        next()
    }
}

ClientUserRouter.get("/",getAllClientUserHandler)
ClientUserRouter.post("/",checkInput,createClientUserHandler)
ClientUserRouter.get("/:id",getByIdClientUserHadler)
ClientUserRouter.delete('/:id',deleteByIdClientUserHandler)
ClientUserRouter.put("/:id",updateByIdClientUserHandler)

module.exports=ClientUserRouter 