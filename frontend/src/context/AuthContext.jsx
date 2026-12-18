
import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [customer, setCustomer] = useState(() => {
    const savedCustomer = localStorage.getItem("customer");
    return savedCustomer ? JSON.parse(savedCustomer) : null;
  });

  const [token, setToken] = useState(() => {
    return localStorage.getItem("customerToken") || null;
  });

  const login = (customerData, tokenValue) => {
    localStorage.setItem("customer", JSON.stringify(customerData));
    localStorage.setItem("customerToken", tokenValue);

    setCustomer(customerData);
    setToken(tokenValue);
  };

  const updateCustomer = async (updatedData) => {
  const response = await fetch("http://localhost:5000/auth/profile", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(updatedData)
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Profile update failed");
  }

  setCustomer(data.customer);
  localStorage.setItem("customer", JSON.stringify(data.customer));

  return data.customer;
};

  const logout = () => {
    localStorage.removeItem("customer");
    localStorage.removeItem("customerToken");

    setCustomer(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider
      value={{
        customer,
        token,
        isLoggedIn: Boolean(token),
        login,
        logout,
        updateCustomer
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
