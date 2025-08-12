let mongoose=require('mongoose');

let clientSchemaRules={
    name:{
        type:String,
        required:true
    },

    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    },
    company:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Company',
        required:true
    },

    email:{
        type:String,
        required:true
    },
    phone:{
        type:String,
        required:true,
        validate: {
            validator: function(v) {
                return /\d{10}/.test(v);
            },
            message: props => `${props.value} is not a valid phone number!`
        }

    },
}


let clientSchema=new mongoose.Schema(clientSchemaRules);
let ClientModel=mongoose.model('Client',clientSchema);


module.exports=ClientModel;