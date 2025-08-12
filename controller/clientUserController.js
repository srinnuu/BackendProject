let ClientUserModel =require('../models/clientUserModel');

let {getAllFactory,  
    createFactory,
    getByIdFactory,
    deleteByIdFactory,
    updateByIdFactory}=require('../utility/crud')

let createClientUserHandler=createFactory(ClientUserModel)
let getAllClientUserHandler=getAllFactory(ClientUserModel)
let getByIdClientUserHadler=getByIdFactory(ClientUserModel)
let deleteByIdClientUserHandler=deleteByIdFactory(ClientUserModel)
let updateByIdClientUserHandler=updateByIdFactory(ClientUserModel)

module.exports={
    createClientUserHandler,
    getAllClientUserHandler,
    getByIdClientUserHadler,
    deleteByIdClientUserHandler,
    updateByIdClientUserHandler
}