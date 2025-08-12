let UserModel =require('../models/userModel');

let {getAllFactory,  
    createFactory,
    getByIdFactory,
    deleteByIdFactory,
    updateByIdFactory}=require('../utility/crud')

let createUserHandler=createFactory(UserModel)
let getAllUserHandler=getAllFactory(UserModel)
let getByIdUserHadler=getByIdFactory(UserModel)
let deleteByIdUserHandler=deleteByIdFactory(UserModel)
let updateByIdUserHandler=updateByIdFactory(UserModel)

module.exports={
    createUserHandler,
    getAllUserHandler,
    getByIdUserHadler,
    deleteByIdUserHandler,
    updateByIdUserHandler
}