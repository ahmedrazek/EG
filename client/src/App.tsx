import router from "./router";
import { RouterProvider } from "react-router";
import { ToastProvider } from "./context/ToastContext.tsx";

function App() {
  return (
    <ToastProvider>
      <RouterProvider router={router} />
    </ToastProvider>
  );
}

export default App;
