import { motion } from "framer-motion";
import { X, Download, Mail, Loader2 } from "lucide-react";
import { useState } from "react";
import { apiService } from "../services/api";

export function ReporteModal({ orden, onClose }: { orden: any, onClose: () => void }) {
  const [enviando, setEnviando] = useState(false);

  const handleDownload = () => apiService.descargarPdf(orden.idOrden);

  const handleEmail = async () => {
    setEnviando(true);
    try {
      await apiService.enviarEmail(orden.idOrden);
      alert("Reporte enviado exitosamente al correo del cliente.");
    } catch (err) {
      alert("Error al enviar el correo.");
    } finally {
      setEnviando(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full overflow-hidden">
        <div className="bg-gradient-to-r from-[#F39200] to-[#FFA726] p-8 text-white flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-bold">Reporte de Servicio</h2>
            <p>Orden #{orden.idOrden}</p>
          </div>
          <button onClick={onClose}><X className="w-8 h-8" /></button>
        </div>

        <div className="p-8 space-y-6">
          <div className="border-2 border-gray-100 rounded-2xl p-6 text-center">
            <h3 className="text-xl font-bold text-[#2D2D2D]">AutoTech Manager Pro</h3>
            <p className="text-gray-500 mb-4">Resumen técnico almacenado en YugabyteDB</p>
            <div className="grid grid-cols-2 gap-4 text-left text-sm">
              <p><b>Vehículo:</b> {orden.vehiculo?.marca}</p>
              <p><b>Placa:</b> {orden.vehiculo?.placa}</p>
              <p><b>Estado:</b> {orden.estado}</p>
              <p className="text-[#F39200] font-bold">Total: ${orden.total}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button onClick={handleDownload} className="flex items-center justify-center gap-2 py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all">
              <Download className="w-5 h-5" /> Descargar PDF
            </button>
            <button onClick={handleEmail} disabled={enviando} className="flex items-center justify-center gap-2 py-4 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 transition-all disabled:bg-gray-400">
              {enviando ? <Loader2 className="animate-spin" /> : <Mail className="w-5 h-5" />}
              {enviando ? "ENVIANDO..." : "Enviar por Email"}
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}