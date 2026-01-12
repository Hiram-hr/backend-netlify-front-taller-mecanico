import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Eye, Loader2, FileText } from "lucide-react";
import { apiService } from "../services/api";

export function OrdenesTable({ onViewReport }: any) {
  const [ordenes, setOrdenes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiService.listarOrdenes()
      .then(data => {
        setOrdenes(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="flex justify-center p-20"><Loader2 className="animate-spin text-[#F39200] w-12 h-12"/></div>;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-[#2A2A2A] rounded-[2.5rem] shadow-2xl p-10 border border-gray-800">
      <h2 className="text-3xl font-black text-white mb-10">Todas las Órdenes de Trabajo</h2>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b-2 border-gray-800">
              <th className="text-left py-4 px-4 text-gray-400 font-bold uppercase text-xs tracking-widest">ID Orden</th>
              <th className="text-left py-4 px-4 text-gray-400 font-bold uppercase text-xs tracking-widest">Vehículo</th>
              <th className="text-left py-4 px-4 text-gray-400 font-bold uppercase text-xs tracking-widest">Estado</th>
              <th className="text-left py-4 px-4 text-gray-400 font-bold uppercase text-xs tracking-widest">Acción</th>
            </tr>
          </thead>
          <tbody>
            {ordenes.map((orden, index) => (
              <tr key={index} className="border-b border-gray-800 hover:bg-[#0D0D0D] transition-colors">
                <td className="py-6 px-4 text-[#F39200] font-mono font-bold text-lg">ORD-{orden.idOrden}</td>
                <td className="py-6 px-4 text-white font-bold">{orden.vehiculo?.marca} <span className="text-gray-500 text-sm">({orden.vehiculo?.placa})</span></td>
                <td className="py-6 px-4">
                  <span className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase border ${orden.estado === 'Terminado' ? 'border-green-500/30 text-green-500 bg-green-500/10' : 'border-[#F39200]/30 text-[#F39200] bg-[#F39200]/10'}`}>
                    {orden.estado}
                  </span>
                </td>
                <td className="py-6 px-4">
                  <button onClick={() => onViewReport(orden)} className="p-3 bg-[#1A1A1A] hover:bg-[#F39200] text-[#F39200] hover:text-white rounded-2xl transition-all border border-gray-800 shadow-xl">
                    <Eye className="w-6 h-6" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}