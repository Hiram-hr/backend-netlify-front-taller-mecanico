import { useState } from "react";
import { motion } from "motion/react";
import { User, Phone, Mail, Lock, Car, Hash, Loader2 } from "lucide-react";
import { apiService } from "../services/api";

interface RegisterClienteProps {
  onRegister: (data: any) => void;
  onBack: () => void;
}

export function RegisterCliente({ onRegister, onBack }: RegisterClienteProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    nombre: "",
    apellido: "",
    telefono: "",
    email: "",
    password: "",
    vehiculo: {
      placa: "",
      marca: "",
      modelo: "",
      año: new Date().getFullYear(),
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // 1. Datos del cliente (Aseguramos el campo password)
      const clienteInput = {
        nombre: formData.nombre,
        apellido: formData.apellido,
        telefono: formData.telefono,
        password: formData.password, // Vital para el Login
        email: formData.email,
        direccion: "Ciudad de México"
      };

      const clienteGuardado = await apiService.crearCliente(clienteInput);

      // 2. Datos del vehículo vinculados al cliente
      const vehiculoInput = {
        cliente: { idcliente: clienteGuardado.idcliente },
        marca: formData.vehiculo.marca,
        modelo: formData.vehiculo.modelo,
        anio: formData.vehiculo.año,
        placa: formData.vehiculo.placa,
        color: "Gris",
        vin: "N/A"
      };

      await apiService.crearVehiculo(vehiculoInput);

      // --- CAMBIO CLAVE: MENSAJE Y REDIRECCIÓN ---
      alert("¡Cuenta creada con éxito! Por favor, inicia sesión con tu nueva contraseña.");
      onBack(); // Regresa al menú anterior para que el usuario elija "Login"

    } catch (error) {
      alert("Error al registrar: Verifica que el correo no esté duplicado.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[#1A1A1A]">
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="w-full max-w-4xl">
        <div className="bg-gradient-to-br from-[#2A2A2A] to-[#1A1A1A] rounded-3xl shadow-2xl overflow-hidden border border-gray-800">
          <div className="bg-gradient-to-r from-[#F39200] to-[#FFA726] p-8 text-white">
            <h2 className="text-3xl font-black">Registro de Cliente Nuevo</h2>
            <p className="opacity-90">Completa tus datos y los de tu vehículo</p>
          </div>

          <form onSubmit={handleSubmit} className="p-10 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <input type="text" placeholder="Nombre" value={formData.nombre} onChange={e => setFormData({...formData, nombre: e.target.value})} className="w-full p-4 bg-[#0D0D0D] border-2 border-gray-700 rounded-xl text-white outline-none focus:border-[#F39200]" required />
              <input type="text" placeholder="Apellido" value={formData.apellido} onChange={e => setFormData({...formData, apellido: e.target.value})} className="w-full p-4 bg-[#0D0D0D] border-2 border-gray-700 rounded-xl text-white outline-none focus:border-[#F39200]" required />
              <input type="tel" placeholder="Teléfono" value={formData.telefono} onChange={e => setFormData({...formData, telefono: e.target.value})} className="w-full p-4 bg-[#0D0D0D] border-2 border-gray-700 rounded-xl text-white outline-none focus:border-[#F39200]" required />
              <input type="email" placeholder="Email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full p-4 bg-[#0D0D0D] border-2 border-gray-700 rounded-xl text-white outline-none focus:border-[#F39200]" required />
            </div>

            <div className="space-y-2">
              <label className="text-white font-bold flex items-center gap-2"><Lock className="w-4 h-4 text-[#F39200]"/> Crea tu Contraseña</label>
              <input type="password" placeholder="Mínimo 6 caracteres" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} className="w-full p-4 bg-[#0D0D0D] border-2 border-gray-700 rounded-xl text-white outline-none focus:border-[#F39200]" required minLength={6} />
            </div>

            <div className="pt-6 border-t border-gray-800">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2"><Car className="text-[#F39200]"/> Información del Auto</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <input type="text" placeholder="Placa" value={formData.vehiculo.placa} onChange={e => setFormData({...formData, vehiculo: {...formData.vehiculo, placa: e.target.value.toUpperCase()}})} className="w-full p-4 bg-[#0D0D0D] border-2 border-gray-700 rounded-xl text-white outline-none focus:border-[#F39200] uppercase" required />
                <input type="text" placeholder="Marca" value={formData.vehiculo.marca} onChange={e => setFormData({...formData, vehiculo: {...formData.vehiculo, marca: e.target.value}})} className="w-full p-4 bg-[#0D0D0D] border-2 border-gray-700 rounded-xl text-white outline-none focus:border-[#F39200]" required />
                <input type="text" placeholder="Modelo" value={formData.vehiculo.modelo} onChange={e => setFormData({...formData, vehiculo: {...formData.vehiculo, modelo: e.target.value}})} className="w-full p-4 bg-[#0D0D0D] border-2 border-gray-700 rounded-xl text-white outline-none focus:border-[#F39200]" required />
              </div>
            </div>

            <div className="flex gap-4 pt-6">
              <button type="button" onClick={onBack} className="flex-1 px-6 py-4 border-2 border-gray-700 rounded-xl text-white hover:bg-white/5 transition-all font-bold">CANCELAR</button>
              <button type="submit" disabled={loading} className="flex-1 bg-[#F39200] text-white py-4 rounded-xl font-black text-lg shadow-xl hover:brightness-110 flex items-center justify-center gap-2">
                {loading ? <Loader2 className="animate-spin w-5 h-5"/> : "CREAR MI CUENTA"}
              </button>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  );
}