import { createAsyncThunk } from "@reduxjs/toolkit";
import Api from "../../utils/axios";
import type { User } from "../../types/auth.types";

export const fetchProfileAction = createAsyncThunk<
  { user: User },
  void,
  { rejectValue: { message: string } }
>("auth/fetchProfile", async (_, { rejectWithValue }) => {
  try {
    const response = await Api.get("/auth/profile");
    return { user: response.data.user };
  } catch (error: unknown) {
    const axiosError = error as {
      response?: { data?: { message?: string } };
    };
    const message =
      axiosError?.response?.data?.message || "Failed to fetch profile";
    return rejectWithValue({ message });
  }
});

export const signUpAction = createAsyncThunk<
  { message: string },
  { name: string; email: string; password: string },
  { rejectValue: { message: string } }
>("auth/signup", async ({ name, email, password }, { rejectWithValue }) => {
  try {
    const response = await Api.post("/auth/signup", {
      name,
      email,
      password,
    });
    return { message: response.data.message };
  } catch (error: unknown) {
    const axiosError = error as {
      response?: { data?: { message?: string } };
    };
    const message =
      axiosError?.response?.data?.message || "Failed to create account";
    return rejectWithValue({ message });
  }
});

export const loginAction = createAsyncThunk<
  { message: string },
  { email: string; password: string },
  { rejectValue: { message: string } }
>("auth/login", async ({ email, password }, { rejectWithValue }) => {
  try {
    const response = await Api.post("/auth/login", {
      email,
      password,
    });
    return { message: response.data.message };
  } catch (error: unknown) {
    const axiosError = error as {
      response?: { data?: { message?: string } };
    };
    const message = axiosError?.response?.data?.message || "Failed to sign in";
    return rejectWithValue({ message });
  }
});

export const logoutAction = createAsyncThunk<
  { message: string },
  void,
  { rejectValue: { message: string } }
>("auth/logout", async (_, { rejectWithValue, fulfillWithValue }) => {
  try {
    const response = await Api.post("/auth/logout");
    return fulfillWithValue(response.data.message);
  } catch (error: unknown) {
    const axiosError = error as {
      response?: { data?: { message?: string } };
    };
    const message = axiosError?.response?.data?.message || "Failed to logout";
    return rejectWithValue({ message });
  }
});
