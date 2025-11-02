import { Box, Typography } from "@mui/material";
import { Controller } from "react-hook-form";
import InputField from "../../components/Input";
import Button from "../../components/Button";
import { signupSchema } from "../../schema/auth";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { yupResolver } from "@hookform/resolvers/yup";
import PasswordInput from "../../components/PasswordInput";
import { useAuth } from "../../hooks/useAuth";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../../store";
import { useToast } from "../../hooks/useToast";

const Signup = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { loading, message, signup, isAuthenticated, fetchProfile } = useAuth();
  const { successMessage } = useSelector((state: RootState) => state.auth);

  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<{
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
  }>({
    resolver: yupResolver(signupSchema()),
    mode: "onChange",
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (data: {
    name: string;
    email: string;
    password: string;
  }) => {
    const result = await signup(data);
    if (result.meta.requestStatus === "fulfilled") {
      await fetchProfile();
      navigate("/home");
    }
  };

  useEffect(() => {
    if (isAuthenticated && !loading) {
      navigate("/home");
    }
  }, [isAuthenticated, loading, navigate]);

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
      <Box className="bg-primary h-screen overflow-hidden flex items-center justify-center">
        <Box className="w-full sm:w-[400px] px-4 sm:px-0">
          <Typography className="!font-museo text-neutral400 !text-[32px] lg:!text-[40px] !tracking-[-0.01px] !font-semibold capitalize !leading-[45px] lg:!leading-[63.6px]">
            Let's get started!
          </Typography>

          <form onSubmit={handleSubmit(onSubmit)}>
            <Controller
              name="name"
              control={control}
              render={({ field }) => (
                <InputField
                  label="Name"
                  placeholder="John Doe"
                  error={!!errors.name}
                  errorMessage={errors.name?.message}
                  className="py-2"
                  {...field}
                />
              )}
            />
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
            <Controller
              name="confirmPassword"
              control={control}
              render={({ field }) => (
                <PasswordInput
                  label="Confirm Password"
                  error={!!errors.confirmPassword}
                  errorMessage={errors.confirmPassword?.message}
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
              {loading ? "Signing up..." : "Sign up"}
            </Button>
          </form>

          <Typography className="pt-6 flex items-center justify-center gap-1 text-neutral400 !text-sm leading-[17px]">
            Already have an account?
            <Typography
              className="!font-medium !text-sm !text-secondary cursor-pointer leading-[17px]"
              onClick={() => navigate("/login")}
            >
              Log in
            </Typography>
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default Signup;
