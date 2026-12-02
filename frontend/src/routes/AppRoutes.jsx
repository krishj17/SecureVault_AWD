import { Routes, Route } from "react-router";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import Vault from "../pages/Vault";
import RecipientVault from "../pages/RecipientVault";
import ProtectedRoute from "./ProtectedRoute";
import Home from "../pages/Home";

function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Home/>} />
            <Route path="/register" element={<Register/>} />
            <Route path="/login" element={<Login/>} />
            <Route path="/vault/access/:id" element={<RecipientVault/>} />

            {/* Protected routes. */}
            <Route element={<ProtectedRoute />}>
                <Route path="/dashboard" element={<Dashboard/>} />
                <Route path="/vault/:id" element={<Vault/>} />
            </Route>
        </Routes>
    );
}

export default AppRoutes;