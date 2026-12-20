import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
{
    name:{
        type:String,
        required:true,
    },

    email:{
        type:String,
        required:true,
        unique:true,
    },

    phone:{
        type:String,
        required:true,
    },

    citizenshipNumber:{
        type:String,
        required:true,
        unique:true,
    },

    vehicleNumber:{
        type:String,
        required:true,
        unique:true,
    },
    vehicleType:{
        type:String,
        enum:["Car","Bike","Jeep","Bus"],
      required:true,
    },
    
    licensePhoto:{
        type:String,
        default:"",
    },

    password:{
        type:String,
        required:true,
    },

    role:{
        type:String,
        enum:["User","Admin"],
        default:"User",
    }

},
{
    timestamps:true,
}
);

export default mongoose.model("User",userSchema);