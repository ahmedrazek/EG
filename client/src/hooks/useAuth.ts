import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../store";
import {
  loginAction,
  signUpAction,
  logoutAction,
  fetchProfileAction,
} from "../store/auth/auth.action";

export const useAuth = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { user, loading, message } = useSelector(
    (state: RootState) => state.auth
  );

  const login = (credentials: { email: string; password: string }) => {
    return dispatch(loginAction(credentials));
  };

  const signup = (credentials: {
    name: string;
    email: string;
    password: string;
  }) => {
    return dispatch(signUpAction(credentials));
  };

  const logout = () => {
    return dispatch(logoutAction());
  };

  const fetchProfile = () => {
    return dispatch(fetchProfileAction());
  };

  return {
    user,
    loading,
    message,
    login,
    signup,
    logout,
    fetchProfile,
    isAuthenticated: !!user,
  };
};
