import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
export const register = async (req,res)=>{

try{

const{

name,
email,
phone,
citizenshipNumber,
vehicleNumber,
vehicleType,
password

}=req.body;

const existingUser=await User.findOne({email});

if(existingUser){

return res.status(400).json({

message:"Email already exists"

});

}

const hashedPassword=await bcrypt.hash(password,10);

const user=await User.create({

name,

email,

phone,

citizenshipNumber,

vehicleNumber,

vehicleType,

licensePhoto:req.file
?req.file.filename
:"",

password:hashedPassword

});

res.status(201).json({

message:"Registration Successful",

user

});

}

catch(error){

res.status(500).json({

message:error.message

});

}

};

export const login=async(req,res)=>{

try{

const {email,password}=req.body;

const user=await User.findOne({email});

if(!user){

return res.status(404).json({
message:"User not found"
});

}

const isMatch=await bcrypt.compare(password,user.password);

if(!isMatch){

return res.status(400).json({

message:"Invalid password"

});

}

const token=jwt.sign(

{id:user._id,
  role:user.role,
},

process.env.JWT_SECRET,

{
  expiresIn:"7d",

}

);

res.json({
  token,
  role:user.role,
  name:user.name,
  user: {
    _id: user._id,
    name: user.name,
    email: user.email,
  },
});
}

catch(error){

res.status(500).json(error);

}

}


export const getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user._id)
            .select("name email phone vehicleNumber vehicleType");

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        return res.status(200).json(user);

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};


/* What happens?(Registration)
User sends
Name
Email
Password
↓
Backend checks
Email already exists?
If yes
Stop
↓
Else
Encrypt password
↓
Save
↓
Return success 

[LOGIN]        
Explain JWT

Without JWT
Every request asks
Who are you?
With JWT
User logs in once.
Backend gives
TOKEN
User stores token.
Every future request sends
Authorization
Bearer TOKEN
Backend verifies it.
If valid access granted*/