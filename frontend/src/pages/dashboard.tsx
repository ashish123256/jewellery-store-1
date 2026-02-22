import React from 'react'
import {createBill, editBill, viewBill} from "../pages/lib/bill"





const dashboard = () => {

    // use the api 

    const handleCreateBill = async (e: React.FormEvent<HTMLFormElement>) => {   
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const customerName = formData.get("customerName") as string;
        const mobileNumber = formData.get("mobileNumber") as string;
        const address = formData.get("address") as string;
        const items = []; // for now we can keep it empty, later we can create a separate component to add multiple items
        const billData = {
            customerName,
            mobileNumber,
            address,
            items
        };
        const response = await createBill(billData);
        console.log(response);
    }

    const handleEditBill = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const billId = formData.get("billId") as string;
        const customerName = formData.get("customerName") as string;
        const mobileNumber = formData.get("mobileNumber") as string;
        const address = formData.get("address") as string;
        const items = []; // for now we can keep it empty, later we can create a separate component to add multiple items
        const billData = {
            customerName,
            mobileNumber,
            address,
            items
        };
        const response = await editBill(billId, billData);
        console.log(response);
    }

    const handleViewBill = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const billId = formData.get("billId") as string;
        const response = await viewBill(billId);
        console.log(response);
    }




  return (
    <div>
      <h1 className="text-4xl font-bold">Dashboard</h1>
        
    {/* create the bill using customer name , and  customerName, mobileNumber, address, items  */}
    <div className="mt-4">  
        <h2 className="text-2xl font-bold">Create Bill</h2>
        <form onSubmit={handleCreateBill} className="flex flex-col gap-4 mt-4">
            <input type="text" name="customerName" placeholder="Customer Name" className="border p-2 rounded" required />
            <input type="text" name="mobileNumber" placeholder="Mobile Number" className="border p-2 rounded" required />
            <input type="text" name="address" placeholder="Address" className="border p-2 rounded" required />
            {/* for items, we can create a separate component to add multiple items */}
            <button type="submit" className="bg-blue-500 text-white p-2 rounded">Create Bill</button>
        </form>

    </div>


   {/*  edit the bill      
 */}
          
  
  <div className="mt-4">

        <h2 className="text-2xl font-bold">Edit Bill</h2>
        <form onSubmit={handleEditBill} className="flex flex-col gap-4 mt-4">
            <input type="text" name="customerName" placeholder="Customer Name" className="border p-2 rounded" required />
            <input type="text" name="mobileNumber" placeholder="Mobile Number" className="border p-2 rounded" required />
            <input type="text" name="address" placeholder="Address" className="border p-2 rounded" required />
            {/* for items, we can create a separate component to add multiple items */}
            <button type="submit" className="bg-blue-500 text-white p-2 rounded">Edit Bill</button>
        </form>


    </div>


    {/* view the bill */}
    <div className="mt-4">
        <h2 className="text-2xl font-bold">View Bill</h2>   
        <form onSubmit={handleViewBill} className="flex flex-col gap-4 mt-4">
            <input type="text" name="billId" placeholder="Bill ID" className="border p-2 rounded" required />
            <button type="submit" className="bg-blue-500 text-white p-2 rounded">View Bill</button>
        </form>

        

    </div>
    </div>
  )
}

export default dashboard
