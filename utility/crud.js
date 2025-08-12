// get api



let getAllFactory=function(model) {
    return async function (req,res){
        try{
            let elementDetail=await model.find();
            if (elementDetail.length==0){
                throw new error ("No Element Found");
            }
            res.status(200).json({
                status:"success",
                message:elementDetail
            })

        }catch(err){
            res.status(404).json({
                status:"Failure",
                message:err.message
            })
        } 
    }
}

// create api

let createFactory =function (model){
    return async function (req,res){
        try{
            let elementDetail=req.body
            let element=await model.create(elementDetail)
            res.status(200).json({
                status:"success",
                message:"add the element"
            })

        }catch(err){
            res.status(404).json({
                status:"failure",
                message:err.message
            })
        }
    }
        
    }

// get by id api

let getByIdFactory = function (model) {
    return async function (req,res){
        try{
            let elementId=req.params.id
            let elementDetail=await model.findById(elementId)
            if (elementDetail=="no element found"){
                throw new error (`element with ${elementId} not found`)
            }else{
                res.status(200).json({
                    status:"success",
                    message:elementDetail
                })
            }

        }catch(err){
            res.status(404).json({
                status:"failure",
                message:err.message
            })
        }

    }
}

// delete by id api
let deleteByIdFactory = function (model) {
    return async function (req,res){
        try{
            let elementId=req.params.id
            let elementDetail=await model.findByIdAndDelete(elementId)
            if (elementDetail=="no element found"){
                throw new error (`element with ${elementId} not found`)
            }else{
                res.status(200).json({
                    status:"success",
                    message:`element with ${elementId} deleted`
                })
            }

        }catch(err){
            res.status(404).json({
                status:"failure",
                message:err.message
            })
        }
    }
}

// update by id api

let updateByIdFactory = function (model) {
    return async function (req,res){
        try{
            let elementId=req.params.id
            let elementDetail=req.body
            let element=await model.findByIdAndUpdate(elementId,elementDetail,{new:true})
            if (element=="no element found"){
                throw new error (`element with ${elementId} not found`)
            }else{
                res.status(200).json({
                    status:"success",
                    message:`element with ${elementId} updated`
                })
            }

        }catch(err){
            res.status(404).json({
                status:"failure",
                message:err.message
            })
        }
    }
}

module.exports={
    getAllFactory,  
    createFactory,
    getByIdFactory,
    deleteByIdFactory,
    updateByIdFactory
}