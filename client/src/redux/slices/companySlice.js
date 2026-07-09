import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import companyService from "../../services/companyService";

export const fetchMyCompany = createAsyncThunk(
  "company/fetchMine",
  async (_, { rejectWithValue }) => {
    try {
      const data = await companyService.getMyCompany();
      return data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Failed to fetch company");
    }
  }
);

export const createCompany = createAsyncThunk(
  "company/create",
  async (companyData, { rejectWithValue }) => {
    try {
      const data = await companyService.create(companyData);
      return data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Failed to create company");
    }
  }
);

export const updateCompany = createAsyncThunk(
  "company/update",
  async (companyData, { rejectWithValue }) => {
    try {
      const data = await companyService.update(companyData);
      return data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Failed to update company");
    }
  }
);

export const fetchAllCompanies = createAsyncThunk(
  "company/fetchAll",
  async (params, { rejectWithValue }) => {
    try {
      const data = await companyService.getAll(params);
      return data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Failed to fetch companies");
    }
  }
);

const companySlice = createSlice({
  name: "company",
  initialState: {
    myCompany: null,
    companies: [],
    pagination: null,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMyCompany.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchMyCompany.fulfilled, (state, action) => {
        state.loading = false;
        state.myCompany = action.payload.company;
      })
      .addCase(fetchMyCompany.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createCompany.pending, (state) => {
        state.loading = true;
      })
      .addCase(createCompany.fulfilled, (state, action) => {
        state.loading = false;
        state.myCompany = action.payload.company;
      })
      .addCase(createCompany.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(updateCompany.fulfilled, (state, action) => {
        state.myCompany = action.payload.company;
      })
      .addCase(fetchAllCompanies.fulfilled, (state, action) => {
        state.companies = action.payload.companies;
        state.pagination = action.payload.pagination;
      });
  },
});

export default companySlice.reducer;
