import { motion } from 'framer-motion';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      style={{ fontFamily: "'Google Sans', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}
      className="w-full bg-white/40 backdrop-blur-md border-t border-rose-100/40 py-12 mt-20"
    >
      <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left Side: Brand Identity */}
        <div className="flex flex-col items-center md:items-start gap-1">
          <span className="text-lg font-bold tracking-tight bg-linear-to-r from-rose-900 to-rose-600 bg-clip-text text-transparent">
            Ryzer
          </span>
          <p className="text-xs text-[#5E5C6C]">
            Building the ultimate toolset for modern job seekers.
          </p>
        </div>

        {/* Center/Right Side: Footer Links */}
        <div className="flex items-center gap-6 text-sm font-medium text-[#5E5C6C]">
          <motion.a
            href="#privacy"
            whileHover={{ color: "#4c0519" }} // rose-950
            className="transition-colors duration-200"
          >
            Privacy Policy
          </motion.a>
          <motion.a
            href="#terms"
            whileHover={{ color: "#4c0519" }}
            className="transition-colors duration-200"
          >
            Terms of Service
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ color: "#4c0519" }}
            className="transition-colors duration-200"
          >
            Contact Support
          </motion.a>
        </div>

        {/* Right Side: Copyright details */}
        <div className="text-xs text-[#5E5C6C]/70 md:text-right">
          &copy; {currentYear} Resume.ai. All rights reserved.
        </div>

      </div>
    </footer>
  );
}