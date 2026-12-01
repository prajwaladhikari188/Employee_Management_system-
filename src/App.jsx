import React from "react";
import { AuthProvider } from "../context/AuthContext";
import { EmployeeProvider } from "../context/EmployeeContext";
import AppRoutes from "../routes/AppRoutes";

export default function App() {
  return (
    <AuthProvider>
      <EmployeeProvider>
        <AppRoutes />
      </EmployeeProvider>
    </AuthProvider>
  );
}
