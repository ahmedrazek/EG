import { Box, Typography } from "@mui/material";
import { Controller } from "react-hook-form";
import InputField from "../../components/Input";
import PasswordInput from "../../components/PasswordInput";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useNavigate } from "react-router";
import Button from "../../components/Button";
import { loginSchema } from "../../schema/auth";
import { useAuth } from "../../hooks/useAuth";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../../store";
import { useToast } from "../../hooks/useToast";

const Login = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { loading, message, login, isAuthenticated, fetchProfile, user } =
    useAuth();
  const { successMessage } = useSelector((state: RootState) => state.auth);

  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<{ email: string; password: string }>({
    resolver: yupResolver(loginSchema()),
    mode: "onChange",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: { email: string; password: string }) => {
    const result = await login(data);
    if (result.meta.requestStatus === "fulfilled") {
      await fetchProfile();
      navigate("/home");
    }
  };

  useEffect(() => {
    if (isAuthenticated && !loading) {
      navigate("/home");
    }
  }, [user, isAuthenticated, loading, navigate]);

  useEffect(() => {
    if (message) {
      showToast(message, "error");
    }
  }, [message, showToast]);

  useEffect(() => {
    if (successMessage) {
      showToast(successMessage, "success");
    }
  }, [successMessage, showToast]);

  return (
    <Box className=" overflow-x-hidden">
      <Box className="bg-white h-screen overflow-hidden flex items-center justify-center">
        <Box className="w-full sm:w-[400px] px-4 sm:px-0">
          <Typography className="!font-museo text-neutral400 !text-[32px] lg:!text-[40px] !tracking-[-0.01px] !font-semibold capitalize !leading-[45px] lg:!leading-[63.6px]">
            Welcome back!
          </Typography>

          <form onSubmit={handleSubmit(onSubmit)}>
            <Controller
              name="email"
              control={control}
              render={({ field }) => (
                <InputField
                  label="Email"
                  placeholder="olivia@untitledui.com"
                  error={!!errors.email}
                  errorMessage={errors.email?.message}
                  className="py-2"
                  {...field}
                />
              )}
            />
            <Controller
              name="password"
              control={control}
              render={({ field }) => (
                <PasswordInput
                  label="Password"
                  error={!!errors.password}
                  errorMessage={errors.password?.message}
                  className="py-2"
                  {...field}
                />
              )}
            />
            <Button
              type="submit"
              className="!w-full"
              disabled={loading || !isValid}
            >
              {loading ? "Logging in..." : "Login"}
            </Button>
          </form>

          <Typography className="pt-6 flex items-center justify-center gap-1 text-neutral400 !text-sm leading-[17px]">
            Don't have an account?
            <Typography
              className="!font-medium !text-sm !text-secondary cursor-pointer leading-[17px]"
              onClick={() => navigate("/signup")}
            >
              Sign up
            </Typography>
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default Login;
