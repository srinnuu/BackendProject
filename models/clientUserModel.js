
let mongoose=require('mongoose');


let clientUserSchemaRules={

    client:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Client',
        required:true
    },
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    },
    createdAt:{
        type:Date,
        default:Date.now
    },
    updatedAt:{
        type:Date,
        default:Date.now
    },
    deletedAt:{
        type:Date,
        default:null
    },
    active:{
        type:Boolean,   
        validate: function(){
            return this.deletedAt === null;
        }
    }

}

let clientUserSchema=new mongoose.Schema(clientUserSchemaRules);
let ClientUserModel=mongoose.model('ClientUser',clientUserSchema);  

module.exports=ClientUserModel;