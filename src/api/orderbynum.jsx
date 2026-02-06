import api from "./api";

export const getOrderByNum = async (DocEntry) => {
  try {
    const response = await api.get(`/Drafts(${DocEntry})`);
    //console.log("Draft récupéré :", response.data);
    return response.data;
  } catch (err) {
    console.error("Erreur lors de la récupération :", err.response?.data || err);
  }
};

export const draftnum = async () => {
  try {
    const response = await api.get("/Drafts");
    return response.data.value || [];
  } catch (err) {
    console.error("Erreur lors de la récupération :", err.response?.data || err);
  }
};

