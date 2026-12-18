import Dashboard from "./pages/Dashboard";
import Analytics from "./pages/Analytics";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Reviews from "./pages/Reviews";
import Settings from "./pages/Settings";
import SubmitReview from "./pages/SubmitReview";
import { AuthProvider } from "./context/AuthContext";
import Register from "./pages/Register";
import Login from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";


function App() {
  return (
    <AuthProvider>
    <BrowserRouter>
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<SubmitReview />} />

        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />
        <Route path="/analytics" element={
          <ProtectedRoute>
            <Analytics />
          </ProtectedRoute>
        } />
        <Route path="/reviews" element={
          <ProtectedRoute>
            <Reviews />
          </ProtectedRoute>
        } />
        <Route path="/settings" element={
          <ProtectedRoute>
            <Settings />
          </ProtectedRoute>
        } />

      </Routes>
    </BrowserRouter>
    </AuthProvider>
  );
}

export default App;