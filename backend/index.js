const express = require("express");
const cors = require("cors");
require('dotenv').config();
const {connectDb} = require("./config/db.js");
const authRoutes = require("./routes/auth.routes.js");
const billRoutes = require("./routes/bill.routes.js");

if(connectDb()) {
    console.log("Database connection established");
}


const app = express();

const PORT = process.env.PORT || 8000;

app.use(cors(
    {
        origin:"http://localhost:3000",
        credentials:true
    }
));

app.use(express.json());

// routes
app.use("/api/auth", authRoutes);
app.use("/api/bill", billRoutes);

app.listen(PORT,() => {
    console.log(`Server is running on port ${PORT}` );

})



