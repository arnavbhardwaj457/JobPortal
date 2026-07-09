import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import applicationService from "../../services/applicationService";

export const applyToJob = createAsyncThunk(
  "applications/apply",
  async (data, { rejectWithValue }) => {
    try {
      const response = await applicationService.apply(data);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Failed to apply");
    }
  }
);

export const fetchMyApplications = createAsyncThunk(
  "applications/fetchMine",
  async (params, { rejectWithValue }) => {
    try {
      const data = await applicationService.getMyApplications(params);
      return data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Failed to fetch applications");
    }
  }
);

export const fetchJobApplications = createAsyncThunk(
  "applications/fetchForJob",
  async ({ jobId, params }, { rejectWithValue }) => {
    try {
      const data = await applicationService.getJobApplications(jobId, params);
      return data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Failed to fetch applicants");
    }
  }
);

export const updateApplicationStatus = createAsyncThunk(
  "applications/updateStatus",
  async ({ id, status }, { rejectWithValue }) => {
    try {
      const data = await applicationService.updateStatus(id, status);
      return data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Failed to update status");
    }
  }
);

export const fetchApplicationStats = createAsyncThunk(
  "applications/fetchStats",
  async (_, { rejectWithValue }) => {
    try {
      const data = await applicationService.getStats();
      return data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Failed to fetch stats");
    }
  }
);

const applicationSlice = createSlice({
  name: "applications",
  initialState: {
    myApplications: [],
    jobApplications: [],
    stats: null,
    pagination: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearApplications: (state) => {
      state.jobApplications = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(applyToJob.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(applyToJob.fulfilled, (state, action) => {
        state.loading = false;
        state.myApplications.unshift(action.payload.application);
      })
      .addCase(applyToJob.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchMyApplications.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchMyApplications.fulfilled, (state, action) => {
        state.loading = false;
        state.myApplications = action.payload.applications;
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchMyApplications.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchJobApplications.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchJobApplications.fulfilled, (state, action) => {
        state.loading = false;
        state.jobApplications = action.payload.applications;
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchJobApplications.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(updateApplicationStatus.fulfilled, (state, action) => {
        const updated = action.payload.application;
        const index = state.jobApplications.findIndex(
          (app) => app._id === updated._id
        );
        if (index !== -1) {
          state.jobApplications[index] = updated;
        }
      })
      .addCase(fetchApplicationStats.fulfilled, (state, action) => {
        state.stats = action.payload;
      });
  },
});

export const { clearApplications } = applicationSlice.actions;
export default applicationSlice.reducer;
