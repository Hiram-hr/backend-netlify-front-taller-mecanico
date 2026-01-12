import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Plus, Trash2, Mail, Loader2, CheckCircle2, Wrench, ShieldCheck } from "lucide-react";
import { apiService } from "../services/api";

export function AtencionPedidoModal({ pedido, onClose, onFinalizar }: any) {
  const [servicios, setServicios] = useState<any[]>([]);
  const [enviando, setEnviando] = useState(false);
  const [completado, setCompletado] = useState(false);

  if (!pedido) return null;

  const ordenId = pedido.idOrden || pedido.id;

  // Catálogo extendido con 10 servicios automotrices
  const catalogo = [
    { id: 1, nombre: "Cambio de Aceite Sintético", precio: 1250 },
    { id: 2, nombre: "Revisión de Frenos (4 ruedas)", precio: 1800 },
    { id: 3, nombre: "Afinación Mayor (6 cil)", precio: 3200 },
    { id: 4, nombre: "Alineación y Balanceo", precio: 950 },
    { id: 5, nombre: "Cambio de Batería LTH", precio: 2800 },
    { id: 6, nombre: "Escaneo por Computadora", precio: 650 },
    { id: 7, nombre: "Limpieza de Inyectores", precio: 1100 },
    { id: 8, nombre: "Carga de Gas Aire Acond.", precio: 1450 },
    { id: 9, nombre: "Cambio de Bujías (Iridium)", precio: 2100 },
    { id: 10, nombre: "Lavado de Motor y Chasis", precio: 750 }
  ];

  const agregarServicio = (s: any) => {
    setServicios([...servicios, { ...s, serviciold: s.id, cantidad: 1, subtotal: s.precio }]);
  };

  const quitarServicio = (index: number) => {
    const nuevosServicios = [...servicios];
    nuevosServicios.splice(index, 1);
    setServicios(nuevosServicios);
  };

  // Cálculo dinámico del total con IVA
  const totalSinIva = servicios.reduce((sum, s) => sum + s.subtotal, 0);
  const totalConIva = totalSinIva * 1.16;

  const handleFinalizar = async () => {
    if (!ordenId) {
        alert("Error: Identificador de orden no encontrado.");
        return;
    }

    setEnviando(true);
    try {
      // 1. Sincronización con el Backend: Actualizamos la orden con el TOTAL REAL calculado
      const updateRes = await fetch(`https://taller-mecanico7cm1.onrender.com/api/ordenes/${ordenId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          estado: "Terminado",
          notas: `Servicio finalizado. Se realizaron ${servicios.length} tareas técnicas.`,
          total: totalConIva // Enviamos el total real para que el PDF salga correcto
        })
      });

      if (!updateRes.ok) throw new Error("Fallo al actualizar el total en el servidor");

      // 2. Disparamos el envío del Email con el PDF generado con los datos de arriba
      await apiService.enviarEmail(ordenId);
      
      setCompletado(true);
      setTimeout(() => { 
        onFinalizar(); 
        onClose(); 
      }, 3000);
    } catch (e) {
      console.error("Error al cerrar orden:", e);
      alert("Error al procesar el cierre en el servidor de Render.");
    } finally {
      setEnviando(false);
    }
  };

  if (completado) return (
    <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-[110] p-4">
      <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="bg-[#2A2A2A] p-12 rounded-[2rem] text-center border border-green-500 shadow-2xl">
        <CheckCircle2 className="w-20 h-20 text-green-500 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-white uppercase tracking-tighter">¡Servicio Terminado!</h2>
        <p className="text-gray-400 mt-2">El voucher con el total de ${totalConIva.toLocaleString()} ha sido enviado.</p>
      </motion.div>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-[100] p-4 overflow-y-auto">
      <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="bg-[#1A1A1A] rounded-[2.5rem] shadow-2xl max-w-6xl w-full overflow-hidden border border-gray-800">
        
        {/* Header con diseño oscuro y naranja */}
        <div className="bg-[#2A2A2A] p-7 text-white flex justify-between items-center border-b border-gray-700 shadow-lg">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#F39200] rounded-2xl flex items-center justify-center shadow-lg shadow-orange-900/20">
              <Wrench className="text-white w-6 h-6" />
            </div>
            <div>
              <h2 className="text-2xl font-black text-[#F39200] tracking-tight">Atención Técnica Especializada</h2>
              <p className="text-xs text-gray-400 font-mono">ORDEN: ORD-{ordenId} • VEHÍCULO: {pedido.vehiculo?.marca || "Auto"} ({pedido.vehiculo?.placa || "S/P"})</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors"><X/></button>
        </div>

        <div className="p-8 grid grid-cols-1 lg:grid-cols-2 gap-8 bg-[#1A1A1A]">
          {/* Columna Izquierda: Catálogo de Servicios */}
          <div className="space-y-4">
            <h3 className="text-white font-black text-sm uppercase tracking-widest flex items-center gap-2 mb-4">
              <Plus className="text-[#F39200] w-4 h-4"/> Catálogo Disponibles
            </h3>
            <div className="grid grid-cols-1 gap-3 max-h-[450px] overflow-y-auto pr-3 custom-scrollbar">
              {catalogo.map(s => (
                <button 
                    key={s.id} 
                    onClick={() => agregarServicio(s)} 
                    className="group w-full p-5 bg-[#2A2A2A] border border-gray-700 rounded-2xl flex justify-between items-center hover:border-[#F39200] hover:bg-[#333333] transition-all"
                >
                  <span className="text-gray-200 font-bold group-hover:text-white">{s.nombre}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-[#F39200] font-black">${s.precio}</span>
                    <Plus className="w-4 h-4 text-gray-500 group-hover:text-[#F39200]" />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Columna Derecha: Voucher de Pago (Diseño Blanco/Contraste) */}
          <div className="bg-white rounded-[2.5rem] p-10 flex flex-col shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-6 opacity-10">
                <ShieldCheck className="w-24 h-24 text-[#1A1A1A]" />
            </div>
            
            <h3 className="text-[#1A1A1A] font-black text-2xl mb-8 text-center border-b-2 border-dashed border-gray-200 pb-6 uppercase tracking-tighter">Resumen de Cuenta</h3>
            
            <div className="flex-1 space-y-4 overflow-y-auto max-h-[300px] pr-2">
              {servicios.length === 0 ? (
                <div className="text-center py-16">
                    <p className="text-gray-400 italic">No se han seleccionado servicios aún</p>
                </div>
              ) : (
                servicios.map((s, i) => (
                  <div key={i} className="flex justify-between items-center text-[#1A1A1A] animate-in fade-in slide-in-from-right-4">
                    <div>
                        <p className="font-bold text-lg leading-tight">{s.nombre}</p>
                        <button onClick={() => quitarServicio(i)} className="text-red-500 text-[10px] font-black uppercase hover:underline">Eliminar</button>
                    </div>
                    <span className="font-black text-lg">${s.precio.toLocaleString()}</span>
                  </div>
                ))
              )}
            </div>

            <div className="mt-8 pt-8 border-t-4 border-[#1A1A1A]">
              <div className="space-y-2 mb-8">
                <div className="flex justify-between text-gray-500 font-bold text-sm">
                    <span>Subtotal</span>
                    <span>${totalSinIva.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-500 font-bold text-sm">
                    <span>IVA (16%)</span>
                    <span>${(totalConIva - totalSinIva).toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center pt-2">
                    <span className="text-[#1A1A1A] font-black text-2xl uppercase tracking-tighter">Total a Pagar:</span>
                    <span className="text-4xl font-black text-[#F39200]">${totalConIva.toLocaleString()}</span>
                </div>
              </div>

              <button 
                onClick={handleFinalizar}
                disabled={enviando || servicios.length === 0}
                className="w-full bg-[#F39200] text-white py-6 rounded-2xl font-black text-xl shadow-xl shadow-orange-200 hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-4 disabled:bg-gray-300 disabled:shadow-none"
              >
                {enviando ? <Loader2 className="animate-spin w-6 h-6" /> : <Mail className="w-6 h-6" />}
                {enviando ? "PROCESANDO ENVÍO..." : "GENERAR Y ENVIAR VOUCHER"}
              </button>
              <p className="text-center text-[10px] text-gray-400 mt-4 font-bold uppercase tracking-widest">AutoTech Pro System - Facturación Electrónica</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}