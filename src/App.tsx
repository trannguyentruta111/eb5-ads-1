import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Play, Clock, Globe, Shield, Search, CheckCircle2, History, FileText, AlertTriangle, HelpCircle, ArrowUp, Loader2, Phone, MessageCircle, Menu, X } from 'lucide-react';
import { FadingVideo } from './components/FadingVideo';
import { BlurText } from './components/BlurText';

// Filter benign Framer Motion warnings
const originalError = console.error;
console.error = (...args) => {
  if (args[0]?.includes?.('Framer Motion')) return;
  if (args[0]?.includes?.('ResizeObserver')) return;
  originalError(...args);
};

const FloatingElement = ({ className = "", delay = 0 }: { className?: string, delay?: number }) => (
  <motion.div
    initial={{ y: 0, rotate: 0 }}
    animate={{ 
      y: [0, -20, 0],
      rotate: [0, 5, -5, 0],
      scale: [1, 1.05, 1]
    }}
    transition={{ 
      duration: 6, 
      repeat: Infinity, 
      ease: "easeInOut",
      delay 
    }}
    className={`absolute pointer-events-none z-0 ${className}`}
  >
    <div className="w-full h-full rounded-full bg-gradient-to-br from-white/10 to-transparent blur-2xl opacity-20" />
    <div className="absolute inset-0 bg-white/[0.03] border border-white/10 rounded-full backdrop-blur-3xl" />
  </motion.div>
);

const TiltCard = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-100, 100], [10, -10]);
  const rotateY = useTransform(x, [-100, 100], [-10, 10]);

  const springConfig = { damping: 20, stiffness: 200 };
  const springX = useSpring(rotateX, springConfig);
  const springY = useSpring(rotateY, springConfig);

  function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(event.clientX - centerX);
    y.set(event.clientY - centerY);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      style={{ rotateX: springX, rotateY: springY, transformStyle: "preserve-3d" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`${className}`}
    >
      {children}
    </motion.div>
  );
};

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  const navLinks = [
    { label: 'Vấn đề', id: 'problems' },
    { label: 'Giải pháp', id: 'solutions' },
    { label: 'Tiêu chí', id: 'criteria' },
    { label: 'Lộ trình', id: 'process' },
    { label: 'Hỏi đáp', id: 'faq' }
  ];

  return (
    <>
      <nav className="fixed top-4 left-0 right-0 px-4 sm:px-8 lg:px-16 z-50 flex items-center justify-between pointer-events-none">
        <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="h-10 sm:h-12 pointer-events-auto flex items-center group">
          <img 
            src="https://citizenpathway.org/wp-content/uploads/2023/11/Logo-Citizen-Pathway-1.png" 
            alt="Citizen Pathway Logo" 
            className="h-full w-auto object-contain brightness-0 invert group-hover:scale-105 transition-transform" 
            referrerPolicy="no-referrer"
          />
        </a>
        
        <div className="hidden md:flex items-center liquid-glass rounded-full px-1.5 py-1.5 gap-1 pointer-events-auto">
          {navLinks.map((link) => (
            <a key={link.id} href={`#${link.id}`} className="px-3 py-2 text-xs lg:text-sm font-medium text-white/90 font-body hover:text-white transition-colors">
              {link.label}
            </a>
          ))}
          <a href="#contact" className="bg-white text-black px-4 lg:px-5 py-2 text-xs lg:text-sm font-semibold rounded-full flex items-center gap-2 whitespace-nowrap ml-2">
            Tư vấn ngay <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <button 
          onClick={() => setIsOpen(true)}
          className="md:hidden w-10 h-10 liquid-glass rounded-full flex items-center justify-center text-white pointer-events-auto"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="hidden md:block w-32" /> {/* Spacer to balance logo */}
      </nav>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-md z-[60]"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-[300px] bg-zinc-950 border-l border-white/5 z-[70] p-8 flex flex-col"
            >
              <div className="flex justify-between items-center mb-12">
                <img 
                  src="https://citizenpathway.org/wp-content/uploads/2023/11/Logo-Citizen-Pathway-1.png" 
                  alt="Logo" 
                  className="h-8 w-auto brightness-0 invert" 
                />
                <button 
                  onClick={() => setIsOpen(false)}
                  className="w-10 h-10 liquid-glass rounded-full flex items-center justify-center text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex flex-col gap-6">
                {navLinks.map((link) => (
                  <a 
                    key={link.id} 
                    href={`#${link.id}`} 
                    onClick={() => setIsOpen(false)}
                    className="text-2xl font-heading italic text-white/60 hover:text-white transition-colors text-right"
                  >
                    {link.label}
                  </a>
                ))}
              </div>

              <div className="mt-auto pt-12 border-t border-white/5 space-y-8">
                 <a 
                  href="#contact" 
                  onClick={() => setIsOpen(false)}
                  className="w-full bg-white text-black py-4 rounded-xl font-bold flex items-center justify-center gap-2"
                >
                  Phân tích hồ sơ <ArrowUpRight className="w-4 h-4" />
                </a>
                
                <div className="text-right">
                  <p className="text-[10px] text-white/20 uppercase tracking-[0.2em] mb-2 font-bold">Liên hệ chuyên gia</p>
                  <p className="text-white/60 font-medium">0931 324 888</p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

const Hero = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const contentOpacity = useTransform(scrollYProgress, [0, 0.4, 0.8], [1, 1, 0]);
  const contentScale = useTransform(scrollYProgress, [0, 0.8], [1, 0.98]);
  const contentY = useTransform(scrollYProgress, [0, 0.8], [0, -30]);
  const videoOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.4]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  const entranceTransition = {
    initial: { filter: 'blur(10px)', opacity: 0, y: 20 },
    animate: { filter: 'blur(0px)', opacity: 1, y: 0 },
  };

  return (
    <section ref={containerRef} className="relative min-h-screen lg:h-screen w-full flex flex-col items-center justify-center bg-black overflow-hidden px-4 md:px-0">
      <motion.div style={{ opacity: videoOpacity, scale: bgScale }} className="absolute inset-0 z-0">
        <FloatingElement className="w-64 h-64 md:w-96 md:h-96 top-1/4 -left-48 opacity-20" delay={0} />
        <FloatingElement className="w-[300px] h-[300px] md:w-[500px] md:h-[500px] -bottom-64 -right-32 opacity-15" delay={3} />
        <FadingVideo 
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260418_080021_d598092b-c4c2-4e53-8e46-94cf9064cd50.mp4"
          className="absolute left-1/2 top-0 -translate-x-1/2 object-cover object-top brightness-110"
          style={{ width: "130%", height: "130%" }}
        />
        <div className="absolute inset-x-0 bottom-0 h-[60vh] bg-gradient-to-t from-black via-black/60 to-transparent pointer-events-none z-10" />
      </motion.div>
      
      <motion.div 
        style={{ opacity: contentOpacity, y: contentY }}
        className="relative z-20 flex flex-col items-center text-center px-4 sm:px-8 md:px-12 w-full pt-16"
      >
        <div className="flex flex-col items-center justify-center">
          <motion.div 
            {...entranceTransition} 
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
            className="liquid-glass rounded-full px-1 py-1 pr-3 flex items-center gap-2 mb-6 sm:mb-8"
          >
            <span className="bg-white text-black px-2 sm:px-3 py-1 text-[10px] sm:text-xs font-bold rounded-full">MỚI</span>
            <span className="text-[10px] sm:text-sm text-white/90 font-medium">Dự án TEA Ưu tiên Cho Suất Định Cư 2026</span>
          </motion.div>

          <BlurText 
            text="Đầu tư EB-5 không chỉ là chọn dự án — mà là chọn đúng lộ trình bảo vệ tương lai gia đình"
            className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-heading italic text-white leading-[1.15] md:leading-[1.15] max-w-5xl tracking-tight sm:tracking-[-3px]"
          />

          <motion.p 
            {...entranceTransition} 
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.8 }}
            className="mt-6 md:mt-8 text-xs sm:text-sm md:text-base text-white/80 max-w-3xl font-body font-light leading-snug sm:leading-tight"
          >
            Citizen Pathway đồng hành cùng nhà đầu tư Việt Nam trong việc rà soát hồ sơ, lựa chọn dự án EB-5 phù hợp và xây dựng chiến lược định cư Mỹ theo từng mục tiêu: thời gian, độ tuổi con, nguồn tiền và kế hoạch hoàn vốn.
          </motion.p>

          <motion.div 
            {...entranceTransition} 
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 1.1 }}
            className="flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-6 mt-8 sm:mt-12 w-full sm:w-auto"
          >
            <a href="#contact" className="liquid-glass-strong rounded-full px-8 sm:px-10 py-4 sm:py-5 text-sm sm:text-base font-bold text-white flex items-center justify-center gap-3 hover:bg-white/5 transition-all w-full sm:w-auto shadow-2xl shadow-white/5">
              Đánh giá hồ sơ ngay <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
            </a>
            <a href="#contact" className="flex items-center justify-center gap-2 text-white/60 font-medium hover:text-white transition-colors w-full sm:w-auto group py-2">
              Tư vấn chọn dự án <Play className="w-4 h-4 fill-white/60 group-hover:fill-white" />
            </a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

const SectionContainer = ({ children, className = "", id, bgImage }: { children: React.ReactNode, className?: string, id?: string, bgImage?: string }) => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const springConfig = { stiffness: 60, damping: 25, restDelta: 0.001 };
  
  const yBase = useTransform(scrollYProgress, [0, 1], [120, -120]);
  const y = useSpring(yBase, springConfig);
  
  const bgYBase = useTransform(scrollYProgress, [0, 1], ["-25%", "25%"]);
  const bgY = useSpring(bgYBase, springConfig);
  
  const scaleBase = useTransform(scrollYProgress, [0, 0.5, 1], [1.15, 1, 1.15]);
  const scale = useSpring(scaleBase, springConfig);

  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0]);

  return (
    <motion.section 
      id={id}
      ref={containerRef}
      style={{ opacity }}
      className={`relative min-h-[90vh] flex flex-col justify-center py-24 md:py-32 lg:py-48 px-4 sm:px-8 md:px-16 lg:px-24 bg-black overflow-hidden ${className}`}
    >
      {/* Background Image Layer */}
      {bgImage && (
        <motion.div 
          style={{ y: bgY, scale }}
          className="absolute inset-0 z-0 pointer-events-none opacity-50"
        >
          <img 
            src={bgImage} 
            alt="" 
            className="w-full h-full object-cover brightness-[0.5]" 
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
          <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]" />
        </motion.div>
      )}

      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-white/[0.03] blur-[150px] rounded-full translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-white/[0.02] blur-[120px] rounded-full -translate-x-1/2 translate-y-1/2" />
      </div>

      <motion.div style={{ y }} className="relative z-10 max-w-7xl mx-auto w-full">
        {children}
      </motion.div>
    </motion.section>
  );
};

const Problems = () => {
  return (
    <SectionContainer id="problems" bgImage="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2070&auto=format&fit=crop">
      <div className="text-center mb-16 md:mb-20 relative z-10">
      <motion.span 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-[10px] sm:text-xs font-body text-white/40 mb-4 md:mb-6 block uppercase tracking-[0.3em] font-bold"
      >
        // Những trăn trở của nhà đầu tư
      </motion.span>
      <motion.h2 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="text-3xl sm:text-5xl md:text-7xl font-heading italic text-white mb-6 md:mb-8 max-w-5xl mx-auto leading-[1.15] md:leading-[1.15] tracking-tight"
      >
        Nhà đầu tư EB-5 không thiếu tài chính — <span className="text-white/40">điều khó nhất là biết hồ sơ có đủ "chắc" để đi đến cuối hay không</span>
      </motion.h2>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      <TiltCard className="lg:col-span-5 liquid-glass rounded-[2rem] sm:rounded-[2.5rem] p-8 sm:p-12 relative overflow-hidden group h-full">
        <div className="absolute top-0 right-0 p-8 text-white/5 group-hover:text-white/10 transition-colors">
          <Shield className="w-32 h-32 rotate-12" />
        </div>
        <h3 className="text-2xl sm:text-3xl font-heading italic text-white/60 mb-6 sm:mb-10">Nỗi lo thường trực</h3>
        <ul className="space-y-6 sm:space-y-8">
          {[
            "Không biết dự án nào thực sự đáng tin?",
            "Lo ngại nguồn tiền khó chứng minh?",
            "Sợ con cái quá tuổi theo quy định CSPA?",
            "Không rõ bao lâu mới nhận được thẻ xanh?",
            "Sợ đầu tư xong không lấy lại được vốn?"
          ].map((item, i) => (
            <motion.li 
              key={i} 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex gap-6 text-white/80 font-light text-lg"
            >
              <span className="text-white/20 font-mono text-sm mt-1.5">0{i+1}</span>
              {item}
            </motion.li>
          ))}
        </ul>
      </TiltCard>

      <TiltCard className="lg:col-span-7 liquid-glass-strong rounded-[2rem] sm:rounded-[2.5rem] p-8 sm:p-12 bg-white/[0.02] border border-white/10 shadow-2xl shadow-white/[0.02] h-full">
        <div className="flex flex-col md:flex-row gap-10 md:gap-12 h-full">
          <div className="flex-1">
            <h3 className="text-2xl sm:text-3xl font-heading italic text-white mb-6 sm:mb-10">Điều bạn thực sự cần</h3>
            <div className="space-y-6 sm:space-y-8">
              {[
                { t: "Phân tích rủi ro", d: "Cấu trúc, tiến độ và job creation thực tế." },
                { t: "Chiến lược SOF", d: "Giải trình nguồn tiền thông minh từ đầu." },
                { t: "Timeline tối ưu", d: "Khóa tuổi con và bảo vệ tương lai gia đình." },
                { t: "Cơ chế hoàn vốn", d: "Minh bạch pháp lý và tài sản bảo đảm." }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.15 }}
                  className="flex gap-4"
                >
                  <div className="w-12 h-12 rounded-2xl liquid-glass flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-white font-medium">{item.t}</h4>
                    <p className="text-white/40 text-sm leading-relaxed">{item.d}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="md:w-1/3 flex flex-col justify-end">
             <div className="aspect-[3/4] rounded-3xl overflow-hidden mb-8 shadow-xl relative group/img">
                <img 
                  src="https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=800&auto=format&fit=crop" 
                  alt="3D Security" 
                  className="w-full h-full object-cover grayscale group-hover/img:grayscale-0 group-hover/img:scale-110 transition-all duration-700" 
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-white/5 opacity-0 group-hover/img:opacity-100 mix-blend-overlay transition-opacity" />
             </div>
             <a href="#contact" className="w-full bg-white text-black py-5 rounded-3xl font-bold hover:bg-zinc-200 active:scale-[0.98] transition-all shadow-lg shadow-white/10 uppercase tracking-widest text-xs flex items-center justify-center">
               Rà soát ngay
             </a>
          </div>
        </div>
      </TiltCard>
    </div>
  </SectionContainer>
  );
};


const SearchIntent = () => (
  <SectionContainer id="intent" bgImage="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop">
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
       <div className="absolute -top-24 -left-24 w-96 h-96 bg-white/[0.03] rotate-45 blur-3xl" />
    </div>
    
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-24 items-center">
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <span className="text-[10px] text-white/30 uppercase tracking-[0.5em] font-bold mb-6 block">Insight // Thấu hiểu</span>
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.1 }}
          className="text-3xl sm:text-5xl md:text-7xl font-heading italic text-white leading-[1.15] md:leading-[1.15] mb-8 md:mb-10 tracking-tight"
        >
          EB-5 không chỉ là tìm kiếm — <span className="text-white/30 italic font-light">đó là một quyết định thay đổi thế hệ.</span>
        </motion.h2>
        <p className="text-white/50 text-lg md:text-xl font-light leading-relaxed max-w-xl">
          Chúng tôi lược bỏ những con số lý thuyết để tập trung vào những trăn trở thực sự đằng sau mỗi dự định của gia đình bạn.
        </p>
      </motion.div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative">
        {[
          "Gia đình tôi có phù hợp EB-5 không?",
          "Dự án nào tạo đủ việc làm?",
          "Nên chọn Rural hay TEA thông thường?",
          "Tiền đầu tư được giữ và hoàn thế nào?",
          "Con tôi có nguy cơ quá tuổi không?",
          "Ai theo sát hồ sơ của tôi tận nơi?"
        ].map((q, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 * i }}
          >
            <TiltCard className="h-full">
              <div className="liquid-glass rounded-3xl p-8 flex flex-col gap-4 border border-white/5 group h-full">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                  <Search className="w-5 h-5 text-white/40" />
                </div>
                <p className="text-base text-white/90 font-light leading-tight">{q}</p>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </div>
  </SectionContainer>
);

const CapabilityCard = ({ title, desc, icon, image, index }: { title: string, desc: string, icon: React.ReactNode, image: string, index: number }) => (
  <TiltCard className="h-full">
    <motion.div 
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, delay: index * 0.2, ease: [0.22, 1, 0.36, 1] }}
    className="group relative h-[450px] sm:h-[600px] liquid-glass rounded-[2rem] sm:rounded-[3rem] overflow-hidden p-8 sm:p-10 flex flex-col justify-end border border-white/5"
  >
      <div className="absolute inset-0 z-0">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover opacity-20 group-hover:opacity-40 group-hover:scale-110 transition-all duration-1000" 
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
      </div>
      
      <div className="relative z-10">
        <div className="w-20 h-20 liquid-glass rounded-3xl flex items-center justify-center mb-10 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100 shadow-2xl shadow-white/5">
          <div className="text-white/40 scale-150">{icon}</div>
        </div>
        
        <span className="text-[10px] text-white/40 font-mono mb-4 block translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-150">PILLAR 0{index + 1}</span>
        <h3 className="text-4xl font-heading italic text-white mb-6 leading-none translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-200">{title}</h3>
        <p className="text-white/50 font-light text-lg leading-tight translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-300">{desc}</p>
        
        <div className="mt-10 h-1 w-0 bg-white/20 group-hover:w-full transition-all duration-700 delay-400" />
      </div>
    </motion.div>
  </TiltCard>
);

const Solutions = () => (
  <SectionContainer id="solutions" bgImage="https://images.unsplash.com/photo-1486325212027-8081e485255e?q=80&w=2069&auto=format&fit=crop">
    <div className="text-center mb-16 md:mb-24">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-white/30 uppercase tracking-widest text-[10px] font-bold mb-6 md:mb-8"
      >
        Strategic Advantage // Lợi thế chiến lược
      </motion.p>
      <motion.h2 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.1 }}
        className="text-3xl sm:text-6xl md:text-[6rem] font-heading italic text-white leading-[1.15] md:leading-[1.15] max-w-6xl mx-auto tracking-tighter"
      >
        Lộ trình EB-5 hiệu quả <br className="hidden sm:block"/>
        <span className="text-white/30">không dành cho số đông</span>
      </motion.h2>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {[
        {
          title: "Hồ sơ đủ điều kiện",
          desc: "Đánh giá khả năng chứng minh nguồn tiền chuyên sâu trước khi chuyển vốn. Bảo vệ tài chính tuyệt đối.",
          icon: <FileText className="w-8 h-8" />,
          image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=800&auto=format&fit=crop"
        },
        {
          title: "Dự án phù hợp",
          desc: "Phân tích vị trí, loại TEA và lịch sử pháp lý của dự án thay vì chỉ nhìn qua brochure quảng cáo.",
          icon: <Shield className="w-8 h-8" />,
          image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop"
        },
        {
          title: "Timeline gia đình",
          desc: "Cá nhân hóa lộ trình dựa trên áp lực tuổi con và kế hoạch học tập tại Mỹ của gia đình.",
          icon: <History className="w-8 h-8" />,
          image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=800&auto=format&fit=crop"
        }
      ].map((s, i) => (
        <CapabilityCard key={i} {...s} index={i} />
      ))}
    </div>
    
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      className="mt-24 text-center"
    >
      <a href="#contact" className="liquid-glass-strong rounded-full px-12 py-5 text-white font-bold text-lg hover:bg-white/[0.05] transition-all flex items-center justify-center gap-4 mx-auto group w-fit">
        Nhận lộ trình cá nhân hóa <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
      </a>
    </motion.div>
  </SectionContainer>
);

const Risks = () => (
  <SectionContainer id="risks" className="bg-zinc-950" bgImage="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=2070&auto=format&fit=crop">
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-16">
      <div className="lg:col-span-4">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-heading italic text-white leading-tight mb-8"
        >
          5 điểm rủi ro cần làm rõ trước khi chuyển tiền
        </motion.h2>
        <div className="aspect-square rounded-3xl overflow-hidden liquid-glass">
            <img 
              src="https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?q=80&w=600&auto=format&fit=crop" 
              alt="3D Value" 
              className="w-full h-full object-cover opacity-40 mix-blend-overlay"
              referrerPolicy="no-referrer"
            />
        </div>
      </div>
      <div className="lg:col-span-8 space-y-4">
        {[
          { t: "Nguồn tiền chưa đủ logic", d: "Tiền lương, bất động sản, thừa kế... cần được xâu chuỗi theo tiêu chuẩn khắc nghiệt của USCIS." },
          { t: "Chỉ chọn dự án vì 'Rural'", d: "20% visa là lợi thế, nhưng phải kiểm tra job creation và năng lực chủ đầu tư thực tế." },
          { t: "Bỏ qua vấn đề tuổi con (CSPA)", d: "Gia đình có con gần 21 tuổi cần một chiến lược nộp hồ sơ chính xác đến từng tháng." },
          { t: "Chưa thấu hiểu cơ chế hoàn vốn", d: "Điều kiện hoàn vốn nằm ở đâu trong hồ sơ pháp lý và phụ thuộc vào biến số nào?" },
          { t: "Thiếu đội ngũ theo sát dài hạn", d: "EB-5 là hành trình 5-7 năm, đội ngũ đồng hành tận tâm tại Việt Nam và Mỹ là chìa khóa." }
        ].map((r, i) => (
          <TiltCard key={i}>
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="liquid-glass rounded-3xl p-8 flex items-start gap-8 group hover:bg-white/[0.03] transition-all cursor-default overflow-hidden relative border border-white/5"
            >
              <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <AlertTriangle className="w-5 h-5 text-amber-500/50" />
              </div>
              <span className="text-3xl font-heading italic text-white/10 group-hover:text-white/30 transition-colors">0{i+1}</span>
              <div>
                <h4 className="text-2xl font-heading italic text-white mb-2 group-hover:text-white transition-colors">{r.t}</h4>
                <p className="text-white/40 font-light text-base leading-relaxed">{r.d}</p>
              </div>
            </motion.div>
          </TiltCard>
        ))}
      </div>
    </div>
  </SectionContainer>
);

const ProjectCriteria = () => (
  <SectionContainer id="criteria" bgImage="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop">
    <div className="flex flex-col lg:flex-row gap-24 items-start">
      <div className="lg:w-1/3 lg:sticky lg:top-32">
        <motion.div
           initial={{ opacity: 0, x: -50 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 1 }}
        >
          <span className="text-[10px] text-white/30 uppercase tracking-[0.4em] font-bold mb-6 block">Selection // Tiêu chí</span>
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.1 }}
            className="text-5xl md:text-6xl font-heading italic text-white mb-8 leading-[1.15] md:leading-[1.15] tracking-tight"
          >
            Cách chọn dự án EB-5 <span className="text-white/40">đúng thực tế</span>
          </motion.h2>
          <p className="text-white/50 font-light text-lg mb-10 leading-relaxed">Không có dự án "tốt nhất cho tất cả", chỉ có dự án phù hợp nhất với hồ sơ và khẩu vị rủi ro của bạn.</p>
          <a href="#contact" className="group text-white border-b border-white/20 pb-2 flex items-center gap-3 font-semibold text-lg hover:border-white transition-all w-fit">
            Tôi muốn phân tích dự án <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </a>
        </motion.div>
      </div>
      <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6 relative">
        <div className="absolute inset-0 bg-white/[0.01] blur-3xl rounded-full" />
        {[
          { k: "Loại khu vực", v: "Rural, TEA, hay Infrastructure?", icon: <Globe className="w-5 h-5" /> },
          { k: "Tiến độ dự án", v: "Đã khởi công hay đang giai đoạn nào?", icon: <Clock className="w-5 h-5" /> },
          { k: "Job Creation", v: "Số việc làm dự kiến dư địa bao nhiêu?", icon: <CheckCircle2 className="w-5 h-5" /> },
          { k: "Chủ đầu tư", v: "Năng lực tài chính và uy tín đơn vị?", icon: <Shield className="w-5 h-5" /> },
          { k: "Cấu trúc vốn", v: "EB-5 chiếm vị trí nào trong Capital Stack?", icon: <FileText className="w-5 h-5" /> },
          { k: "Tài sản bảo đảm", v: "Collateral là gì và giá trị bao nhiêu?", icon: <Shield className="w-5 h-5" /> },
          { k: "Kế hoạch hoàn vốn", v: "Nguồn hoàn trả và điều kiện Exit?", icon: <ArrowUpRight className="w-5 h-5" /> }
        ].map((item, i) => (
          <TiltCard key={i}>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              className="liquid-glass rounded-3xl p-8 border border-white/5 transition-all relative overflow-hidden group"
            >
              <div className="absolute -right-4 -bottom-4 text-white/[0.02] group-hover:text-white/[0.05] transition-colors">
                {item.icon}
              </div>
              <span className="text-xs text-white/40 block mb-3 font-mono uppercase tracking-widest">{item.k}</span>
              <p className="text-xl text-white font-medium leading-tight group-hover:text-white transition-colors">{item.v}</p>
            </motion.div>
          </TiltCard>
        ))}
      </div>
    </div>
  </SectionContainer>
);

const SourceOfFunds = () => (
  <SectionContainer className="bg-zinc-950" id="funds" bgImage="https://images.unsplash.com/photo-1559526324-593bc0f3d938?q=80&w=2070&auto=format&fit=crop">
    <FloatingElement className="w-96 h-96 -bottom-48 -left-24 opacity-5" delay={1} />
    <div className="text-center mb-16 md:mb-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <span className="text-[10px] text-white/30 uppercase tracking-[0.5em] font-bold mb-8 block">Finance // Nguồn tiền</span>
        <motion.h2 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-4xl sm:text-5xl md:text-8xl font-heading italic text-white mb-10 leading-[1.15] md:leading-[1.15] tracking-tighter"
        >
          Nguồn tiền — <span className="text-white/20">Sức mạnh quyết định</span>
        </motion.h2>
        <p className="max-w-4xl mx-auto text-white/50 text-xl font-light leading-relaxed">Không nên chờ đến khi đầu tư mới rà soát. Việc minh bạch đường đi dòng tiền là chìa khóa để USCIS phê duyệt hồ sơ một cách tuyệt đối.</p>
      </motion.div>
    </div>
    
    <div className="flex flex-wrap justify-center gap-6 max-w-5xl mx-auto">
      {['Thu nhập từ lương', 'Lợi nhuận kinh doanh', 'Bán bất động sản', 'Tặng cho thân nhân', 'Thừa kế tài sản', 'Chứng khoán/Tiết kiệm', 'Chuyển nhượng cổ phần', 'Tích lũy tiền mặt'].map((source, i) => (
        <motion.div 
          key={i} 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.05, type: "spring" }}
          whileHover={{ scale: 1.1, backgroundColor: "white", color: "black" }}
          className="liquid-glass rounded-full px-10 py-4 text-white text-lg font-medium cursor-pointer transition-all duration-300"
        >
          {source}
        </motion.div>
      ))}
    </div>

    <div className="mt-24 text-center">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        className="max-w-3xl mx-auto p-12 rounded-[3.5rem] bg-white/[0.01] border border-white/10 relative overflow-hidden group hover:border-white/20 transition-all"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/[0.05] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <p className="text-amber-200/40 text-xl font-heading italic mb-10 leading-relaxed">"Có tiền là chưa đủ, EB-5 đòi hỏi sự chứng minh logic của dòng tiền từ điểm khởi đầu."</p>
        <a href="#contact" className="bg-white text-black px-12 py-5 rounded-full font-bold text-xl hover:scale-105 transition-all shadow-2xl shadow-white/10 inline-block">
          Rà soát nguồn tiền ngay
        </a>
      </motion.div>
    </div>
  </SectionContainer>
);

const TimelineSection = () => (
  <SectionContainer id="timeline" bgImage="https://images.unsplash.com/photo-1501139083538-0139583c060f?q=80&w=2070&auto=format&fit=crop">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-24 items-center">
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <span className="text-[10px] text-white/30 uppercase tracking-[0.4em] font-bold mb-8 block">Process // Tiến độ</span>
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.1 }}
          className="text-6xl font-heading italic text-white leading-[1.15] mb-10 tracking-tight"
        >
          Timeline EB-5 <br/><span className="text-white/30 italic font-light">không có con số chung</span>
        </motion.h2>
        <p className="text-white/50 text-xl font-light mb-12 leading-relaxed">Tốc độ phụ thuộc vào loại dự án, quốc tịch và chiến lược nộp hồ sơ của cá nhân bạn.</p>
        
        <div className="space-y-10">
          {[
            { t: "Ở Việt Nam", d: "Lộ trình I-526E → NVC → Phỏng vấn lãnh sự" },
            { t: "Ở Mỹ (Visa F1/H1B)", d: "Cơ hội nộp hồ sơ xin điều chỉnh tình trạng I-485" },
            { t: "Con gần 21 tuổi", d: "Chiến lược khóa tuổi CSPA tối ưu khả năng bảo vệ" },
            { t: "Ưu tiên Rural", d: "Nhóm Rural được ưu đãi xử lý hồ sơ nhanh hơn" }
          ].map((item, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex gap-6 items-start group"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-white/40 mt-3 group-hover:bg-white group-hover:scale-150 transition-all shrink-0" />
              <div>
                <span className="text-2xl font-heading italic text-white/80 block group-hover:text-white transition-colors">{item.t}</span>
                <span className="text-lg text-white/40 font-light mt-1 block">{item.d}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <TiltCard className="h-full">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="liquid-glass rounded-[4rem] p-16 flex flex-col justify-center text-center relative overflow-hidden aspect-square lg:aspect-auto border border-white/5 h-full"
        >
          <div className="absolute inset-0 z-0">
             <img 
               src="https://images.unsplash.com/photo-1501139083538-0139583c060f?q=80&w=800&auto=format&fit=crop" 
               alt="3D Time" 
               className="w-full h-full object-cover opacity-10 blur-sm"
               referrerPolicy="no-referrer"
             />
          </div>
          <div className="relative z-10">
            <Clock className="w-20 h-20 text-white/10 mx-auto mb-10" />
            <h3 className="text-4xl font-heading italic text-white mb-8 tracking-tight">Tính toán timeline <br/>cho gia đình bạn</h3>
            <p className="text-white/50 mb-12 font-light text-xl">Chúng tôi phân tích dựa trên dữ liệu thật của USCIS và Visa Bulletin mới nhất hàng tháng.</p>
            <a href="#contact" className="bg-white text-black py-6 px-12 rounded-full font-bold text-2xl hover:bg-zinc-200 active:scale-[0.98] transition-all shadow-2xl shadow-white/10 inline-block">
              Tính timeline ngay
            </a>
          </div>
        </motion.div>
      </TiltCard>
    </div>
  </SectionContainer>
);

const CaseScenarios = () => (
  <SectionContainer className="bg-zinc-950" id="cases" bgImage="https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=2070&auto=format&fit=crop">
    <div className="text-center mb-16 md:mb-24">
      <motion.h2 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="text-3xl sm:text-5xl md:text-7xl font-heading italic text-white tracking-tight"
      >
        Tại sao gia đình bạn <span className="text-white/30">chọn EB-5?</span>
      </motion.h2>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {[
        { title: "Con đang học tại Mỹ", desc: "Nỗi lo con quá tuổi hoặc visa du học không ổn định. Lộ trình tập trung vào khóa tuổi CSPA và I-485 để ở lại Mỹ hợp pháp ngay khi nộp đơn." },
        { title: "Chủ doanh nghiệp thành đạt", desc: "Tài chính sẵn có nhưng lịch sử nguồn tiền phức tạp qua nhiều năm. Tập trung vào rà soát chứng từ nguồn tiền (SOF) đa dạng." },
        { title: "Ưu tiên an toàn vốn", desc: "Lo lắng về rủi ro dự án. Tập trung vào phân tích Capital Stack, tài sản bảo đảm và lịch sử hoàn vốn của đơn vị phát triển." },
        { title: "Muốn đi định cư nhanh", desc: "Không muốn chờ đợi backlog nhiều năm. Tập trung vào các suất Rural dành riêng 20% visa set-aside được ưu tiên xử lý." }
      ].map((caseItem, i) => (
        <motion.div
           key={i}
           initial={{ opacity: 0, scale: 0.9 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           transition={{ duration: 0.7, delay: i * 0.15, ease: "easeOut" }}
        >
          <TiltCard className="h-full">
            <div className="liquid-glass rounded-[3rem] p-12 border border-white/5 transition-all group h-full">
              <h4 className="text-3xl font-heading italic text-white mb-6 tracking-tight group-hover:text-white transition-colors">{caseItem.title}</h4>
              <p className="text-white/40 text-lg font-light leading-relaxed group-hover:text-white/70 transition-colors">{caseItem.desc}</p>
            </div>
          </TiltCard>
        </motion.div>
      ))}
    </div>
  </SectionContainer>
);

const Process = () => (
  <SectionContainer id="process" bgImage="https://images.unsplash.com/photo-1542744173-05336fcc7ad4?q=80&w=2070&auto=format&fit=crop">
    <div className="text-center mb-16 md:mb-24">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <span className="text-[10px] text-white/30 uppercase tracking-[0.5em] font-bold mb-4 md:mb-8 block">Execution // Thực thi</span>
        <h2 className="text-4xl sm:text-6xl md:text-8xl font-heading italic text-white tracking-tighter">Quy trình <span className="text-white/30 italic font-light">chuẩn xác</span></h2>
      </motion.div>
    </div>
    
    <div className="relative">
      <div className="hidden lg:block absolute top-[2.5rem] left-0 right-0 h-px bg-white/10 z-0" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
        {[
          { s: "BƯỚC 1", t: "Đánh giá sơ bộ", d: "Xác định mục tiêu con cái, tài chính và timeline gia đình." },
          { s: "BƯỚC 2", t: "Rà soát nguồn tiền", d: "Kiểm tra tính khả thi của SOF trước khi bắt đầu chuyển vốn." },
          { s: "BƯỚC 3", t: "Chọn dự án", d: "So sánh các dự án theo khẩu vị rủi ro và mục tiêu định cư." },
          { s: "BƯỚC 4", t: "Nộp I-526E", d: "Phối hợp cùng luật sư di trú chuẩn bị bộ hồ sơ hoàn chỉnh." }
        ].map((step, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: i * 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <TiltCard className="h-full">
              <div className="relative z-10 group h-full">
                <div className="w-20 h-20 rounded-3xl bg-white text-black flex items-center justify-center font-bold mb-10 mx-auto lg:mx-0 shadow-2xl shadow-white/20 group-hover:rotate-12 transition-transform">
                  <span className="text-3xl font-heading italic">{i+1}</span>
                </div>
                <span className="text-[10px] text-white/30 block mb-3 font-mono tracking-widest">{step.s}</span>
                <h4 className="text-2xl font-heading italic text-white mb-4 tracking-tight group-hover:text-white transition-colors">{step.t}</h4>
                <p className="text-lg text-white/40 font-light leading-snug group-hover:text-white/60 transition-colors">{step.d}</p>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </div>
  </SectionContainer>
);

const FAQSection = () => (
  <SectionContainer className="bg-zinc-950" id="faq" bgImage="https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=2074&auto=format&fit=crop">
    <div className="max-w-5xl mx-auto">
      <div className="text-center mb-16 md:mb-24">
        <motion.h2 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-5xl md:text-7xl font-heading italic text-white tracking-tight"
        >
          Hỏi đáp cùng <span className="text-white/30">chuyên gia</span>
        </motion.h2>
      </div>
      <div className="grid grid-cols-1 gap-6">
        {[
          { q: "Nguồn tiền của tôi rất phức tạp có làm được không?", a: "Hoàn toàn có thể. Mỗi nguồn tiền đều có cách giải trình riêng (vay, thặng dư doanh nghiệp, tích lũy...), quan trọng là dựng được timeline tài sản logic." },
          { q: "Dự án Rural có thực sự nhanh hơn không?", a: "Có, vì được USCIS phân bổ suất visa riêng và ưu tiên xét duyệt I-526E theo luật mới (RIA 2022)." },
          { q: "Con tôi gần 21 tuổi có kịp nộp hồ sơ không?", a: "Chúng tôi cần rà soát ngày sinh và timeline dự án để áp dụng CSPA bảo vệ tuổi con ngay lập tức." },
          { q: "Khi nào tôi có thể rút vốn đầu tư?", a: "Lịch hoàn vốn tùy thuộc vào thỏa thuận của dự án, thường sau 5-7 năm khi dự án hoàn thành các mốc quan trọng và xóa điều kiện thẻ xanh I-829." }
        ].map((faq, i) => (
          <TiltCard key={i}>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="liquid-glass rounded-3xl p-10 hover:bg-white/[0.04] transition-all cursor-pointer group border border-white/5"
            >
              <h4 className="text-2xl font-heading italic text-white flex items-center gap-6 mb-6">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-white/10 transition-colors">
                  <HelpCircle className="w-6 h-6 text-white/40" />
                </div>
                {faq.q}
              </h4>
              <p className="text-white/40 text-lg font-light pl-16 leading-relaxed group-hover:text-white/70 transition-colors">{faq.a}</p>
            </motion.div>
          </TiltCard>
        ))}
      </div>
    </div>
  </SectionContainer>
);

const ContactSection = () => {
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isSubmitted, setIsSubmitted] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    
    try {
      // Simulate API call
      await new Promise((resolve, reject) => {
        setTimeout(() => {
          // Simulate random failure for demo
          if (Math.random() > 0.1) {
            resolve(true);
          } else {
            reject(new Error("Lỗi kết nối máy chủ. Vui lòng thử lại sau."));
          }
        }, 2000);
      });
      
      setIsSubmitting(false);
      setIsSubmitted(true);
    } catch (err) {
      setIsSubmitting(false);
      setError(err instanceof Error ? err.message : "Đã có lỗi xảy ra. Vui lòng thử lại.");
    }
  };

  return (
    <SectionContainer id="contact" className="bg-zinc-950" bgImage="https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=2070&auto=format&fit=crop">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-[10px] text-white/30 uppercase tracking-[0.6em] font-bold mb-8 block">Connect // Kết nối</span>
          <h2 className="text-4xl md:text-7xl font-heading italic text-white mb-10 leading-[1.15] tracking-tight">
            Bắt đầu hành trình <br/><span className="text-white/30">định cư của bạn</span>
          </h2>
          <p className="text-white/50 text-xl font-light mb-12 leading-relaxed">
            Đội ngũ chuyên gia của chúng tôi sẵn sàng lắng nghe và thiết kế lộ trình EB-5 tối ưu nhất cho gia đình bạn.
          </p>
          
          <div className="space-y-10">
            {[
              { t: "Văn phòng Việt Nam", d: "Tầng 12, Bitexco Financial Tower, Quận 1, TP.HCM" },
              { t: "Hotline ưu tiên", d: "0934 788 777 (24/7 Support)" },
              { t: "Email tư vấn", d: "info@citizenpathway.org" }
            ].map((item, i) => (
              <div key={i} className="flex gap-6 group">
                <div className="w-px h-12 bg-white/10 group-hover:bg-white/40 transition-colors" />
                <div>
                  <span className="text-xs text-white/30 block mb-2 font-mono uppercase tracking-widest">{item.t}</span>
                  <span className="text-lg text-white font-medium">{item.d}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="liquid-glass-strong rounded-[3rem] p-8 md:p-12 border border-white/10 shadow-2xl relative overflow-hidden min-h-[600px] flex flex-col justify-center"
        >
          <div className="absolute inset-0 bg-white/[0.01] pointer-events-none" />
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.form 
                key="contact-form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="relative z-10 space-y-6" 
                onSubmit={handleSubmit}
              >
                {error && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 text-red-400 text-sm flex items-center gap-3"
                  >
                    <AlertTriangle className="w-5 h-5 shrink-0" />
                    <p>{error}</p>
                  </motion.div>
                )}
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] text-white/40 uppercase tracking-widest font-bold ml-4">Họ và tên</label>
                    <input required type="text" placeholder="Nguyễn Văn A" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-white/40 transition-all font-body" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] text-white/40 uppercase tracking-widest font-bold ml-4">Số điện thoại</label>
                    <input required type="tel" placeholder="090 123 4567" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-white/40 transition-all font-body" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] text-white/40 uppercase tracking-widest font-bold ml-4">Email</label>
                  <input required type="email" placeholder="email@example.com" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-white/40 transition-all font-body" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] text-white/40 uppercase tracking-widest font-bold ml-4">Bạn quan tâm đến</label>
                  <select className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-white/40 transition-all font-body appearance-none">
                    <option className="bg-zinc-900">Rà soát nguồn tiền (SOF)</option>
                    <option className="bg-zinc-900">Tìm kiếm dự án Rural</option>
                    <option className="bg-zinc-900">Chiến lược khóa tuổi con</option>
                    <option className="bg-zinc-900">Tư vấn tổng quan EB-5</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] text-white/40 uppercase tracking-widest font-bold ml-4">Lời nhắn (Tùy chọn)</label>
                  <textarea placeholder="Chia sẻ thêm về mục tiêu của bạn..." rows={4} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-white/40 transition-all font-body resize-none" />
                </div>
                <button 
                  disabled={isSubmitting}
                  className="w-full bg-white text-black py-6 rounded-2xl font-bold text-xl hover:scale-[1.02] active:scale-[0.98] transition-all shadow-2xl shadow-white/10 uppercase tracking-widest flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <Loader2 className="w-6 h-6 animate-spin" />
                  ) : (
                    "Gửi yêu cầu tư vấn"
                  )}
                </button>
                <p className="text-center text-white/20 text-[10px] font-medium uppercase tracking-[0.2em] pt-4">Chúng tôi cam kết bảo mật thông tin hồ sơ của bạn</p>
              </motion.form>
            ) : (
              <motion.div 
                key="success-message"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center space-y-8"
              >
                <div className="w-24 h-24 rounded-full bg-white text-black flex items-center justify-center mx-auto shadow-2xl shadow-white/20">
                  <CheckCircle2 className="w-12 h-12" />
                </div>
                <div className="space-y-4">
                  <h3 className="text-4xl font-heading italic text-white tracking-tight">Cảm ơn bạn!</h3>
                  <p className="text-white/50 text-xl font-light leading-relaxed max-w-sm mx-auto">
                    Yêu cầu của bạn đã được tiếp nhận. Chuyên viên của Citizen Pathway sẽ liên hệ với bạn trong vòng 24 giờ tới.
                  </p>
                </div>
                <button 
                  onClick={() => setIsSubmitted(false)}
                  className="text-white/40 hover:text-white transition-colors text-sm font-medium border-b border-white/10 pb-1"
                >
                  Gửi yêu cầu khác
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </SectionContainer>
  );
};

const FinalCTA = () => (
  <SectionContainer id="cta" className="min-h-screen flex flex-col items-center justify-center text-center relative overflow-hidden" bgImage="https://images.unsplash.com/photo-1449156001935-d259fa1d5670?q=80&w=2070&auto=format&fit=crop">
    <FloatingElement className="w-[600px] h-[600px] -top-96 -left-48 opacity-10" delay={0} />
    <FloatingElement className="w-[400px] h-[400px] bottom-0 -right-48 opacity-5" delay={4} />
    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-zinc-900 to-black opacity-50" />
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="liquid-glass rounded-[2rem] sm:rounded-[4rem] p-8 md:p-32 max-w-6xl w-full relative overflow-hidden border border-white/10 shadow-2xl shadow-white/5"
    >
      <div className="absolute inset-0 bg-white/[0.01] pointer-events-none" />
      <div className="relative z-10">
        <span className="text-[10px] text-white/30 uppercase tracking-[0.6em] font-bold mb-6 md:mb-10 block">Ready to start // Sẵn sàng khởi đầu</span>
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-3xl sm:text-5xl md:text-[7rem] font-heading italic text-white mb-8 md:mb-12 leading-[1.15] md:leading-[1.15] tracking-tighter"
        >
          Trước khi đầu tư <br className="hidden sm:block"/>800.000 USD, <br className="hidden sm:block"/>
          <span className="text-white/30">hãy có một lộ trình đủ rõ</span>
        </motion.h2>
        <p className="text-white/50 text-lg md:text-2xl font-light mb-10 md:mb-16 max-w-4xl mx-auto leading-relaxed italic">
          Đăng ký một buổi rà soát miễn phí 1:1 cùng chuyên viên Citizen Pathway để thấu hiểu cơ hội và lộ trình bảo vệ gia đình bạn.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-8 items-center">
          <a href="#contact" className="w-full sm:w-auto bg-white text-black px-8 md:px-20 py-4 md:py-7 rounded-full font-bold text-lg md:text-2xl hover:scale-105 active:scale-[0.95] transition-all shadow-2xl shadow-white/20 flex items-center justify-center">
            Đăng ký rà soát hồ sơ
          </a>
          <a href="#contact" className="w-full sm:w-auto liquid-glass rounded-full px-8 md:px-20 py-4 md:py-7 text-white font-bold text-base md:text-xl hover:bg-white/10 transition-all border border-white/10 flex items-center justify-center">
            Nhận Checklist
          </a>
        </div>
        <div className="mt-20 flex flex-col items-center gap-4 opacity-30 group cursor-default">
           <Shield className="w-8 h-8 group-hover:scale-110 transition-transform" />
           <p className="text-xs italic font-body">
            Thông tin khách hàng được bảo mật tuyệt đối theo quy chuẩn quốc tế.
          </p>
        </div>
      </div>
    </motion.div>
  </SectionContainer>
);

const FloatingActions = () => {
  const [isVisible, setIsVisible] = React.useState(false);
  const { scrollY, scrollYProgress } = useScroll();

  React.useEffect(() => {
    return scrollY.on("change", (latest) => {
      setIsVisible(latest > 400);
    });
  }, [scrollY]);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const actions = [
    { 
      icon: <Phone className="w-5 h-5 sm:w-6 sm:h-6" />, 
      label: "Gọi tư vấn", 
      href: "tel:0931324888", 
      color: "bg-white text-black" 
    },
    { 
      icon: <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6" />, 
      label: "Chat ngay", 
      href: "#contact", 
      color: "bg-white text-black" 
    }
  ];

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-8 sm:right-8 z-[110] flex flex-col gap-3 sm:gap-4 items-center">
      {actions.map((action, i) => (
        <motion.a
          key={i}
          href={action.href}
          initial={{ opacity: 0, scale: 0.5, x: 20 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ delay: i * 0.1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className={`group relative w-12 h-12 sm:w-14 h-14 ${action.color} rounded-full flex items-center justify-center shadow-[0_10px_30px_rgba(255,255,255,0.1)] sm:shadow-[0_20px_50px_rgba(255,255,255,0.2)] transition-all cursor-pointer`}
          aria-label={action.label}
        >
          {action.icon}
          <div className="absolute right-full mr-4 px-4 py-2 bg-white text-black text-[10px] font-bold uppercase tracking-[0.2em] rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap translate-x-2 group-hover:translate-x-0 shadow-xl border border-black/5">
            {action.label}
          </div>
        </motion.a>
      ))}

      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
          >
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={scrollToTop}
              className="group relative w-12 h-12 sm:w-14 h-14 bg-white text-black rounded-full flex items-center justify-center shadow-[0_10px_30px_rgba(255,255,255,0.15)] sm:shadow-[0_20px_50px_rgba(255,255,255,0.3)] transition-all cursor-pointer"
              aria-label="Back to top"
            >
              {/* Progress Ring */}
              <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none">
                <motion.circle
                  cx="24"
                  cy="24"
                  r="22"
                  className="sm:hidden"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeDasharray="1"
                  style={{ pathLength: scrollYProgress, opacity: 0.2 }}
                />
                <motion.circle
                  cx="24"
                  cy="24"
                  r="22"
                  className="sm:hidden"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  pathLength="1"
                  strokeDasharray="1"
                  style={{ pathLength: scrollYProgress }}
                />
                <motion.circle
                  cx="28"
                  cy="28"
                  r="26"
                  className="hidden sm:block"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeDasharray="1"
                  style={{ pathLength: scrollYProgress, opacity: 0.2 }}
                />
                <motion.circle
                  cx="28"
                  cy="28"
                  r="26"
                  className="hidden sm:block"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  pathLength="1"
                  strokeDasharray="1"
                  style={{ pathLength: scrollYProgress }}
                />
              </svg>
              
              <ArrowUp className="w-5 h-5 sm:w-6 sm:h-6 transition-transform group-hover:-translate-y-1 relative z-10" />
              
              <div className="absolute right-full mr-4 px-4 py-2 bg-white text-black text-[10px] font-bold uppercase tracking-[0.2em] rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap translate-x-2 group-hover:translate-x-0 shadow-xl border border-black/5">
                Về đầu trang
              </div>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[3px] bg-white z-[110] origin-left shadow-[0_0_10px_rgba(255,255,255,0.3)]"
      style={{ scaleX }}
    />
  );
};

export default function App() {
  return (
    <main className="bg-black text-white font-body selection:bg-white selection:text-black">
      <ScrollProgress />
      <FloatingActions />
      <Navbar />
      <Hero />
      <div className="relative -mt-32 z-20"> {/* Pull up first section to bridge transition */}
        <Problems />
      </div>
      <SearchIntent />
      <Solutions />
      <Risks />
      <ProjectCriteria />
      <SourceOfFunds />
      <TimelineSection />
      <CaseScenarios />
      <Process />
      <FAQSection />
      <ContactSection />
      <FinalCTA />
      
      <footer className="py-24 px-8 text-center text-white/50 text-sm border-t border-white/5 bg-black">
        <div className="max-w-7xl mx-auto flex flex-col items-center gap-10">
          <img 
            src="https://citizenpathway.org/wp-content/uploads/2023/11/Logo-Citizen-Pathway-1.png" 
            alt="Citizen Pathway Logo" 
            className="h-12 w-auto object-contain brightness-0 invert opacity-40" 
            referrerPolicy="no-referrer"
          />
          <div className="flex flex-wrap justify-center gap-12 text-white/60 font-medium uppercase tracking-[0.2em] text-[10px]">
            <a href="#problems" className="hover:text-white transition-colors">Vấn đề</a>
            <a href="#solutions" className="hover:text-white transition-colors">Giải pháp</a>
            <a href="#criteria" className="hover:text-white transition-colors">Tiêu chí</a>
            <a href="#process" className="hover:text-white transition-colors">Lộ trình</a>
            <a href="#contact" className="hover:text-white transition-colors">Liên hệ</a>
          </div>
          <div className="w-12 h-px bg-white/20" />
          <p className="max-w-2xl mx-auto leading-relaxed uppercase tracking-widest text-[10px] text-white/50">
            &copy; {new Date().getFullYear()} Citizen Pathway EB-5 Advisory. All rights reserved. <br/>
            Professional & Trusted investment immigration services in Vietnam.
          </p>
          <div className="max-w-4xl mx-auto mt-8 p-8 border border-white/5 rounded-2xl bg-white/[0.02]">
            <p className="text-[10px] text-white/30 leading-relaxed text-justify font-light select-none">
              [DISCLAIMER: Tài liệu tổng quan này không phải là lời chào bán hay lời mời mua bất kỳ loại chứng khoán nào. Nội dung có thể bao gồm các tuyên bố hướng tới tương lai, chỉ mang tính tóm tắt ngắn gọn và không đầy đủ, được cung cấp chỉ nhằm mục đích thông tin, có thể thay đổi mà không cần thông báo, và không nên được coi là đủ cơ sở để đánh giá bất kỳ khoản đầu tư nào. Bất kỳ chứng khoán nào có thể được chào bán sẽ chỉ được thực hiện thông qua bản ghi nhớ chào bán riêng tư (Private Placement Memorandum) và các tài liệu pháp lý chính thức khác, tuân thủ theo các quy định pháp luật về chứng khoán hiện hành.]
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
