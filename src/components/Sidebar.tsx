import { motion } from "framer-motion";
import { Home, Car, FileText, Settings, LogOut, Wrench, Users, ClipboardList } from "lucide-react";

export function Sidebar({ role, activeView, onViewChange, onLogout, userName }: any) {
  const menuItems = role === "cliente" 
    ? [
        { id: "dashboard", label: "Dashboard", icon: Home },
        { id: "vehiculos", label: "Mis Vehículos", icon: Car },
        { id: "ordenes", label: "Mis Órdenes", icon: FileText },
      ]
    : [
        { id: "dashboard", label: "Dashboard", icon: Home },
        { id: "clientes", label: "Clientes", icon: Users },
        { id: "pedidos", label: "Órdenes Activas", icon: ClipboardList },
      ];

  return (
    <div className="w-64 bg-black h-screen border-r-2 border-[#F39200] flex flex-col">
      <div className="p-6 border-b border-gray-800 flex items-center gap-3">
        <div className="w-10 h-10 bg-[#F39200] rounded-xl flex items-center justify-center"><Wrench className="text-white w-6 h-6"/></div>
        <span className="text-white font-bold">AutoTech Pro</span>
      </div>
      
      <div className="p-6 border-b border-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-[#F39200] to-[#FFA726] rounded-full flex items-center justify-center text-white font-bold text-lg">
            {userName?.charAt(0).toUpperCase()}
          </div>
          <div className="overflow-hidden">
            <p className="text-white font-semibold text-sm truncate">{userName}</p>
            <p className="text-xs text-gray-500 capitalize">{role}</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${activeView === item.id ? "bg-[#F39200]/10 text-[#F39200]" : "text-white hover:bg-gray-900"}`}
          >
            <item.icon className="w-5 h-5" />
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-800">
        <button onClick={onLogout} className="w-full flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-500/10 rounded-lg transition-all">
          <LogOut className="w-5 h-5" /> Cerrar Sesión
        </button>
      </div>
    </div>
  );
}