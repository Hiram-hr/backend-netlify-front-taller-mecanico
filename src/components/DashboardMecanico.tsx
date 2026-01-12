import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { FileText, AlertCircle, Eye, Loader2, TrendingUp, Clock } from "lucide-react";
import { apiService } from "../services/api";

export function DashboardMecanico({ user, onAtender }: any) {
  const [pedidos, setPedidos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiService.listarOrdenes()
      .then(res => {
        const pendientes = res.filter((o: any) => o.estado === 'Pendiente');
        setPedidos(pendientes);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error al cargar pedidos:", err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-4xl font-black text-white mb-1 tracking-tighter">Panel Técnico</h1>
        <p className="text-gray-400">Especialista: <span className="text-white font-bold">{user?.nombre || "Técnico"}</span></p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#2A2A2A] p-6 rounded-3xl border-l-8 border-[#F39200] shadow-2xl">
          <p className="text-gray-400 text-xs font-black uppercase mb-2">Pedidos en Espera</p>
          <div className="flex justify-between items-center">
            <span className="text-5xl font-black text-white">{pedidos.length}</span>
            <AlertCircle className="text-[#F39200] w-10 h-10 opacity-30"/>
          </div>
        </div>

        <div className="bg-[#2A2A2A] p-6 rounded-3xl border-l-8 border-blue-500 shadow-2xl">
          <p className="text-gray-400 text-xs font-black uppercase mb-2">Eficiencia</p>
          <div className="flex justify-between items-center">
            <span className="text-5xl font-black text-white">98%</span>
            <TrendingUp className="text-blue-500 w-10 h-10 opacity-30"/>
          </div>
        </div>

        <div className="bg-[#2A2A2A] p-6 rounded-3xl border-l-8 border-green-500 shadow-2xl">
          <p className="text-gray-400 text-xs font-black uppercase mb-2">Completados</p>
          <div className="flex justify-between items-center">
            <span className="text-5xl font-black text-white">12</span>
            <Clock className="text-green-500 w-10 h-10 opacity-30"/>
          </div>
        </div>
      </div>

      <section className="bg-[#2A2A2A] p-10 rounded-[2.5rem] border border-gray-800 shadow-2xl">
        <h2 className="text-3xl font-black text-white mb-10 flex items-center gap-4">
          <FileText className="text-[#F39200] w-10 h-10"/> Órdenes Pendientes
        </h2>

        {loading ? (
          <Loader2 className="animate-spin text-[#F39200] mx-auto w-12 h-12"/>
        ) : (
          <div className="space-y-6">
            {pedidos.length === 0 ? (
              <p className="text-gray-500 text-center py-10 italic">No hay trabajos pendientes.</p>
            ) : (
              pedidos.map((p, i) => (
                <div key={i} className="p-8 bg-[#0D0D0D] rounded-[2rem] border-2 border-gray-800 flex flex-col md:flex-row justify-between items-start md:items-center hover:border-[#F39200] transition-all gap-6 shadow-xl">
                  <div>
                    <p className="text-[#F39200] font-mono font-black text-sm">ORD-{p.idOrden || p.id}</p>
                    <h3 className="text-white font-black text-2xl">
                      {p.vehiculo?.marca || "Auto"} - {p.vehiculo?.placa || "S/P"}
                    </h3>
                    <p className="text-gray-400 text-sm mt-2">Falla: {p.notas}</p>
                  </div>
                  <button 
                    onClick={() => onAtender(p)} 
                    className="w-full md:w-auto bg-[#F39200] text-white px-10 py-5 rounded-2xl font-black text-lg shadow-xl hover:brightness-110 transition-all"
                  >
                    ATENDER
                  </button>
                </div>
              ))
            )}
          </div>
        )}
      </section>
    </div>
  );
}