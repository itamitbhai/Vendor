import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";

import Sidebar from "./components/Layout/Sidebar";
import TopBar from "./components/Layout/TopBar";

import Dashboard from "./pages/Dashboard";

import Listings from "./pages/Listings/Listings";
import CreateListing from "./pages/Listings/CreateListing";
import EditListing from "./pages/Listings/EditListing";

import Orders from "./pages/Orders/Orders";
import OrderDetails from "./pages/Orders/OrderDetails";

import Payments from "./pages/Payments";
import Analytics from "./pages/Analytics";
import Profile from "./pages/Profile";
import Support from "./pages/Support";

import "./styles/globals.css";

const queryClient = new QueryClient();

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <div className="flex h-screen bg-gray-50">
          {/* Sidebar */}
          <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />

          {/* Main area */}
          <div className="flex-1 flex flex-col overflow-hidden">
            <TopBar setSidebarOpen={setSidebarOpen} />

          <main className="flex-1 overflow-auto p-4 md:p-6">
  <div className="h-full rounded-3xl border border-white/10 bg-slate-900/70 shadow-[0_18px_45px_rgba(15,23,42,0.9)] backdrop-blur-xl p-4 md:p-6">
    <Routes>
      {/* routes yahi rehne do */}
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/listings" element={<Listings />} />
      <Route path="/listings/create" element={<CreateListing />} />
      <Route path="/listings/edit/:id" element={<EditListing />} />
      <Route path="/orders" element={<Orders />} />
      <Route path="/orders/:id" element={<OrderDetails />} />
      <Route path="/payments" element={<Payments />} />
      <Route path="/analytics" element={<Analytics />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/support" element={<Support />} />
    </Routes>
  </div>
</main>

          </div>
        </div>

        <Toaster position="top-right" />
      </Router>
    </QueryClientProvider>
  );
}

export default App;
