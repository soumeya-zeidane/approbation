import api from "./api";

export const getOrders = async () => {
  const response = await api.get("https://192.168.0.32:50000/b1s/v2/ApprovalRequests"); 
  // return response.data.value; 
  return response.data.value.map((order) => ({
    code:order.Code,
    approuveid: order.ApprovalTemplatesID,
    date: order.CreationDate,
    temps: order.CreationTime,
    statut:order.Status,
  }));
   
  
};
export const updatestatus = async (orderId, approvalData) => {
  return api.patch(`/ApprovalRequests(${orderId})`, approvalData);
};

export const cherchecode = async (code) => {
  if (!code) throw new Error("ID manquant");
  return api.get(`/ApprovalRequests(${code})`);
};




