import { motion } from 'framer-motion'

const Navbar = () => {
  const handleScrollToUpload = (e: React.MouseEvent) => {
    e.preventDefault(); // Stop any default link jump bugs
    
    // Target whatever container element holds your dropzone (make sure it has id="upload")
    const uploadSection = document.getElementById('upload');
    
    if (uploadSection) {
      uploadSection.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'center' // Places it nicely in the viewport center
      });
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
      className='flex justify-between px-4 py-4 mx-2 rounded-full items-center fixed bg-white top-4 left-0 right-0 z-10 shadow-md'
    >
      <h1 className='font-bold text-xl tracking-tight bg-linear-to-r from-rose-900 via-red-950 to-rose-600 bg-clip-text text-transparent'>
        Ryzer
      </h1>
      <ul className="flex gap-5">
        <li>
          <button 
            onClick={handleScrollToUpload}
            className="px-3.5 py-1.5 text-sm font-medium text-[#5E5C6C] rounded-lg border-2 border-rose-800 hover:text-rose-950 hover:bg-rose-100/40 active:scale-98 transition-all duration-200 inline-flex items-center cursor-pointer"
          >
            Upload Resume
          </button>
        </li>
      </ul>
    </motion.div>
  )
}

export default Navbar