// store and owner authentication controller

const StoreOwner  = require('../model/StoreOwner.js');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');


// register store owner

const registerStoreOner = async (req,res) => {
    try {
         const {name, email, password} = req.body;
            // check if the store owner already exists
          
            const existingStoreOwner = await StoreOwner.findOne({email});
            if(existingStoreOwner){
                return res.status(400).json({message:"Store owner already exists"});
            }

            // hash the password    
            const hashedPassword = await bcrypt.hash(password, 10);

            // create a new store owner

            const newStoreOwner = await StoreOwner.create({
                name,
                email,
                password:hashedPassword
            })

            await newStoreOwner.save();
   
            res.status(201).json({
                message:"Store owner registered successfully"
            })
        
    } catch (error) {
        res.status(500).json({message:"Internal server error"});
    }
}

// login store owner
const LoginStoreOwner = async (req, res) => {
    try {
        const {email, password} = req.body;
        // check if the store owner exists
       
        const storeOwner = await StoreOwner.findOne({email});
        if(!storeOwner){
            return res.status(400).json({message:"Invalid email or password"});
        }

        // compare the password
        const isPasswordValid = await bcrypt.compare(password, storeOwner.password)
;        if(!isPasswordValid){
            return res.status(400).json({message:"Invalid email or password"});
        }

        // generate a JWT Token and set to cookie
         
        const token = jwt.sign({id:storeOwner._id}, process.env.JWT_SECRET, {expiresIn:"1d"});

        const options = {
            expires: new Date(Date.now() + 24 * 60 * 60 * 1000), // 1 day
            httpOnly: true
        }
        res.cookie("token", token, options);


        res.status(200).json({
            message:"Store owner logged in successfully",
            token
        })
        
    } catch (error) {
        res.status(500).json({message:"Internal server error"});
    }
}

 // logout store owner

  const LogoutStoreOwner = async (req, res) => {
    try {
        res.clearCookie("token");
        res.status(200).json({
            message:"Store owner logged out successfully"
        })
        

    } catch (error) {
        res.status(500).json({message:"Internal server error"});
    }
  }


module.exports = {registerStoreOner, LoginStoreOwner, LogoutStoreOwner};
