import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { User, Phone, Mail, Loader2 } from "lucide-react";
import { SkeletonLoader } from "./SkeletonLoader";
import { apiService } from "../services/api"; // Importación del puente

// Interfaz 
interface Cliente {
  idcliente: number; 
  nombre: string;
  apellido: string;
  email: string;
  telefono: string;
  direccion?: string;
}

export function ClientesSection() {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Conexión real al Backend
  useEffect(() => {
    const cargarClientes = async () => {
      try {
        setLoading(true);
        const data = await apiService.listarClientes();
        setClientes(data);
      } catch (err) {
        console.error("Error al obtener clientes:", err);
        setError("No se pudo conectar con el servidor de Render.");
      } finally {
        setLoading(false);
      }
    };

    cargarClientes();
  }, []);

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="flex items-center gap-3 mb-6">
          <Loader2 className="w-6 h-6 animate-spin text-[#F39200]" />
          <h2 className="text-2xl font-bold text-[#2D2D2D]">Cargando Clientes...</h2>
        </div>
        <SkeletonLoader />
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6 text-center">
        <p className="text-red-500 font-semibold">{error}</p>
        <button 
          onClick={() => window.location.reload()}
          className="mt-4 text-[#F39200] underline"
        >
          Reintentar conexión
        </button>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-lg shadow-lg p-6"
    >
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-[#2D2D2D]">Clientes Registrados</h2>
        <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm">
          Total: {clientes.length}
        </span>
      </div>

      {clientes.length === 0 ? (
        <p className="text-center text-gray-500 py-10">No hay clientes registrados en YugabyteDB.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {clientes.map((cliente, index) => (
            <motion.div
              key={cliente.idcliente}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5, boxShadow: "0 10px 30px rgba(0, 0, 0, 0.1)" }}
              className="bg-gray-50 rounded-lg p-6 border border-gray-200 hover:border-[#F39200] transition-all"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-[#F39200] rounded-full flex items-center justify-center shadow-inner">
                  <User className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-[#2D2D2D] truncate max-w-[150px]">
                    {cliente.nombre} {cliente.apellido}
                  </h3>
                  <p className="text-xs text-gray-500 font-mono">ID: #{cliente.idcliente}</p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-gray-700">
                  <Mail className="w-4 h-4 text-[#F39200] flex-shrink-0" />
                  <span className="truncate">{cliente.email}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-700">
                  <Phone className="w-4 h-4 text-[#F39200] flex-shrink-0" />
                  <span>{cliente.telefono}</span>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full mt-4 bg-[#F39200] text-white py-2 rounded-lg hover:bg-[#d97f00] transition-colors text-sm font-medium shadow-md"
              >
                Ver Historial
              </motion.button>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
}