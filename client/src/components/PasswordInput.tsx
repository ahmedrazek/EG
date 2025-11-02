import { useState } from "react";

import { Visibility, VisibilityOff } from "@mui/icons-material";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import {
  Box,
  IconButton,
  InputAdornment,
  OutlinedInput,
  type OutlinedInputProps,
  Typography,
} from "@mui/material";

interface PasswordInputProps extends OutlinedInputProps {
  label: string;
  labelClassName?: string;
  className?: string;
  placeholder?: string;
  error?: boolean;
  errorMessage?: string;
}

const PasswordInput: React.FC<PasswordInputProps> = ({
  label,
  labelClassName = "",
  className,
  error = false,
  errorMessage = "",
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <Box className={`w-full ${className}`}>
      <Typography
        className={`text-[#343434] !text-sm !font-medium  !mb-2 ${labelClassName}`}
      >
        {label}
      </Typography>
      <OutlinedInput
        type={showPassword ? "text" : "password"}
        fullWidth
        placeholder={"********"}
        className="!rounded-xl !bg-white !h-[40px] !p-0"
        sx={{
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: error ? "#D92D20" : "#DDDDD8 !important",
            // height:'100%'
          },
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: error ? "#D92D20" : "#DDDDD8 !important",
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: error ? "#D92D20" : "#DDDDD8 !important",
          },
          "& .MuiInputBase-input": {
            height: "40px !important",
            padding: "0 0 0 12px !important",
            lineHeight: "40px !important",
            "&::placeholder": {
              position: "relative",
              top: "4px",
            },
          },
          "& .MuiAutocomplete-input": {
            height: "40px !important",
            padding: "10px 12px !important",
            boxSizing: "border-box",
            width: "100% !important",
          },
        }}
        endAdornment={
          <InputAdornment position="end">
            {error ? (
              <ErrorOutlineIcon className="text-[#D92D20] !w-4 !h-4 me-3" />
            ) : (
              <IconButton
                onClick={() => setShowPassword(!showPassword)}
                edge="end"
                className="!mr-1"
              >
                {showPassword ? (
                  <Visibility className="!w-5 !h-5" />
                ) : (
                  <VisibilityOff className="!w-5 !h-5" />
                )}
              </IconButton>
            )}
          </InputAdornment>
        }
        {...props}
      />
      {error && errorMessage && (
        <Typography className="!text-sm leading-[20px] text-[#D92D20] !mt-2">
          {errorMessage}
        </Typography>
      )}
    </Box>
  );
};

export default PasswordInput;
