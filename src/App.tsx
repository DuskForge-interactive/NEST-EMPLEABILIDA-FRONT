import { AuthProvider } from "./auth/AuthContext";
import { ToastProvider } from "./components/ui/Toast";
import { AppRoutes } from "./routes/AppRoutes";

const App = () => (
  <ToastProvider>
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  </ToastProvider>
);

export default App;
