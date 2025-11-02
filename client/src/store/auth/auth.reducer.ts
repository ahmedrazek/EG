import { createSlice } from "@reduxjs/toolkit";
import type { User } from "../../types/auth.types";
import {
  loginAction,
  logoutAction,
  signUpAction,
  fetchProfileAction,
} from "./auth.action";

interface AuthState {
  user: User | null;
  loading: boolean;
  message: string | null;
  successMessage: string | null;
}

const initialState: AuthState = {
  user: null,
  loading: false,
  message: null,
  successMessage: null,
};

export const authReducer = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearMessage: (state) => {
      state.message = null;
      state.successMessage = null;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchProfileAction.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(fetchProfileAction.fulfilled, (state, action) => {
      state.loading = false;
      state.user = action.payload.user;
      state.message = null;
    });
    builder.addCase(fetchProfileAction.rejected, (state) => {
      state.loading = false;
      state.user = null;
    });

    builder.addCase(signUpAction.pending, (state) => {
      state.loading = true;
      state.message = null;
      state.successMessage = null;
    });
    builder.addCase(signUpAction.fulfilled, (state, action) => {
      state.loading = false;
      state.successMessage = action.payload.message;
      state.message = null;
    });
    builder.addCase(signUpAction.rejected, (state, action) => {
      state.loading = false;
      state.message = action.payload?.message || "Failed to sign up";
    });

    builder.addCase(loginAction.pending, (state) => {
      state.loading = true;
      state.message = null;
      state.successMessage = null;
    });
    builder.addCase(loginAction.fulfilled, (state, action) => {
      state.loading = false;
      state.successMessage = action.payload.message;
      state.message = null;
    });
    builder.addCase(loginAction.rejected, (state, action) => {
      state.loading = false;
      state.message = action.payload?.message || "Failed to login";
    });

    builder.addCase(logoutAction.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(logoutAction.fulfilled, (state) => {
      state.loading = false;
      state.user = null;
      state.successMessage = null;
      state.message = null;
    });
    builder.addCase(logoutAction.rejected, (state, action) => {
      state.loading = false;
      state.message = action.payload?.message || "Failed to logout";
    });
  },
});

export const { clearMessage } = authReducer.actions;
