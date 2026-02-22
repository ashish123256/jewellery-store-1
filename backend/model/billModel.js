// 2. Add Items to Bill
// Each bill should support adding multiple items with the following details:
// Product Name
// Metal Type (Gold / Silver)
// Weight (in grams)
// Quantity

/// i have to create the biil model and then i can add in the 

const mongoose = require("mongoose");

const billItemSchema = new mongoose.Schema({
    productName:{
        type:String,
        required:true
    },
    metalType:{
        type:String,
        required:true   },
    weight:{
        type:Number,
        required:true
    },
    quantity:{
        type:Number,
        required:true
    }

},{
    timestamps:true   
})

const BillItem = mongoose.model("BillItem",billItemSchema);

module.exports = BillItem;

