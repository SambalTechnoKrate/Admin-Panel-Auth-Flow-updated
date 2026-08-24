import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./components/Login/Login";
import ForgotPassword from "./components/ForgetPassword/ForgetPassword";
import OTP from "./components/OTP/OTP";
import ResetPassword from "./components/ResetPassword/ResetPassword";
import PasswordResetSuccess from "./components/PasswordResetSuccess/PasswordResetSuccess";

import DashboardLayout from "./layouts/DashboardLayout";
import Dashboard from "./pages/Dashboard/Dashboard";
import PropertyListing from "./pages/Properties/PropertyListing";
import PropertyDetails from "./pages/Properties/PropertyDetails";
import PropertyForm from "./pages/Properties/PropertyForm";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Default URL */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Login */}
        <Route path="/login" element={<Login />} />

        {/* Forgot Password */}
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* Enter OTP */}
        <Route path="/otp" element={<OTP />} />

        {/* Reset Password */}
        <Route path="/reset-password" element={<ResetPassword />} />

        {/* Password Reset Success */}
        <Route path="/password-reset-success" element={<PasswordResetSuccess />} />

        {/* Admin panel (Dashboard + Property Management) */}
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/properties" element={<PropertyListing />} />
          <Route path="/properties/add" element={<PropertyForm />} />
          <Route path="/properties/:id/edit" element={<PropertyForm />} />
          <Route path="/properties/:id" element={<PropertyDetails />} />
        </Route>

        {/* Unknown URL */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
