let mongoose=require('mongoose');

let companySchemaRules={
    name:{
        type:String,
        required:true
    },
    relatedCompany:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Company',
        default:null
    },
    user:{
        type:mongoose.Schema.Types.ObjectId,    
        ref:'User',
        required:true   
    },
}

let companySchema=new mongoose.Schema(companySchemaRules);
let CompanyModel=mongoose.model('Company',companySchema);       

module.exports=CompanyModel;