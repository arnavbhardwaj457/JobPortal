import api from "./api";

const userService = {
  getProfile: async () => {
    const response = await api.get("/users/profile");
    return response.data;
  },

  updateProfile: async (data) => {
    const response = await api.put("/users/profile", data);
    return response.data;
  },

  uploadResume: async (file) => {
    const formData = new FormData();
    formData.append("resume", file);
    const response = await api.post("/users/resume", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
  },

  uploadAvatar: async (file) => {
    const formData = new FormData();
    formData.append("avatar", file);
    const response = await api.post("/users/avatar", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
  },

  getBookmarks: async () => {
    const response = await api.get("/users/bookmarks");
    return response.data;
  },

  toggleBookmark: async (jobId) => {
    const response = await api.put(`/users/bookmarks/${jobId}`);
    return response.data;
  },

  addRecentlyViewed: async (jobId) => {
    const response = await api.put(`/users/recently-viewed/${jobId}`);
    return response.data;
  },
};

export default userService;
