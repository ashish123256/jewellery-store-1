// // 
// 3. Price Calculation
// Calculate item-wise amount based on input values
// Display:
// Item amount
// Total bill amount

const mongoose = require("mongoose");

const priceCalSchema = new mongoose.Schema({
     
    itemAmount:{
        type:Number,
        required:true
    },
    totalBillAmount:{
        type:Number,
        required:true
    }



},{
    timestamps:true
})


const PriceCal = mongoose.model("PriceCal",priceCalSchema);

module.exports = PriceCal;
