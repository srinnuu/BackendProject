let ClientModel =require('../models/clientModel');

let {getAllFactory,  
    createFactory,
    getByIdFactory,
    deleteByIdFactory,
    updateByIdFactory}=require('../utility/crud')

let createClientHandler=createFactory(ClientModel)
let getAllClientHandler=getAllFactory(ClientModel)
let getByIdClientHadler=getByIdFactory(ClientModel)
let deleteByIdClientHandler=deleteByIdFactory(ClientModel)
let updateByIdClientHandler=updateByIdFactory(ClientModel)

module.exports={
    createClientHandler,
    getAllClientHandler,
    getByIdClientHadler,
    deleteByIdClientHandler,
    updateByIdClientHandler
}