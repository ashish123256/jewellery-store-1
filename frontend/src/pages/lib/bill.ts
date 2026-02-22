import api from "@/pages/api/api"


export const createBill = async (billData: any) => {
    try{
        const response = await api.post("/bills/create-bill", billData);
        return response.data;
    }
    catch(error){
        console.error("Error creating bill", error);
    }
}

export const editBill = async(billId:string, billData:any) => {
    try{
        const response = await api.put(`/bills/edit-bill/${billId}`, billData);
        return response.data;
    }   
    catch(error){
        console.error("Error editing bill", error);
    }
}


export const viewBill  = async (billId:string) => {
    try{
        const response = await api.get(`/bills/view-bill/${billId}`);
        return response.data;
    }   
    catch(error){
        console.error("Error viewing bill", error);

    }
}