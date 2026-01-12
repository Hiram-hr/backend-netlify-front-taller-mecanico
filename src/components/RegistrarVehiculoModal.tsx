import { useState } from "react";
import { motion } from "motion/react";
import { X, Car, Hash, Loader2, Calendar } from "lucide-react";
import { apiService } from "../services/api";

export function RegistrarVehiculoModal({ clienteId, onClose, onRegistrar }: any) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ placa: "", marca: "", modelo: "", año: 2024 });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const vehiculoInput = {
        cliente: { idcliente: clienteId }, // Mapeo real para YugabyteDB
        marca: formData.marca,
        modelo: formData.modelo,
        anio: formData.año,
        placa: formData.placa,
        color: "Por definir",
        vin: "N/A"
      };
      const res = await apiService.crearVehiculo(vehiculoInput);
      onRegistrar(res); // Esto disparará la actualización en el dashboard
      onClose();
    } catch (error) { alert("Error al conectar con Render."); }
    finally { setLoading(false); }
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[100] p-4">
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white rounded-[2rem] shadow-2xl max-w-md w-full overflow-hidden">
        <div className="bg-gradient-to-r from-[#F39200] to-[#FFA726] p-7 text-white flex justify-between items-center shadow-lg">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center"><Car className="w-7 h-7 text-white" /></div>
            <h2 className="text-2xl font-black">Nuevo Vehículo</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/20 rounded-full transition-all"><X/></button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 ml-1 flex items-center gap-2"><Hash className="w-4 h-4 text-[#F39200]"/> Placa del Vehículo</label>
            <input 
              className="w-full p-4 bg-gray-100 border-2 border-gray-200 rounded-2xl outline-none focus:border-[#F39200] focus:bg-white text-[#2D2D2D] font-bold uppercase placeholder:text-gray-400" 
              placeholder="Ej: ABC-1234" 
              onChange={e => setFormData({...formData, placa: e.target.value})} 
              required 
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 ml-1">Marca</label>
              <input className="w-full p-4 bg-gray-100 border-2 border-gray-200 rounded-2xl outline-none focus:border-[#F39200] focus:bg-white text-[#2D2D2D]" placeholder="Toyota" onChange={e => setFormData({...formData, marca: e.target.value})} required />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 ml-1">Modelo</label>
              <input className="w-full p-4 bg-gray-100 border-2 border-gray-200 rounded-2xl outline-none focus:border-[#F39200] focus:bg-white text-[#2D2D2D]" placeholder="Hilux" onChange={e => setFormData({...formData, modelo: e.target.value})} required />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 ml-1 flex items-center gap-2"><Calendar className="w-4 h-4 text-[#F39200]"/> Año de Fabricación</label>
            <input type="number" className="w-full p-4 bg-gray-100 border-2 border-gray-200 rounded-2xl outline-none focus:border-[#F39200] focus:bg-white text-[#2D2D2D]" value={formData.año} onChange={e => setFormData({...formData, año: parseInt(e.target.value)})} required />
          </div>

          <button type="submit" disabled={loading} className="w-full bg-[#F39200] text-white py-5 rounded-2xl font-black text-lg shadow-xl shadow-orange-200 hover:brightness-110 flex items-center justify-center gap-2 transition-all">
            {loading ? <Loader2 className="animate-spin"/> : "GUARDAR VEHÍCULO"}
          </button>
        </form>
      </motion.div>
    </div>
  );
}