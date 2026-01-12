import { useState } from "react";
import { motion } from "motion/react";
import { UserCog, Phone, Mail, Lock, Wrench, Loader2 } from "lucide-react";
import { apiService } from "../services/api";

export function RegisterMecanico({ onRegister, onBack }: any) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    nombre: "",
    apellido: "",
    telefono: "",
    email: "",
    password: "",
    especialidad: "Mantenimiento General",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const mecanicoInput = {
        nombre: `${formData.nombre} ${formData.apellido}`,
        especialidad: formData.especialidad,
        telefono: formData.telefono,
        email: formData.email,
        password: formData.password // Se envía al backend
      };
      
      await apiService.crearMecanico(mecanicoInput);
      
      // --- MENSAJE Y REDIRECCIÓN ---
      alert("¡Registro de Técnico exitoso! Ya puedes ingresar al sistema con tus credenciales.");
      onBack(); // Regresa al selector de roles para entrar al Login

    } catch (error) {
      alert("Error al registrar el técnico. Verifica la conexión.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[#1A1A1A]">
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="w-full max-w-4xl">
        <div className="bg-[#2A2A2A] rounded-[2.5rem] shadow-2xl overflow-hidden border border-gray-700">
          <div className="bg-gradient-to-r from-[#2D2D2D] to-[#4A4A4A] p-8 border-b border-gray-700">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-[#F39200] rounded-2xl flex items-center justify-center shadow-lg"><UserCog className="w-8 h-8 text-white" /></div>
              <div><h2 className="text-3xl font-black text-white">Registro Técnico</h2><p className="text-gray-400">Personal profesional de AutoTech</p></div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-10 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <input type="text" placeholder="Nombre" value={formData.nombre} onChange={e => setFormData({...formData, nombre: e.target.value})} className="w-full p-4 bg-[#1A1A1A] border-2 border-gray-600 rounded-xl text-white focus:border-[#F39200] outline-none" required />
              <input type="text" placeholder="Apellido" value={formData.apellido} onChange={e => setFormData({...formData, apellido: e.target.value})} className="w-full p-4 bg-[#1A1A1A] border-2 border-gray-600 rounded-xl text-white focus:border-[#F39200] outline-none" required />
              <input type="tel" placeholder="Teléfono" value={formData.telefono} onChange={e => setFormData({...formData, telefono: e.target.value})} className="w-full p-4 bg-[#1A1A1A] border-2 border-gray-600 rounded-xl text-white focus:border-[#F39200] outline-none" required />
              <input type="email" placeholder="Email Institucional" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full p-4 bg-[#1A1A1A] border-2 border-gray-600 rounded-xl text-white focus:border-[#F39200] outline-none" required />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-gray-700">
              <input type="password" placeholder="Contraseña de acceso" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} className="w-full p-4 bg-[#1A1A1A] border-2 border-gray-600 rounded-xl text-white focus:border-[#F39200] outline-none" required minLength={6} />
              <select value={formData.especialidad} onChange={e => setFormData({...formData, especialidad: e.target.value})} className="w-full p-4 bg-[#1A1A1A] border-2 border-gray-600 rounded-xl text-white focus:border-[#F39200] outline-none appearance-none" required>
                <option value="Mantenimiento General">Mantenimiento General</option>
                <option value="Motor y Transmisión">Motor y Transmisión</option>
                <option value="Electricidad Automotriz">Electricidad Automotriz</option>
              </select>
            </div>

            <div className="flex gap-4 pt-6">
              <button type="button" onClick={onBack} className="flex-1 px-6 py-4 border-2 border-gray-600 rounded-xl text-white hover:bg-white/5 transition-all font-bold">ATRÁS</button>
              <button type="submit" disabled={loading} className="flex-1 bg-[#F39200] text-white py-4 rounded-xl font-black text-lg shadow-xl hover:brightness-110 flex items-center justify-center gap-2">
                {loading ? <Loader2 className="animate-spin w-5 h-5"/> : "COMPLETAR REGISTRO"}
              </button>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  );
}