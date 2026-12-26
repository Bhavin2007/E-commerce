import express from 'express'
import mongoose  from 'mongoose';
import cors from 'cors'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

import authentication from './middleware/authentication.js';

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
    password:{type:String,required:true},
    email:{type:String,unique:true,required:true},
    phoneNo:{type:String,required:true}
})
const cartSchema=new mongoose.Schema({
    userid:{type:String,required:true},
    cartitems:{type:[{itemid:{type:String,required:true},
                    quantity:{type:Number,required:true}
                    }]}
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
    const user=req.user
    const allItems=await Item.find();
    res.status(200).send(allItems);
})

server.post('/additem',authentication,async(req,res)=>{
    const body=req.body;
    try{
        await Item.create(body)
        res.status(200).send(body);
    }catch(err){
        res.status(500).send('sorry server error')
    }
})

server.get('/item/:id',async(req,res)=>{
    const id=req.params.id;
    try{
       const item=await Item.findOne({_id:id})
       res.status(200).send(item);
    }
    catch(err){
        res.status(500).send("item not found");
    }
})

server.post('/login' ,async (req,res)=>{
    const body=req.body;
    const user=await User.findOne({phoneNo:body.phoneNo});
    if(user){
        try{
            if(await bcrypt.compare(body.password,user.password)) {
                const encUser={id:user._id}
                const accessToken= jwt.sign(encUser,process.env.ACCESS_TOKEN_SECRET)
                res.status(200).send({accessToken:accessToken,
                                      user:user
                });//send the token to the browser 
            }
         }catch(err){res.status(500).send("server error sorrry")}
        // implement jwt tokens and refresh tokens here 
    }
    else{
        res.status(404).send('User does not exist please register ');
    }
    }
)
server.post('/register',async (req,res)=>{
    const body=req.body;
    // console.log(body)
    try{
        body.password=await bcrypt.hash(body.password,10)
        const newUser=await User.create(body)
        res.status(200).send("successfully created new user");
    }catch(err){
        res.send(500).send('Sorry server error');
    }
})

server.get('/auth',authentication,(req,res)=>{
    res.status(200).json({
        authenticated:true,
        user:req.user
    })
})

server.post('/addToCart',async (req,res)=>{
    const itemDetails=req.body;
    try{
        let userCart=await Cart.findOne({userid:itemDetails.userid});
        if(userCart){
            const item=userCart.cartitems.find((item)=>{
                return item.itemid.toString()===itemDetails.itemid
            })
            if(item){
                item.quantity+=1;
            }
            else{
                userCart.cartitems.push({
                    itemid: itemDetails.itemid,
                    quantity: 1
                })
                }
            await userCart.save();
            }
        else{
            userCart=await Cart.create({userid:itemDetails.userid,cartitems:[{
                                        itemid: itemDetails.itemid,
                                        quantity: 1}]
                                })
        }
        res.status(200).send(userCart.cartitems);
    }catch(err){
        res.status(500).send("Server Error")
    }
})

server.listen(PORT,()=>{
    console.log(`Server listening on Port:${PORT}`)
})