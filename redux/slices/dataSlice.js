import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import siteUrl from '../../helpers/siteUrl';
import errorDetails from '../../helpers/errorDetails';

// Async thunks for data fetching
export const fetchMaps = createAsyncThunk('data/fetchMaps', async () => {
  const response = await axios.get(`${siteUrl}/maps`);
  return response.data.data;
});

export const fetchAgentTypes = createAsyncThunk('data/fetchAgentTypes', async () => {
  const response = await axios.get(`${siteUrl}/agenttypes`);
  return response.data.data;
});

export const fetchAgents = createAsyncThunk('data/fetchAgents', async () => {
  const response = await axios.get(`${siteUrl}/agents`);
  return response.data.data;
});

// Slice
const dataSlice = createSlice({
  name: 'data',
  initialState: {
    allMaps: [],
    agentTypes: [],
    allAgents: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMaps.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchMaps.fulfilled, (state, action) => {
        state.loading = false;
        state.allMaps = action.payload;
      })
      .addCase(fetchMaps.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
        errorDetails(action.error);
      })
      .addCase(fetchAgentTypes.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchAgentTypes.fulfilled, (state, action) => {
        state.loading = false;
        state.agentTypes = action.payload;
      })
      .addCase(fetchAgentTypes.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
        errorDetails(action.error);
      })
      .addCase(fetchAgents.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchAgents.fulfilled, (state, action) => {
        state.loading = false;
        state.allAgents = action.payload;
      })
      .addCase(fetchAgents.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
        errorDetails(action.error);
      });
  },
});

// Export actions if needed (not in this case since we use thunks)
export default dataSlice.reducer;
