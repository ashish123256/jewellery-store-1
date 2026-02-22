//schema for store owner
const mongoose = require("mongoose");

const storeOwnerSchema = new mongoose.Schema({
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
        required:true
    }


},{
    timestamps:true
})

const StoreOwner = mongoose.model("StoreOwner",storeOwnerSchema);

module.exports = StoreOwner;
