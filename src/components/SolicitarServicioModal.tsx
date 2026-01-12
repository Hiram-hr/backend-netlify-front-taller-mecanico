import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Car, FileText, Send, CheckCircle2, Loader2 } from "lucide-react";
import { apiService } from "../services/api";

export function SolicitarServicioModal({ user, onClose, onEnviar }: any) {
  const [vehiculos, setVehiculos] = useState<any[]>([]);
  const [vehiculoSeleccionado, setVehiculoSeleccionado] = useState<number | null>(null);
  const [notas, setNotas] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [enviado, setEnviado] = useState(false);

  useEffect(() => {
    apiService.listarVehiculos().then(res => {
      setVehiculos(res.filter((v: any) => v.cliente?.idcliente === user.idcliente));
    });
  }, [user.idcliente]);

  const handleEnviar = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!vehiculoSeleccionado) return;
    setEnviando(true);
    try {
      const res = await apiService.crearOrden({
        vehiculo: { idVehiculo: vehiculoSeleccionado },
        mecanico: { idMecanico: 1 },
        fechaIngreso: new Date().toISOString(),
        estado: "Pendiente",
        notas: notas,
        total: 1500
      });
      await apiService.enviarEmail(res.idOrden);
      setEnviado(true);
      setTimeout(() => { onEnviar(); onClose(); }, 2500);
    } catch (e) { alert("Error"); }
    finally { setEnviando(false); }
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[100] p-4">
      <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="bg-[#1A1A1A] rounded-3xl shadow-2xl max-w-2xl w-full overflow-hidden border border-gray-800">
        <div className="bg-gradient-to-r from-[#F39200] to-[#FFA726] p-6 text-white flex justify-between items-center">
          <h2 className="text-2xl font-bold">Solicitar Servicio</h2>
          <button onClick={onClose}><X/></button>
        </div>
        <AnimatePresence mode="wait">
          {enviado ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-16 text-center"><CheckCircle2 className="w-20 h-20 text-green-500 mx-auto mb-4"/><h3 className="text-2xl font-bold text-white">¡Enviado con éxito!</h3></motion.div>
          ) : (
            <form onSubmit={handleEnviar} className="p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {vehiculos.map((v) => (
                  <button key={v.idVehiculo} type="button" onClick={() => setVehiculoSeleccionado(v.idVehiculo)} 
                    className={`p-4 rounded-2xl border-2 text-left transition-all ${vehiculoSeleccionado === v.idVehiculo ? 'border-[#F39200] bg-[#F39200]/10' : 'border-gray-700 bg-[#0D0D0D]'}`}>
                    <p className="text-white font-bold">{v.marca} {v.modelo}</p>
                    <p className="text-gray-500 text-xs">{v.placa}</p>
                  </button>
                ))}
              </div>
              <textarea placeholder="¿Qué le sucede a tu vehículo?" onChange={e => setNotas(e.target.value)} className="w-full p-4 bg-[#0D0D0D] border-2 border-gray-700 rounded-2xl text-white outline-none focus:border-[#F39200] min-h-[120px]" required />
              <button type="submit" disabled={enviando || !vehiculoSeleccionado} className="w-full bg-[#F39200] text-white py-4 rounded-2xl font-bold shadow-lg flex items-center justify-center gap-2">
                {enviando ? <Loader2 className="animate-spin"/> : <Send/>} ENVIAR SOLICITUD
              </button>
            </form>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}