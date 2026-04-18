import { useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import { motion } from "motion/react";

interface HeaderProps {
  showBack?: boolean;
  showLogout?: boolean;
  onBack?: () => void;
  title?: string;
}

export function Header({ showBack = false, showLogout = false, onBack, title }: HeaderProps) {
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      navigate(-1);
    }
  };

  return (
    <motion.div
      className="bg-white border-b-2 border-[#8B4513]/20 px-6 py-4 flex items-center justify-between"
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-center gap-3">
        {showBack && (
          <button
            onClick={handleBack}
            className="text-[#8B4513] hover:text-[#6d3410] transition-colors"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
        )}
        {title && (
          <h1 className="text-lg font-bold text-[#2c1810] uppercase tracking-wide">
            {title}
          </h1>
        )}
      </div>

      <div className="flex items-center gap-4">
        {user && (
          <span className="text-sm text-[#5c4a3a]">
            Olá, {user.name?.split(" ")[0]}
          </span>
        )}
        {showLogout && (
          <button
            onClick={handleLogout}
            className="text-[#DC143C] hover:text-[#b71c1c] text-sm font-medium transition-colors"
          >
            Sair
          </button>
        )}
      </div>
    </motion.div>
  );
}
