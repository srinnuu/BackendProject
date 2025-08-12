let express = require('express');   
let dotenv=require("dotenv")
let mongoose=require("mongoose")
dotenv.config();
let app = express();
const cookieParser = require("cookie-parser");

app.use(cookieParser());

let {PORT,PASSWORD,USERNAME} = process.env;


let UserRouter=require("./router/userRouter")
let ClientRouter=require("./router/clientRouter")
let CompanyRouter=require("./router/companyRouter") 
let ClientUserRouter=require("./router/clientUserRouter")

let dbUrl=`mongodb+srv://srinu:HjdXbHE6nftHuJuy@cluster0.bntc3ax.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`

mongoose.connect(dbUrl).then(function(){
    console.log("Connection Success");
}).catch(err => console.log(err));

 




const jwt=require("jsonwebtoken");
const promisify = require("util").promisify;

const promisifiedJWTSign = promisify(jwt.sign);
const promisifiedJWYVerify = promisify(jwt.verify);

const payload="1234";
const secretKey="i am secret";
// send the token 
app.get("/sign", async function (req,res) {  
    try{
        const authToken = await promisifiedJWTSign({data: payload,},secretKey,{expiresIn:"1hr", algorithm:"HS256" });
        res.cookie("jwt",authToken,{maxAge:10000000, httpOnly:true });
        res.status(200).json({
            message:"signed the jwt and sending it in cookie",
            authToken
        })
    }catch(err){
        res.status(400).json({
            message:err.message,
            status:"failure"
        })
    }
})
// verifying those tokens
app.get("/verify",async function(req,res){
   try{
    const token = req.cookies.jwt;
    const decodedToken = await promisifiedJWYVerify(token,secretKey);


    res.status(200).json({
        message:"token is decoded",
        decodedToken
    })
   }catch(err){
    res.status(400).json({
        message:err.message,
        status:"failure"
})
}
})





app.use(express.json()) 

app.use('/api/user',UserRouter)
app.use('/api/client',ClientRouter)
app.use('/api/company',CompanyRouter)
app.use('/api/clientuser',ClientUserRouter)



// app.get('/api/client', (req, res) => {
//     res.status(200).json({
//         message: 'Welcome to the Client API!'

//     });
   
// });

// app.get('/api/client/:id', (req, res) => {
//     res.status(200).json({
//         message: 'Welcome to the Client API!'

//     });
   
// });







// app.get('/api/clientUser', (req, res) => {
//     res.status(200).json({
//         message: 'Welcome to the ClientUser API!'

//     });
   
// });


// app.get('/api/clientUser/:id', (req, res) => {
//     res.status(200).json({
//         message: 'Welcome to the ClientUser API!'

//     });
   
// });






// app.get('/api/company', (req, res) => {
//     res.status(200).json({
//         message: 'Welcome to the Company API!'

//     });
   
// });


app.use((req, res) => {
    
    res.status(404).json({
        message: 'Route not found'      
    });
});



app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});