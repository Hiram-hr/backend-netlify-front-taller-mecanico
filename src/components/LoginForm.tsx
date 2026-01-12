import { useState } from "react";
import { motion } from "motion/react";
import { Lock, Mail, Wrench, ArrowLeft, Loader2 } from "lucide-react";
import { apiService } from "../services/api";

interface LoginFormProps {
  onLogin: (user: any, role: "cliente" | "mecanico") => void;
  onSwitchToRegister: () => void;
  onBack?: () => void;
}

export function LoginForm({ onLogin, onSwitchToRegister, onBack }: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // 1. Buscamos en Clientes
      const clientes = await apiService.listarClientes();
      const cliente = clientes.find((c: any) => c.email === email);

      if (cliente) {
        console.log("Datos de Cliente recibidos:", cliente); // DEPUREMOS AQUÍ
        // Comparamos la contraseña escrita con la de la BD
        if (cliente.password === password) {
          onLogin(cliente, "cliente");
          return;
        } else {
          setError("Contraseña de cliente incorrecta.");
          setLoading(false);
          return;
        }
      }

      // 2. Buscamos en Mecánicos
      const mecanicos = await apiService.listarMecanicos();
      const mecanico = mecanicos.find((m: any) => m.email === email);
      
      if (mecanico) {
        console.log("Datos de Mecánico recibidos:", mecanico); // DEPUREMOS AQUÍ
        if (mecanico.password === password) {
          onLogin(mecanico, "mecanico");
          return;
        } else {
          setError("Contraseña de técnico incorrecta.");
        }
      } else {
        setError("Usuario no registrado.");
      }

    } catch (err) {
      setError("Error de conexión con el servidor.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[#1A1A1A]">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
        <div className="bg-[#2A2A2A] rounded-3xl shadow-2xl p-10 border border-gray-800">
          <div className="text-center mb-10">
            <div className="w-20 h-20 bg-[#F39200] rounded-2xl mx-auto mb-6 flex items-center justify-center">
              <Wrench className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-white mb-2">AutoTech Pro</h1>
            <p className="text-gray-400">Inicia sesión con tu cuenta segura</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <input type="email" placeholder="Correo electrónico" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full p-4 bg-[#0D0D0D] border-2 border-gray-700 rounded-xl text-white outline-none focus:border-[#F39200]" required />
            <input type="password" placeholder="Contraseña" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full p-4 bg-[#0D0D0D] border-2 border-gray-700 rounded-xl text-white outline-none focus:border-[#F39200]" required />

            {error && <p className="text-red-500 text-sm text-center font-bold">{error}</p>}

            <button type="submit" disabled={loading} className="w-full bg-[#F39200] text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:brightness-110 transition-all shadow-lg">
              {loading ? <Loader2 className="animate-spin" /> : "ENTRAR"}
            </button>
          </form>
          <button onClick={onSwitchToRegister} className="w-full mt-6 text-[#F39200] hover:underline text-sm font-medium text-center">¿No tienes cuenta? Regístrate</button>
        </div>
      </motion.div>
    </div>
  );
}