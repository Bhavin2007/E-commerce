import express from 'express'
import mongoose  from 'mongoose';
import cors from 'cors'
const PORT=process.env.PORT;

//connecting backend to the database via the DB url
mongoose.connect(process.env.MongDB_URL).then(()=>{
    console.log('database successfully connected with the backend')
}).catch((err)=>{
    console.log(err)
})
//created the server 
const server=express();
//defining schema for items
const itemSchema=new mongoose.Schema({
    name:{type:String,required:true},
    category:{type:String,required:true},
    brand:{type:String,required:true},
    price:{type:Number,required:true,min:0},
    img:{type:String,required:true},
    description:{type:String,required:true},
    stock:{type:Number,required:true,min:0},
    rating:{type:Number,required:true,min:0,max:5},
    // inStock:{type:Boolean,required:true},
    // tags:{type:[String],required:true}
})
//defining schema for users
const userSchema=new mongoose.Schema({
    firstName:{type:String,required:true},
    lastName:{type:String,required:false},
    age:{type:Number,required:true,min:18},
    email:{type:String,unique:true,required:true},
    phoneNo:{type:String,required:true}
})
const cartSchema=new mongoose.Schema({
    userid:{type:String,required:true},
    cartitems:{type:[{String:Number}]}
})
//here Item/User will now be used to represent the collection and perform queries or updation deletions on
//'item' passed automatically is computed as plural and lowercase so do the naming of the collection in that way
const Item=mongoose.model('item',itemSchema);
const User=mongoose.model('user',userSchema); 
const Cart=mongoose.model('cart',cartSchema);

//middleware to enable cors
server.use(cors())

//middleware fucntions to parse POST data(json/form) into json
server.use(express.json());
server.use(express.urlencoded({extended:false}));

server.get('/items',async(req,res)=>{
    const allItems=await Item.find();
    res.status(200).send(allItems);
})

server.post('/additem',async(req,res)=>{
    const body=req.body;
    try{
        await Item.create(body)
        res.status(200).send(body);
    }catch(err){
        res.status(500).send('sorry server error')
    }
})

server.post('/login',async (req,res)=>{
    const body=req.body;
    // console.log(body)
    
    const newUser=await User.create({
        firstName:body.firstName,
        lastName:body.lastName,
        age:body.age,
        email:body.email,
        phoneNo:body.phoneNo
    })
    res.status(200).send(newUser);
})
server.listen(PORT,()=>{
    console.log(`Server listening on Port:${PORT}`)
})