import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FileText, Clock, CheckCircle, Users } from "lucide-react";
import { apiService } from "../services/api";

export function DashboardStats() {
  const [stats, setStats] = useState({ totales: 0, pendientes: 0, terminadas: 0, clientes: 0 });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const ordenes = await apiService.listarOrdenes();
        const clientes = await apiService.listarClientes();
        setStats({
          totales: ordenes.length,
          pendientes: ordenes.filter((o: any) => o.estado === 'Pendiente').length,
          terminadas: ordenes.filter((o: any) => o.estado === 'Terminado').length,
          clientes: clientes.length
        });
      } catch (e) { console.error(e); }
    };
    fetchData();
  }, []);

  const cards = [
    { label: "Órdenes Totales", val: stats.totales, icon: FileText, color: "bg-[#F39200]" },
    { label: "En Espera", val: stats.pendientes, icon: Clock, color: "bg-blue-500" },
    { label: "Finalizadas", val: stats.terminadas, icon: CheckCircle, color: "bg-green-500" },
    { label: "Clientes", val: stats.clientes, icon: Users, color: "bg-purple-500" }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {cards.map((c, i) => (
        <motion.div key={i} whileHover={{ y: -5 }} className="bg-white p-6 rounded-2xl shadow-lg border-l-8 border-gray-100 flex items-center justify-between">
          <div><p className="text-gray-500 text-sm">{c.label}</p><p className="text-3xl font-bold">{c.val}</p></div>
          <div className={`w-14 h-14 ${c.color} rounded-full flex items-center justify-center text-white`}><c.icon/></div>
        </motion.div>
      ))}
    </div>
  );
}