// src/layouts/MainLayout.tsx
import { Link, Outlet } from "react-router-dom";
//import { useAuth } from "../context/AuthContext";
export const PublicLayout = () => {
    {/*     const { user, logout } = useAuth();     */ }
    return (
        <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
            {/* Navbar de "Empresa Aburrida" */}
            <nav className="bg-white shadow p-4 flex justify-between items-center">
                <span className="text-xl font-bold text-blue-600">📦 Global
                    Logistics</span>
                <div className="space-x-4">
                    <Link to="/" className="hover:text-blue-600">Inicio</Link>
                    <Link to="/login" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                        Portal Empleados
                    </Link>
                </div>
            </nav>
            {/* Aquí va el contenido de las páginas públicas */}
            <main className="max-w-4xl mx-auto p-8">

                <Outlet />
                
            </main>
            <footer className="bg-gray-200 text-center p-4 text-sm mt-auto">
                © {new Date().getFullYear()} Global Logistics Inc. All rights reserved.
            </footer>
        </div>
        
    );
};