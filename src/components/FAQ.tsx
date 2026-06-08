import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react';

export interface FAQItem {
  id: number;
  question: string;
  answer: string;
  category: 'pricing' | 'security' | 'product';
}

export const faqData: FAQItem[] = [
  {
    id: 1,
    category: 'pricing',
    question: "Is Resume.ai completely free to use?",
    answer: "Yes! Our core resume analysis, ATS scoring, and structural breakdown features are entirely free. We want to ensure every job seeker has access to top-tier optimization tools."
  },
  {
    id: 2,
    category: 'product',
    question: "How accurate and credible is the analysis?",
    answer: "Our system parses your resume using optimization models trained directly on modern Applicant Tracking Systems (ATS) algorithms and industry-standard hiring guidelines, ensuring highly reliable feedback."
  },
  {
    id: 3,
    category: 'security',
    question: "Is my personal data safe with you?",
    answer: "Absolutely. Your data security is our top priority. Uploaded documents are parsed entirely in memory, encrypted securely during processing, and are never shared with third parties or advertisers."
  },
  {
    id: 4,
    category: 'security',
    question: "Do you keep a copy of my resume on your servers?",
    answer: "No, we do not permanently store your resumes. Once your analysis session is closed or you remove the file, the document is completely wiped from our temporary processing cache."
  }
];

const FAQ = () => {
  const [openId, setOpenId] = useState<number>()

  const handleClick = (item: number): void => {
    setOpenId(openId === item ? 0 : item)
  }

  return (
    <motion.div className='flex flex-col items-center py-16 w-full'>
      <motion.h3 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.6, ease: "easeOut" }} 
        className="text-3xl font-extrabold tracking-tight bg-linear-to-r from-rose-900 via-red-950 to-rose-600 bg-clip-text text-transparent"
      >
        FAQ
      </motion.h3>
      
      <motion.div className='flex items-center flex-col justify-center gap-4 mt-8 w-full max-w-2xl px-4'>
        {faqData.map((item, index) => {
          const isOpen = openId === item.id;
          
          return (
            <motion.div 
              key={item.id} 
              layout
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.1 }} 
              onClick={() => handleClick(item.id)}
              whileHover={{ borderColor: "rgba(225, 29, 72, 0.2)" }} // subtle rose accent border flare on hover
              className="cursor-pointer w-full border border-rose-100/40 rounded-xl p-5 bg-white/60 backdrop-blur-xs shadow-xs transition-colors duration-300"
            >
              {/* Question Header Row */}
              <div className="flex items-center justify-between gap-4 select-none">
                <h4 className='text-base md:text-lg font-bold text-slate-900 tracking-tight'>
                  {item.question}
                </h4>
                
                {/* Rotating Indicator Arrow */}
                <motion.span
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                  className="text-rose-900 flex-shrink-0"
                >
                  <ChevronDown className="w-5 h-5 stroke-[2.5]" />
                </motion.span>
              </div>
              
              {/* Expandable Content Container */}
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.p
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="overflow-hidden text-sm md:text-base text-[#5E5C6C] leading-relaxed font-normal mt-3 pt-3 border-t border-rose-50/30"
                  >
                    {item.answer}
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.div>
          )
        })}
      </motion.div>
    </motion.div>
  );
}

export default FAQ;