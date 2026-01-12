import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Car, Loader2 } from "lucide-react";
import { apiService } from "../services/api";

interface Vehiculo {
  idVehiculo: number;
  marca: string;
  modelo: string;
  anio: number;
  placa: string;
  color: string;
  cliente: { nombre: string };
}

export function VehiculosSection() {
  const [vehiculos, setVehiculos] = useState<Vehiculo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiService.listarVehiculos()
      .then(data => {
        setVehiculos(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="p-20 text-center"><Loader2 className="animate-spin mx-auto text-[#F39200]" /></div>;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold text-[#2D2D2D] mb-6">Vehículos en Sistema</h2>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b-2 border-gray-200">
              <th className="text-left py-4 px-4 text-sm font-semibold">Placa</th>
              <th className="text-left py-4 px-4 text-sm font-semibold">Marca/Modelo</th>
              <th className="text-left py-4 px-4 text-sm font-semibold">Color</th>
              <th className="text-left py-4 px-4 text-sm font-semibold">Propietario</th>
            </tr>
          </thead>
          <tbody>
            {vehiculos.map((v, index) => (
              <motion.tr key={v.idVehiculo} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: index * 0.05 }} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-4 px-4 font-bold text-[#F39200]"><div className="flex items-center gap-2"><Car className="w-4 h-4"/>{v.placa}</div></td>
                <td className="py-4 px-4 text-gray-700">{v.marca} {v.modelo} ({v.anio})</td>
                <td className="py-4 px-4 text-gray-700">{v.color}</td>
                <td className="py-4 px-4 text-gray-700">{v.cliente?.nombre || "N/A"}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}