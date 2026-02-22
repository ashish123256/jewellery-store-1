// 1. Create Bill
// The system should allow:
// Creating a new bill
// Entering customer details:
// Name
// Mobile Number
// Address

// schema for bill

const mongoose = require("mongoose");


const biilSchema = new mongoose.Schema({
    customerName:{
        type:String,
        required:true
    },
    mobileNumber:{
        type:String,
        required:true   },
    
    address:{
        type:String,
        required:true
    },
    items:[
        {
            type:mongoose.Schema.Types.ObjectId,    
            ref:"BillItem",
            required:true
        }
    ], 

    

},{
    timestamps:true
})


const Bill = mongoose.model("Bill",biilSchema);

module.exports = Bill;


