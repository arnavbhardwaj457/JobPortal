import api from "./api";

const jobService = {
  getJobs: async (params) => {
    const response = await api.get("/jobs", { params });
    return response.data;
  },

  getJobById: async (id) => {
    const response = await api.get(`/jobs/${id}`);
    return response.data;
  },

  getFeaturedJobs: async () => {
    const response = await api.get("/jobs/featured");
    return response.data;
  },

  getStats: async () => {
    const response = await api.get("/jobs/stats");
    return response.data;
  },

  createJob: async (jobData) => {
    const response = await api.post("/jobs", jobData);
    return response.data;
  },

  updateJob: async (id, jobData) => {
    const response = await api.put(`/jobs/${id}`, jobData);
    return response.data;
  },

  deleteJob: async (id) => {
    const response = await api.delete(`/jobs/${id}`);
    return response.data;
  },

  getMyJobs: async (params) => {
    const response = await api.get("/jobs/me/posted", { params });
    return response.data;
  },

  getJobStats: async () => {
    const response = await api.get("/jobs/me/stats");
    return response.data;
  },
};

export default jobService;
