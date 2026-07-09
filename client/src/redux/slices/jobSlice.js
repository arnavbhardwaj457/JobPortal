import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import jobService from "../../services/jobService";

export const fetchJobs = createAsyncThunk(
  "jobs/fetchJobs",
  async (params, { rejectWithValue }) => {
    try {
      const data = await jobService.getJobs(params);
      return data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Failed to fetch jobs");
    }
  }
);

export const fetchJobById = createAsyncThunk(
  "jobs/fetchJobById",
  async (id, { rejectWithValue }) => {
    try {
      const data = await jobService.getJobById(id);
      return data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Failed to fetch job");
    }
  }
);

export const fetchFeaturedJobs = createAsyncThunk(
  "jobs/fetchFeaturedJobs",
  async (_, { rejectWithValue }) => {
    try {
      const data = await jobService.getFeaturedJobs();
      return data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Failed to fetch featured jobs");
    }
  }
);

export const fetchMyJobs = createAsyncThunk(
  "jobs/fetchMyJobs",
  async (params, { rejectWithValue }) => {
    try {
      const data = await jobService.getMyJobs(params);
      return data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Failed to fetch your jobs");
    }
  }
);

export const createJob = createAsyncThunk(
  "jobs/createJob",
  async (jobData, { rejectWithValue }) => {
    try {
      const data = await jobService.createJob(jobData);
      return data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Failed to create job");
    }
  }
);

export const deleteJob = createAsyncThunk(
  "jobs/deleteJob",
  async (id, { rejectWithValue }) => {
    try {
      await jobService.deleteJob(id);
      return id;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Failed to delete job");
    }
  }
);

const jobSlice = createSlice({
  name: "jobs",
  initialState: {
    jobs: [],
    featuredJobs: [],
    myJobs: [],
    selectedJob: null,
    pagination: null,
    loading: false,
    error: null,
    filters: {
      search: "",
      location: "",
      employmentType: "",
      experience: "",
      salaryMin: "",
      salaryMax: "",
      sort: "newest",
    },
  },
  reducers: {
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearFilters: (state) => {
      state.filters = {
        search: "",
        location: "",
        employmentType: "",
        experience: "",
        salaryMin: "",
        salaryMax: "",
        sort: "newest",
      };
    },
    clearSelectedJob: (state) => {
      state.selectedJob = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchJobs.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchJobs.fulfilled, (state, action) => {
        state.loading = false;
        state.jobs = action.payload.jobs;
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchJobs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchJobById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchJobById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedJob = action.payload.job;
      })
      .addCase(fetchJobById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchFeaturedJobs.fulfilled, (state, action) => {
        state.featuredJobs = action.payload.jobs;
      })
      .addCase(fetchMyJobs.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchMyJobs.fulfilled, (state, action) => {
        state.loading = false;
        state.myJobs = action.payload.jobs;
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchMyJobs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createJob.fulfilled, (state, action) => {
        state.myJobs.unshift(action.payload.job);
      })
      .addCase(deleteJob.fulfilled, (state, action) => {
        state.myJobs = state.myJobs.filter((job) => job._id !== action.payload);
      });
  },
});

export const { setFilters, clearFilters, clearSelectedJob } = jobSlice.actions;
export default jobSlice.reducer;
