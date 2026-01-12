import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

// Importación de componentes principales
import { LandingPage } from "./components/LandingPage";
import { LoginForm } from "./components/LoginForm";
import { RegisterForm } from "./components/RegisterForm";
import { DashboardCliente } from "./components/DashboardCliente";
import { DashboardMecanico } from "./components/DashboardMecanico";
import { Sidebar } from "./components/Sidebar";

// Secciones adicionales para el menú
import { ClientesSection } from "./components/ClientesSection";
import { MecanicosSection } from "./components/MecanicosSection";
import { VehiculosSection } from "./components/VehiculosSection";
import { OrdenesTable } from "./components/OrdenesTable";

// Modales Globales
import { SolicitarServicioModal } from "./components/SolicitarServicioModal";
import { RegistrarVehiculoModal } from "./components/RegistrarVehiculoModal";
import { AtencionPedidoModal } from "./components/AtencionPedidoModal";
import { ReporteModal } from "./components/ReporteModal";

export default function App() {
  // --- ESTADOS DE AUTENTICACIÓN ---
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authView, setAuthView] = useState<"landing" | "login" | "register">("landing");
  const [usuario, setUsuario] = useState<any>(null);
  const [role, setRole] = useState<"cliente" | "mecanico" | null>(null);

  // --- ESTADOS DE NAVEGACIÓN Y RECARGA ---
  const [activeView, setActiveView] = useState("dashboard");
  const [refreshTrigger, setRefreshTrigger] = useState(0); // Para forzar actualización de datos

  // --- ESTADOS DE MODALES ---
  const [mostrarSolicitarServicio, setMostrarSolicitarServicio] = useState(false);
  const [mostrarRegistrarVehiculo, setMostrarRegistrarVehiculo] = useState(false);
  const [pedidoEnAtencion, setPedidoEnAtencion] = useState<any>(null);
  const [ordenSeleccionada, setOrdenSeleccionada] = useState<any>(null);

  // --- FUNCIONES DE MANEJO ---

  const handleAuthSuccess = (userData: any, userRole: "cliente" | "mecanico") => {
    setUsuario(userData);
    setRole(userRole);
    setIsAuthenticated(true);
    setActiveView("dashboard");
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUsuario(null);
    setRole(null);
    setAuthView("landing");
  };

  const triggerRefresh = () => setRefreshTrigger(prev => prev + 1);

  // --- RENDERIZADO DE AUTENTICACIÓN ---
  if (!isAuthenticated) {
    if (authView === "landing") {
      return (
        <LandingPage
          onShowLogin={() => setAuthView("login")}
          onShowRegister={() => setAuthView("register")}
        />
      );
    }

    return (
      <AnimatePresence mode="wait">
        {authView === "login" ? (
          <LoginForm
            key="login"
            onLogin={handleAuthSuccess}
            onSwitchToRegister={() => setAuthView("register")}
            onBack={() => setAuthView("landing")}
          />
        ) : (
          <RegisterForm
            key="register"
            onRegister={handleAuthSuccess}
            onSwitchToLogin={() => setAuthView("login")}
            onBack={() => setAuthView("landing")}
          />
        )}
      </AnimatePresence>
    );
  }

  // --- RENDERIZADO DE APLICACIÓN PRINCIPAL (DASHBOARD) ---
  return (
    <div className="flex min-h-screen bg-[#1A1A1A] text-white overflow-hidden">
      {/* Sidebar - Provee navegación real entre secciones */}
      <Sidebar 
        role={role} 
        activeView={activeView} 
        onViewChange={setActiveView} 
        onLogout={handleLogout} 
        userName={usuario?.nombre || "Usuario"} 
      />

      <main className="flex-1 overflow-y-auto p-8 relative">
        <AnimatePresence mode="wait">
          {/* Vista Principal: Dashboard Dinámico según Rol */}
          {activeView === "dashboard" && (
            role === "cliente" ? (
              <DashboardCliente 
                key="dash-cliente"
                user={usuario}
                refresh={refreshTrigger}
                onSolicitar={() => setMostrarSolicitarServicio(true)}
                onRegistrarV={() => setMostrarRegistrarVehiculo(true)}
                onVerOrden={setOrdenSeleccionada}
              />
            ) : (
              <DashboardMecanico 
                key="dash-mecanico"
                user={usuario}
                onAtender={setPedidoEnAtencion}
              />
            )
          )}

          {/* Vistas Secundarias (Navegación del Sidebar) */}
          {activeView === "clientes" && <ClientesSection key="sec-clientes" />}
          {activeView === "mecanicos" && <MecanicosSection key="sec-mecanicos" />}
          {activeView === "vehiculos" && <VehiculosSection key="sec-vehiculos" />}
          {activeView === "ordenes" && <OrdenesTable key="sec-ordenes" onViewReport={setOrdenSeleccionada} />}
          
          {/* Mensaje de sección en construcción para otras vistas */}
          {activeView === "configuracion" && (
            <div className="flex items-center justify-center h-full text-gray-500 italic">
              Configuración del sistema próximamente...
            </div>
          )}
        </AnimatePresence>
      </main>

      {/* --- CAPA DE MODALES (Z-INDEX 100) --- */}
      
      <AnimatePresence>
        {/* Modal de Solicitud de Servicio (Cliente) */}
        {mostrarSolicitarServicio && (
          <SolicitarServicioModal
            user={usuario}
            onClose={() => setMostrarSolicitarServicio(false)}
            onEnviar={triggerRefresh}
          />
        )}

        {/* Modal para Registrar Vehículo con ID real */}
        {mostrarRegistrarVehiculo && (
          <RegistrarVehiculoModal
            clienteId={usuario?.idcliente}
            onClose={() => setMostrarRegistrarVehiculo(false)}
            onRegistrar={triggerRefresh}
          />
        )}

        {/* Modal de Atención de Pedido (Mecánico) */}
        {pedidoEnAtencion && (
          <AtencionPedidoModal
            pedido={pedidoEnAtencion}
            onClose={() => setPedidoEnAtencion(null)}
            onFinalizar={triggerRefresh}
          />
        )}

        {/* Reporte Técnico y Envío de Email */}
        {ordenSeleccionada && (
          <ReporteModal
            orden={ordenSeleccionada}
            onClose={() => setOrdenSeleccionada(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}