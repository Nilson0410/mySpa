import React from "react";
import { Routes, Route } from "react-router-dom";
import NavBar from './components/navBar';
import HomePage from './pages/homePage';
import DashboardPage from './pages/dashboardPage';
import LoginPage from './pages/loginPage';
import NotFoundPage from './pages/notFoundPage';
import PerfilPage from './pages/perfilPage';
import VentasPage from './pages/ventasPage';
import RutaProtegida from './components/rutaProtegida';

function App() {
  return (
    <>
    <NavBar />

    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route element={<RutaProtegida />}>
        
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/perfil" element={<PerfilPage />} />
      <Route path="/ventas" element={<VentasPage />} />
    
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
    </>
  );
}

export default App;