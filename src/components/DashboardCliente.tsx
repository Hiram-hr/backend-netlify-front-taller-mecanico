import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Car, Plus, FileText, Loader2, UserCog } from "lucide-react";
import { apiService } from "../services/api";

export function DashboardCliente({ user, onSolicitar, onRegistrarV, onVerOrden, refresh }: any) {
  const [vehiculos, setVehiculos] = useState<any[]>([]);
  const [ordenes, setOrdenes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Aseguramos capturar el ID correcto del usuario (el backend a veces manda id o idcliente)
  const currentUserId = user?.idcliente || user?.id;

  useEffect(() => {
    const load = async () => {
      if (!currentUserId) return;
      try {
        setLoading(true);
        const [v, o] = await Promise.all([apiService.listarVehiculos(), apiService.listarOrdenes()]);
        
        // Filtro corregido para recuperar tus datos perdidos
        setVehiculos(v.filter((x: any) => (x.cliente?.idcliente || x.cliente?.id) === currentUserId));
        setOrdenes(o.filter((x: any) => (x.vehiculo?.cliente?.idcliente || x.vehiculo?.cliente?.id) === currentUserId));
      } catch (error) {
        console.error("Error al cargar datos:", error);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [currentUserId, refresh]);

  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-4xl font-black text-white">Mi Taller Tech</h1>
        <p className="text-gray-400">Bienvenido, {user?.nombre} {user?.apellido}</p>
      </header>

      <motion.button 
        whileHover={{ scale: 1.02 }} 
        onClick={onSolicitar} 
        className="w-full bg-gradient-to-r from-[#F39200] to-[#FFA726] p-10 rounded-[2rem] text-white font-black text-3xl flex items-center justify-center gap-5 shadow-2xl"
      >
        <Plus className="w-12 h-12"/> SOLICITAR SERVICIO NUEVO
      </motion.button>

      {/* Vehículos - Diseño Oscuro Original */}
      <section className="bg-[#2A2A2A] p-10 rounded-[2.5rem] border border-gray-800 shadow-2xl">
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-3xl font-black text-white flex items-center gap-4"><Car className="text-[#F39200] w-10 h-10"/> Mis Vehículos</h2>
          <button onClick={onRegistrarV} className="bg-[#F39200] px-8 py-3 rounded-2xl text-white font-black shadow-lg hover:brightness-110">+ AGREGAR</button>
        </div>
        {loading ? <Loader2 className="animate-spin text-[#F39200] mx-auto w-12 h-12"/> : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {vehiculos.map((v, i) => (
              <div key={i} className="p-8 bg-[#0D0D0D] border-2 border-gray-800 rounded-3xl flex items-center gap-6 hover:border-[#F39200] transition-all group">
                <div className="w-20 h-20 bg-[#F39200]/10 rounded-[1.5rem] flex items-center justify-center"><Car className="text-[#F39200] w-10 h-10"/></div>
                <div><h3 className="font-black text-white text-2xl">{v.marca} {v.modelo}</h3><p className="text-gray-500 font-mono">{v.placa} • {v.anio}</p></div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Historial - Letras visibles con diseño oscuro de alto contraste */}
      <section className="bg-[#2A2A2A] p-10 rounded-[2.5rem] border border-gray-800 shadow-2xl">
        <h2 className="text-3xl font-black text-white mb-10 flex items-center gap-4"><FileText className="text-[#F39200] w-10 h-10"/> Historial de Órdenes</h2>
        <div className="space-y-6">
          {ordenes.map((o, i) => (
            <div key={i} onClick={() => onVerOrden(o)} className="p-8 bg-[#0D0D0D] rounded-3xl flex flex-col md:flex-row justify-between items-start md:items-center border-2 border-gray-800 cursor-pointer hover:border-[#F39200] transition-all gap-6 shadow-xl">
              <div className="flex items-center gap-6">
                <div className="text-center bg-[#1A1A1A] p-4 rounded-2xl min-w-[100px] border border-gray-800">
                  <p className="text-[#F39200] font-black text-xs uppercase">Folio</p>
                  <p className="text-white font-bold">ORD-{o.idOrden || o.id}</p>
                </div>
                <div>
                  <p className="text-white font-black text-2xl">{o.vehiculo?.marca} - {o.vehiculo?.placa}</p>
                  <p className="text-gray-400 flex items-center gap-2 text-sm">
                    <UserCog className="w-4 h-4 text-[#F39200]"/> Mecánico: <span className="text-gray-200 font-bold">{o.mecanico?.nombre || "Técnico Asignado"}</span>
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-6 w-full md:w-auto justify-between border-t md:border-0 pt-4 md:pt-0 border-gray-800">
                <div className="text-right">
                  <p className="text-gray-500 text-xs font-black uppercase">Total</p>
                  <p className="text-white font-black text-2xl">${o.total || "0"}</p>
                </div>
                <span className={`px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest ${o.estado === 'Terminado' ? 'bg-green-500/20 text-green-500 border border-green-500/50' : 'bg-orange-500/20 text-[#F39200] border border-orange-500/50'}`}>{o.estado}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}