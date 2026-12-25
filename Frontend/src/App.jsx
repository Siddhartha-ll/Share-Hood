import Home from "./pages/Home";
import Layout from "./components/layout/Layout";
import DashboardLayout from "./components/layout/DashboardLayout";
import { Routes, Route } from "react-router-dom";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import Register from "./pages/Register";
import { api } from "./api/Client";
import { useEffect } from "react";
import Dashboard from "./pages/Dashboard";
import ListingForm from "./pages/ListingForm";
import MyListings from "./pages/MyListings";
import Favorites from "./pages/Favorites";
import Requests from "./pages/Requests";
import Profile from "./pages/Profile";
import Admin from "./pages/Admin";
import Terms from "./pages/Terms";
import GuestRoute from "./routes/GuestRoute";
import ProtectedRoute from "./routes/ProtectedRoute";

export default function App() {
  useEffect(() => { api("/health").catch(console.error); }, []);
  return <Routes>
    <Route element={<Layout />}>
      <Route path="/" element={<Home />} />
      <Route path="/terms" element={<Terms />} />
      <Route element={<GuestRoute />}><Route path="/login" element={<Login />} /><Route path="/register" element={<Register />} /></Route>
    </Route>
    <Route element={<ProtectedRoute />}><Route element={<DashboardLayout />}>
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/favorites" element={<Favorites />} />
      <Route path="/listings/new" element={<ListingForm />} />
      <Route path="/listings/:id/edit" element={<ListingForm />} />
      <Route path="/my-listings" element={<MyListings />} />
      <Route path="/requests" element={<Requests />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/admin" element={<Admin />} />
    </Route></Route>
    <Route path="*" element={<NotFound />} />
  </Routes>;
}
