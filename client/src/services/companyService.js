import api from "./api";

const companyService = {
  create: async (data) => {
    const response = await api.post("/company", data);
    return response.data;
  },

  getMyCompany: async () => {
    const response = await api.get("/company/me/profile");
    return response.data;
  },

  getCompany: async (id) => {
    const response = await api.get(`/company/${id}`);
    return response.data;
  },

  update: async (data) => {
    const response = await api.put("/company", data);
    return response.data;
  },

  uploadLogo: async (file) => {
    const formData = new FormData();
    formData.append("logo", file);
    const response = await api.post("/company/logo", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
  },

  getAll: async (params) => {
    const response = await api.get("/company", { params });
    return response.data;
  },
};

export default companyService;
