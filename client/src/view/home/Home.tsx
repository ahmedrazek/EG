import { Box, Typography, Card, CardContent, IconButton } from "@mui/material";
import { LogoutOutlined } from "@mui/icons-material";
import { useAuth } from "../../hooks/useAuth";
import { useNavigate } from "react-router";
import Button from "../../components/Button";
import { useToast } from "../../hooks/useToast";

const Home = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { showToast } = useToast();

  const handleLogout = async () => {
    const result = await logout();
    if (result.meta.requestStatus === "fulfilled") {
      showToast("Logged out successfully", "success");
      navigate("/login");
    } else {
      showToast("Failed to logout", "error");
    }
  };

  if (!user) {
    return null;
  }

  return (
    <Box className="min-h-screen bg-primary flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl shadow-lg">
        <CardContent className="p-8">
          <Box className="flex justify-between items-start mb-6">
            <Box>
              <Typography className="!text-4xl !font-bold !text-neutral400 mb-2">
                Welcome back!
              </Typography>
              <Typography className="!text-2xl !text-secondary !font-semibold">
                {user.name}
              </Typography>
            </Box>
            <IconButton
              onClick={handleLogout}
              className="!bg-red-50 hover:!bg-red-100"
              title="Sign out"
            >
              <LogoutOutlined className="!text-red-600" />
            </IconButton>
          </Box>

          <Box className="mt-8 p-6 bg-gray-50 rounded-lg">
            <Typography className="!text-lg !text-gray-700 mb-4">
              <strong>Email:</strong> {user.email}
            </Typography>
            <Typography className="!text-lg !text-gray-700">
              <strong>User ID:</strong> {user._id}
            </Typography>
          </Box>

          <Box className="mt-8">
            <Button
              onClick={handleLogout}
              className="!w-full !bg-red-600 hover:!bg-red-700"
            >
              Sign Out
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Home;
