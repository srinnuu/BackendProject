
let mongoose=require('mongoose');

let userSchemaRules={
     name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true,
        minlength:8
    },
    confirmPassword:{
        type:String,
        required:true,
        minlength:8,
        validate: function(){
            return this.password == this.confirmPassword
        }
    },
    createaAt:{
        type:Date,
        default:Date.now()
    },
}

let userSchema=new mongoose.Schema(userSchemaRules);
let UserModel=mongoose.model('User',userSchema);    

module.exports=UserModel;