import api from "./api"; 

export const updatestatus = async (orderId, approvalData) => {
  return api.patch(`/https://192.168.0.32:50000/b1s/v2/ApprovalRequests/(${orderId})`, approvalData, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
};
