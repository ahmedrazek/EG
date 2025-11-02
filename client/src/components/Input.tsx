import {
  Box,
  InputAdornment,
  OutlinedInput,
  type OutlinedInputProps,
  Typography,
} from "@mui/material";

interface InputFieldProps extends OutlinedInputProps {
  label?: string;
  className?: string;
  placeholder?: string;
  labelClassName?: string;
  inputClassName?: string;
  borderColor?: string;
  type?: string;
  rows?: number;
  error?: boolean;
  errorMessage?: string;
  value?: string | number;
  onChange?: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
}

const InputField: React.FC<InputFieldProps> = ({
  label,
  className = "",
  placeholder = "",
  labelClassName = "",
  inputClassName = "",
  borderColor = "#DDDDD8",
  type = "text",
  rows = 4,
  error = false,
  errorMessage = "",
  value = "",
  onChange = () => {},
  ...props
}) => {
  return (
    <Box className={`w-full ${className}`}>
      {label && (
        <Typography
          className={`text-neutral700 !text-sm !font-medium !mb-2 ${labelClassName}`}
        >
          {label}
        </Typography>
      )}
      <OutlinedInput
        type={type !== "textarea" ? type : undefined}
        fullWidth
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`!rounded-xl !bg-white ${
          type === "textarea" ? "!p-3" : "!h-[40px] !p-0"
        } ${inputClassName}`}
        multiline={type === "textarea"}
        minRows={type === "textarea" ? rows : undefined}
        sx={{
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: error ? "#D92D20" : borderColor,
          },
          "& .MuiInputBase-input": {
            width: "100% !important",
            ...(type !== "textarea" && {
              height: "40px !important",
              padding: "0 0 0 12px !important",
            }),
          },
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: error ? "#D92D20" : borderColor,
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: error ? "#D92D20" : borderColor,
          },
          "& input[type=number]": {
            "&::-webkit-outer-spin-button, &::-webkit-inner-spin-button": {
              WebkitAppearance: "none",
            },
          },
          "& .MuiAutocomplete-input": {
            height: "40px !important",
            padding: "10px 12px !important",
            boxSizing: "border-box",
            width: "100% !important",
          },
        }}
        {...props}
        endAdornment={
          error ? (
            <InputAdornment position="end" className="!ml-0">
              <Typography className="text-[#D92D20] me-3">
                {errorMessage}
              </Typography>
            </InputAdornment>
          ) : null
        }
      />
    </Box>
  );
};

export default InputField;
