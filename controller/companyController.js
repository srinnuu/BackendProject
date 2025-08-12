let CompanyModel =require('../models/companyModel');

let {getAllFactory,  
    createFactory,
    getByIdFactory,
    deleteByIdFactory,
    updateByIdFactory}=require('../utility/crud')

let createCompanyHandler=createFactory(CompanyModel)
let getAllCompanyHandler=getAllFactory(CompanyModel)
let getByIdCompanyHadler=getByIdFactory(CompanyModel)
let deleteByIdCompanyHandler=deleteByIdFactory(CompanyModel)
let updateByIdCompanyHandler=updateByIdFactory(CompanyModel)

module.exports={
    createCompanyHandler,
    getAllCompanyHandler,
    getByIdCompanyHadler,
    deleteByIdCompanyHandler,
    updateByIdCompanyHandler
}