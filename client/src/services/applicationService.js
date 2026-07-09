import api from "./api";

const applicationService = {
  apply: async (data) => {
    const response = await api.post("/applications", data);
    return response.data;
  },

  getMyApplications: async (params) => {
    const response = await api.get("/applications/me", { params });
    return response.data;
  },

  getJobApplications: async (jobId, params) => {
    const response = await api.get(`/applications/job/${jobId}`, { params });
    return response.data;
  },

  updateStatus: async (id, status) => {
    const response = await api.put(`/applications/${id}/status`, { status });
    return response.data;
  },

  getStats: async () => {
    const response = await api.get("/applications/stats");
    return response.data;
  },
};

export default applicationService;
