import api from "./api";

export const Orderss = async () => {
  const response = await api.get("https://192.168.0.32:50000/b1s/v2/Orders"); 
  // return response.data.value; 
  return response.data.value.map((order) => ({
    code:order.DocEntry,
    Nom: order.CardName,
    Total:order.DocTotal,
  }));
  
};



