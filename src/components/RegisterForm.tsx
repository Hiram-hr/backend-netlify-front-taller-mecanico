import { useState } from "react";
import { motion } from "motion/react";
import { User, Wrench, ArrowLeft } from "lucide-react";
import { RegisterCliente } from "./RegisterCliente";
import { RegisterMecanico } from "./RegisterMecanico";

type RegisterStep = "select_role" | "cliente" | "mecanico";

interface RegisterFormProps {
  onRegister: (role: "cliente" | "mecanico", data: any) => void;
  onSwitchToLogin: () => void;
  onBack?: () => void;
}

export function RegisterForm({ onRegister, onSwitchToLogin, onBack }: RegisterFormProps) {
  const [step, setStep] = useState<RegisterStep>("select_role");

  const handleRoleSelect = (role: "cliente" | "mecanico") => {
    setStep(role);
  };

  const handleRegister = (data: any) => {
    onRegister(step, data);
  };

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      setStep("select_role");
    }
  };

  if (step === "cliente") {
    return <RegisterCliente onRegister={handleRegister} onBack={handleBack} />;
  } else if (step === "mecanico") {
    return <RegisterMecanico onRegister={handleRegister} onBack={handleBack} />;
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[#1A1A1A]">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-5xl"
      >
        {/* Back Button */}
        {onBack && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            onClick={onBack}
            className="text-gray-400 hover:text-[#F39200] font-semibold transition-colors flex items-center gap-2 mb-6"
          >
            <ArrowLeft className="w-5 h-5" />
            Volver al inicio
          </motion.button>
        )}

        <div className="text-center mb-12">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
            className="w-20 h-20 bg-gradient-to-br from-[#F39200] to-[#FFA726] rounded-2xl mx-auto mb-6 flex items-center justify-center shadow-2xl"
          >
            <Wrench className="w-10 h-10 text-white" />
          </motion.div>
          <h1 className="text-5xl font-bold text-white mb-3">
            Crear Cuenta
          </h1>
          <p className="text-gray-400 text-xl">Selecciona tu tipo de cuenta</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.button
            onClick={() => handleRoleSelect("cliente")}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.98 }}
            className="bg-gradient-to-br from-[#2A2A2A] to-[#1A1A1A] rounded-2xl shadow-2xl p-10 text-center border-2 border-gray-800 hover:border-[#F39200] transition-all relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-[#F39200] to-[#FFA726] opacity-0 rounded-full blur-3xl group-hover:opacity-20 transition-opacity"></div>
            <div className="relative z-10">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="w-24 h-24 bg-gradient-to-br from-[#F39200] to-[#FFA726] rounded-2xl mx-auto mb-6 flex items-center justify-center shadow-xl"
              >
                <User className="w-12 h-12 text-white" />
              </motion.div>
              <h3 className="text-3xl font-bold text-white mb-4">
                Soy Cliente
              </h3>
              <p className="text-gray-400 leading-relaxed text-lg">
                Gestiona tus vehículos, solicita servicios de mantenimiento y revisa el historial de reparaciones
              </p>
            </div>
          </motion.button>

          <motion.button
            onClick={() => handleRoleSelect("mecanico")}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.98 }}
            className="bg-gradient-to-br from-[#2A2A2A] to-[#1A1A1A] rounded-2xl shadow-2xl p-10 text-center border-2 border-gray-800 hover:border-[#F39200] transition-all relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-40 h-40 bg-[#F39200] opacity-0 rounded-full blur-3xl group-hover:opacity-30 transition-opacity"></div>
            <div className="relative z-10">
              <motion.div
                whileHover={{ rotate: -360 }}
                transition={{ duration: 0.6 }}
                className="w-24 h-24 bg-gradient-to-br from-[#F39200] to-[#FFA726] rounded-2xl mx-auto mb-6 flex items-center justify-center shadow-xl"
              >
                <Wrench className="w-12 h-12 text-white" />
              </motion.div>
              <h3 className="text-3xl font-bold text-white mb-4">
                Soy Mecánico
              </h3>
              <p className="text-gray-400 leading-relaxed text-lg">
                Administra órdenes de trabajo, gestiona clientes y genera reportes técnicos profesionales
              </p>
            </div>
          </motion.button>
        </div>

        <div className="mt-10 text-center">
          <button
            onClick={onSwitchToLogin}
            className="text-[#F39200] hover:text-[#FFA726] hover:underline font-semibold text-lg transition-colors"
          >
            ¿Ya tienes cuenta? Inicia sesión
          </button>
        </div>
      </motion.div>
    </div>
  );
}