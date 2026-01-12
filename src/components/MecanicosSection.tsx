import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { UserCog, Star, Loader2 } from "lucide-react";
import { SkeletonLoader } from "./SkeletonLoader";
import { apiService } from "../services/api";

interface Mecanico {
  idMecanico: number; 
  nombre: string;
  especialidad: string;
  telefono: string;
  email: string;
}

export function MecanicosSection() {
  const [mecanicos, setMecanicos] = useState<Mecanico[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiService.listarMecanicos()
      .then(data => {
        setMecanicos(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="p-6"><SkeletonLoader /></div>;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold text-[#2D2D2D] mb-6">Equipo de Mecánicos</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {mecanicos.map((mecanico, index) => (
          <motion.div
            key={mecanico.idMecanico}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className="bg-gradient-to-br from-gray-50 to-white rounded-lg p-6 border border-gray-200 hover:border-[#F39200] transition-all"
          >
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-[#F39200] to-[#d97f00] rounded-full mx-auto mb-4 flex items-center justify-center">
                <UserCog className="w-10 h-10 text-white" />
              </div>
              <h3 className="font-bold text-[#2D2D2D] text-lg mb-1">{mecanico.nombre}</h3>
              <p className="text-sm text-gray-600 mb-4">{mecanico.especialidad}</p>
              
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex justify-between">
                  <span>Contacto:</span>
                  <span className="font-medium text-[#2D2D2D]">{mecanico.telefono}</span>
                </div>
              </div>

              <button className="w-full mt-4 bg-white border-2 border-[#F39200] text-[#F39200] py-2 rounded-lg hover:bg-[#F39200] hover:text-white transition-all text-sm font-medium">
                Ver Perfil
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}