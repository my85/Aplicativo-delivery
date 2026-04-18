import { useEffect } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";

export function SplashScreen() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/login");
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#8B4513] via-[#A0522D] to-[#8B4513] flex items-center justify-center p-4">
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{
          duration: 1,
          ease: "easeOut",
        }}
        className="flex flex-col items-center"
      >
        <motion.div
          initial={{ y: -50 }}
          animate={{ y: 0 }}
          transition={{
            delay: 0.5,
            duration: 0.8,
            ease: "easeOut",
          }}
        >
          <img
            src="/src/imports/image-6.png"
            alt="Cantinho da Pizza"
            className="w-64 h-auto mb-8"
          />
        </motion.div>

        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "200px" }}
          transition={{
            delay: 1.5,
            duration: 0.8,
            ease: "easeInOut",
          }}
          className="h-1 bg-[#FFB800] rounded-full"
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: 2,
            duration: 0.5,
          }}
          className="mt-6 text-[#FFB800] text-xl font-medium tracking-wide"
        >
          Carregando...
        </motion.p>
      </motion.div>
    </div>
  );
}
