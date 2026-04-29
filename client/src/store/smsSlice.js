import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import Axios from "../api/Axios";

export const fetchMessages = createAsyncThunk(
  "sms/fetchMessages",
  async ({ page = 1, limit = 10 }, { rejectWithValue }) => {
    try {
      const response = await Axios.get("/messages", {
        params: { page, limit },
      });
      return {
        data: response.data.data,
        total: response.data.total,
      };
    } catch (error) {
      return rejectWithValue(
        error?.response?.data?.message || "Failed to fetch messages",
      );
    }
  },
);

export const sendSms = createAsyncThunk(
  "sms/sendSms",
  async (payload, { dispatch, rejectWithValue }) => {
    try {
      const response = await Axios.post("/send-sms", payload);
      await dispatch(fetchMessages({ page: 1, limit: 10 }));
      return response.data;
    } catch (error) {
        await dispatch(fetchMessages({ page: 1, limit: 10 }));
      return rejectWithValue(
        error?.response?.data?.message || "Failed to send SMS",
      );
    }
  },
);

const smsSlice = createSlice({
  name: "sms",
  initialState: {
    messages: [],
    total: 0,
    page: 1,
    limit: 10,
    fetchStatus: "idle",
    fetchError: null,
    sendStatus: "idle",
    sendError: null,
  },
  reducers: {
    resetError(state) {
      state.fetchError = null;
      state.sendError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMessages.pending, (state) => {
        state.fetchStatus = "loading";
        state.fetchError = null;
      })
      .addCase(fetchMessages.fulfilled, (state, action) => {
        state.fetchStatus = "succeeded";
        state.messages = action.payload.data;
        state.total = action.payload?.total;
        state.page = action.meta.arg.page;
        state.limit = action.meta.arg.limit;
      })
      .addCase(fetchMessages.rejected, (state, action) => {
        state.fetchStatus = "failed";
        state.fetchError = action.payload;
      })
      .addCase(sendSms.pending, (state) => {
        state.sendStatus = "loading";
        state.sendError = null;
      })
      .addCase(sendSms.fulfilled, (state) => {
        state.sendStatus = "succeeded";
      })
      .addCase(sendSms.rejected, (state, action) => {
        state.sendStatus = "failed";
        state.sendError = action.payload;
      });
  },
});

export const { resetError } = smsSlice.actions;
export default smsSlice.reducer;
