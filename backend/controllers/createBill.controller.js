// controller for creating a bill

const Bill = require("../model/createBill");

const PriceCal = require("../model/priceCal");


// 1. Create Bill
// The system should allow:
// Creating a new bill
// Entering customer details:
// Name
// Mobile Number
// Address

// 2. Add Items to Bill
// Each bill should support adding multiple items with the following details:
// Product Name
// Metal Type (Gold / Silver)
// Weight (in grams)
// Quantity

// 3. Price Calculation
// Calculate item-wise amount based on input values
// Display:
// Item amount
// Total bill amount

exports.createBill  = async (req, res) => {
    try {
        const {customerName, mobileNumber, address, items} = req.body;

        // Create a new bill 
        const newBill = await Bill.create({
            customerName,
            mobileNumber,
            address,
            items
        })
        await newBill.save();

        // Calculate item-wise amount and total bill amount
        let totalBillAmount = 0;
        for(let item of items){
            const {productName, metalType, weight, quantity} = item;
            let itemAmount = 0;
            if(metalType === "Gold"){
                itemAmount = weight * quantity * 50; // Assuming gold price is 50 per gram
            } else if(metalType === "Silver"){
                itemAmount = weight * quantity * 30; // Assuming silver price is 30 per gram
            }
            totalBillAmount += itemAmount;

            // Save item amount to PriceCal collection
            const priceCal = await PriceCal.create({
                itemAmount,
                totalBillAmount
            })
            await priceCal.save();
        }

    }
    catch (error){
        res.status(500).json({message:"Internal server error"});
    }
}

exports.editBill = async (req, res) => {
    try {
            // edit the bill details

            const {customerName, mobileNumber, address, items} = req.body;
            const billId = req.params.id;

            const updatedBill = await Bill.findByIdAndUpdate(billId, {
                customerName,
                mobileNumber,
                address,
                items
            }, {new:true});

            // price calculation for the updated bill
            let totalBillAmount = 0;
            for(let item of items){
                const {productName, metalType, weight, quantity} = item;
                let itemAmount = 0;
                if(metalType === "Gold"){
                    itemAmount = weight * quantity * 50; // Assuming gold price is 50 per gram
                } else if(metalType === "Silver"){
                    itemAmount = weight * quantity * 30; // Assuming silver price is 30 per gram
                }
                totalBillAmount += itemAmount;
                // Save item amount to PriceCal collection
                const priceCal = await PriceCal.create({
                    itemAmount,     
                    totalBillAmount
                })
                await priceCal.save();



            }

            res.status(200).json({message:"Bill updated successfully", bill:updatedBill});

       




    } catch (error) {
        res.status(500).json({message:"Internal server error"});
    }

}


exports.viewBill = async (req, res) => {
    try {
        const billId  = req.params.id;
        const bill = await Bill.findById(billId).populate("items");
        if(!bill){
            return res.status(404).json({message:"Bill not found"});
        }
        res.status(200).json({bill});

    }
    catch (error){
        res.status(500).json({message:"Internal server error"});
    }
}


module.exports = {createBill, editBill, viewBill};