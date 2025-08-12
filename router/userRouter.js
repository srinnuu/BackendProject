let express = require('express');
let UserRouter = express.Router();
let {
    createUserHandler,
    getAllUserHandler,
    getByIdUserHadler,
    deleteByIdUserHandler,
    updateByIdUserHandler
}=require("../controller/userController")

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


const getAllProductHandler = async function (req,res){
    try{

       
        let query = req.query;
        let selectQuery = query.select;
        let sortQuery = query.sort;

        let queryResProm = ProductModel.find();

        if(sortQuery){
            let order = sortQuery.split(" ")[1];
            let sortParam = sortQuery.split(" ")[0];
            if(order=="inc"){
                queryResProm = queryResProm.sort(sortParam); 
            }else{
                queryResProm = queryResProm.sort(-sortParam);
            }
        }
        if(selectQuery){
            queryResProm = queryResProm.select(selectQuery);
        }

        const result = await queryResProm;

        res.status(200).json({
            message:result,
            status:"success",
        })
    }catch(err){
        res.status(500).json({
            message:err.message,
            status:"failure"
        })
    }
       
      
}



UserRouter.get("/",getAllProductHandler)
UserRouter.post("/",checkInput,createUserHandler)
UserRouter.get("/:id",getByIdUserHadler)
UserRouter.delete('/:id',deleteByIdUserHandler)
UserRouter.put("/:id",updateByIdUserHandler)

module.exports=UserRouter 