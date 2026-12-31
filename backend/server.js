import express from 'express'
import mongoose  from 'mongoose';
import cors from 'cors'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import cookieParser from 'cookie-parser';

import authentication from './middleware/authentication.js';

const PORT=process.env.PORT;
const isProduction = process.env.NODE_ENV === "production";

//connecting backend to the database via the DB url


async function startServer() {
    try {
        await mongoose.connect(process.env.MongDB_URL);
        console.log('database successfully connected with the backend');
        server.listen(PORT, () => {
            console.log(`Server listening on port ${PORT}`);
        });
    }catch(err){
        console.log("MongoDB connection failed:", err.message);
    }
}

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
    archive:{type:Boolean,default:false,required:true},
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
    phoneNo:{type:String,required:true},
    role:{type:String,default:"user",required:true}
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
export const User=mongoose.model('user',userSchema); 
const Cart=mongoose.model('cart',cartSchema);

server.use(cookieParser())
//middleware to enable cors
server.use(cors({
    origin: ['http://localhost:5173','https://e-commerce-two-ivory-24.vercel.app'],
    credentials: true
}))

//middleware fucntions to parse POST data(json/form) into json
server.use(express.json());
server.use(express.urlencoded({extended:false}));

server.get('/items',async(req,res)=>{
    // const user=req.user
    const allItems=await Item.find({archive:false});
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
       if(!item){
        res.status(404).send("item not found")
       }
       res.status(200).send(item);
    }
    catch(err){
        res.status(500).send("server error");
    }
})

server.post('/login' ,async (req,res)=>{
    const body=req.body;
    const user=await User.findOne({phoneNo:body.phoneNo});
    if(user){
        try{
            if(await bcrypt.compare(body.password,user.password)) {
                const encUser={userid:user._id.toString()}
                //create jwt token and send it to the user who logged in via http only cookie for safety
                const accessToken= jwt.sign(encUser,process.env.ACCESS_TOKEN_SECRET)
                
                res.cookie("accessToken",accessToken,{
                    //cookie fields and their uses
                    httpOnly:true,//Blocks client-side JavaScript (document.cookie) from reading or modifying the cookie. Helps mitigate XSS token theft.
                    secure:isProduction,//when true cookie is only sent over https when false allowed over http(common for localHost), in production use secure true
                    sameSite: isProduction ? "none" : "lax", //ontrols whether the cookie is sent on cross-site requests 
                    maxAge:7*24*60*60*1000,//controls the lifetime of the cookie
                    path:"/" //URL path scope for which the browser attaches the cookie. "/" means every route on the domain receives it.
                })
                res.status(200).send({user:user}); 

            }
         }catch(err){res.status(500).send("server error sorrry")}
 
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

server.post('/logout',(req,res)=>{
    res.clearCookie("accessToken",{
        httpOnly:true,
        secure:isProduction,
        sameSite:isProduction ? "none" : "lax",
        path:"/"
    });
    res.status(200).send("user logged out successfully")
})

server.get('/getcart/:id',async (req,res)=>{
    const userid=req.params.id
    try{
        let userCart=await Cart.findOne({userid:userid});
        if(!userCart){
            res.status(200).send("user does not have a cart")
        }
        res.status(200).send({cartitems:userCart.cartitems})
    }catch(error){
        res.status(500).send("request could not be fulfilled")
    }
})
server.post('/auth',authentication,(req,res)=>{
    // console.log(req.user)
    res.status(200).json({
        authenticated:true,
        user:{ ...req.user}
    })
})

server.post('/remove',async(req,res)=>{
    const itemDetails=req.body;
    try{
        let userCart=await Cart.findOne({userid:itemDetails.userid});
        
        const item=userCart.cartitems.find((item)=>{
            return item.itemid.toString()===itemDetails.itemid
        })
        item.quantity-=1;
        if(item.quantity===0){
            const index=userCart.cartitems.findIndex((item)=>{
                    return item.itemid.toString()===itemDetails.itemid
            })
            userCart.cartitems.splice(index,1);
        }
        await userCart.save();
        res.status(200).send(userCart.cartitems);
    }catch(err){
        res.status(500).send("Server Error")
    }
})

server.post('/addToCart',async (req,res)=>{
    const itemDetails=req.body; //this contains the user id and the item id 
    const itemAllDetails=await Item.findOne({_id:itemDetails.itemid})
    // console.log(itemAllDetails)
    // console.log(itemDetails)
    try{
        let userCart=await Cart.findOne({userid:itemDetails.userid});
        // console.log(userCart)
        if(userCart){
            const item=userCart.cartitems.find((item)=>{
                return item.itemid.toString()===itemDetails.itemid
            })
            if(item){
                if(item.quantity+1>itemAllDetails.stock){
                    res.status(400).send("No more items in stock")
                }
                else{
                    item.quantity+=1;
                }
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

server.get('/searchItem',async(req,res)=>{
    const query=req.query.query;
    
    try{
        const products = await Item.find({
            name: {
                $regex: query,
                $options: 'i'
            },
            archive: false
        });
        res.status(200).json(products)
    }catch(error){
        res.status(500).send("server error")
    }
    
})

server.get('/adminItems',async (req,res)=>{
    try{
        const items=await Item.find();
        if(!items){
            res.status(404).send("no items exist")
        }
        res.status(200).json(items)
    }catch{
        res.status(500).send("Server error")
    }
})
server.patch('/adminUpdate/:id',async (req,res)=>{
    const id=req.params.id;
    console.log(id);
    const changedData=req.body
    try{
        const updatedData=await Item.findByIdAndUpdate(id,changedData,{new:true,runValidators:true}) 
        //new:true return the newly updated data and runValidator help to prevent the entry of values that are not allowed in the fields
        res.status(200).json(updatedData)
    }catch(err){
        res.status(500).send("Server error")
    }
})

server.patch('/adminArchive/:id',async(req,res)=>{
    const id=req.params.id;
    try{
        const updateItem=await Item.findByIdAndUpdate(id,{archive:true},{new:true,runValidators:true})
        res.status(200).json(updateItem)
    }catch(err){
        res.status(500).send("error in the server")
    }
})
server.patch('/adminUnarchive/:id',async(req,res)=>{
    const id=req.params.id;
    try{
        const updateItem=await Item.findByIdAndUpdate(id,{archive:false},{new:true,runValidators:true})
        res.status(200).json(updateItem)
    }catch(err){
        res.status(500).send("error in the server")
    }
})
server.delete('/adminDelete/:id',async(req,res)=>{
    const id=req.params.id
    try{
        await Item.findByIdAndDelete(id)
        res.status(200).send("item deleted succesfully")
    }catch(err){
        res.status(500).send("Server error")
    }
})

server.post('/payment',async (req,res)=>{
    const cartData=req.body;
    
})
startServer();