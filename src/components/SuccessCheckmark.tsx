import { motion } from "motion/react";
import { Check } from "lucide-react";

interface SuccessCheckmarkProps {
  message: string;
  onClose: () => void;
}

export function SuccessCheckmark({ message, onClose }: SuccessCheckmarkProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-lg p-8 shadow-2xl max-w-sm mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="w-20 h-20 bg-[#10B981] rounded-full mx-auto mb-6 flex items-center justify-center"
        >
          <motion.div
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <Check className="w-12 h-12 text-white" strokeWidth={3} />
          </motion.div>
        </motion.div>
        
        <h3 className="text-xl font-bold text-center text-[#2D2D2D] mb-2">
          ¡Éxito!
        </h3>
        <p className="text-center text-gray-600 mb-6">{message}</p>
        
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onClose}
          className="w-full bg-[#10B981] text-white py-3 rounded-lg font-medium hover:bg-[#059669] transition-colors"
        >
          Continuar
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
