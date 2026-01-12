import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Wrench, DollarSign } from "lucide-react";
import { SkeletonLoader } from "./SkeletonLoader";

interface Servicio {
  id: string;
  nombre: string;
  descripcion: string;
  precio: number;
  duracion: string;
}

const mockServicios: Servicio[] = [
  {
    id: "1",
    nombre: "Cambio de Aceite",
    descripcion: "Cambio de aceite sintético + filtro",
    precio: 850,
    duracion: "45 min",
  },
  {
    id: "2",
    nombre: "Balanceo de Llantas",
    descripcion: "Rotación y balanceo de 4 llantas",
    precio: 1000,
    duracion: "1 hora",
  },
  {
    id: "3",
    nombre: "Revisión de Frenos",
    descripcion: "Inspección completa del sistema de frenos",
    precio: 1200,
    duracion: "1.5 horas",
  },
  {
    id: "4",
    nombre: "Cambio de Pastillas",
    descripcion: "Cambio de pastillas de freno (por eje)",
    precio: 1200,
    duracion: "2 horas",
  },
  {
    id: "5",
    nombre: "Afinación Mayor",
    descripcion: "Afinación completa del motor",
    precio: 2500,
    duracion: "3 horas",
  },
  {
    id: "6",
    nombre: "Diagnóstico Computarizado",
    descripcion: "Escaneo completo de sistemas electrónicos",
    precio: 600,
    duracion: "30 min",
  },
];

export function ServiciosSection() {
  const [servicios, setServicios] = useState<Servicio[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setServicios(mockServicios);
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-[#2D2D2D] mb-6">Servicios</h2>
        <SkeletonLoader />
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
      <h2 className="text-2xl font-bold text-[#2D2D2D] mb-6">Catálogo de Servicios</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {servicios.map((servicio, index) => (
          <motion.div
            key={servicio.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
            whileHover={{ y: -5, boxShadow: "0 10px 30px rgba(0, 0, 0, 0.1)" }}
            className="bg-white border-2 border-gray-200 rounded-lg p-6 hover:border-[#F39200] transition-all"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-[#F39200] to-[#d97f00] rounded-lg flex items-center justify-center">
                <Wrench className="w-6 h-6 text-white" />
              </div>
              <span className="text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded-full">
                {servicio.duracion}
              </span>
            </div>

            <h3 className="font-bold text-[#2D2D2D] text-lg mb-2">
              {servicio.nombre}
            </h3>
            <p className="text-gray-600 text-sm mb-4">{servicio.descripcion}</p>

            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
              <div className="flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-[#F39200]" />
                <span className="text-2xl font-bold text-[#2D2D2D]">
                  ${servicio.precio}
                </span>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="bg-[#F39200] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#d97f00] transition-colors"
              >
                Agregar
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
