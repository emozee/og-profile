interface ComponentProps {
  isDark: boolean;
}
export function Hero({ isDark }: ComponentProps){
  return (
    <section className="flex flex-col md:flex-row items-center gap-10 pt-10">
      {/* Profile Picture Container */}
      <div className={`group relative w-52 h-52 rounded-[2.5rem] overflow-hidden border-2 shadow-2xl transition-all duration-500 hover:scale-105 ${
        isDark ? "border-white/10 hover:border-blue-500/50" : "border-slate-200 hover:border-blue-400"
      }`}>
        <img 
          src="/My CiD Photo.jpg" 
          alt="Nima Yoezer" 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
        />
      </div>

      <div className="flex-1 text-center md:text-left">
        {/* Name: Swaps between white and dark slate */}
        <h1 className={`text-6xl font-black tracking-tight transition-all duration-300 hover:-translate-y-2 hover:text-blue-500 cursor-default inline-block ${
          isDark ? "text-white" : "text-slate-900"
        }`}>
          Nima Yoezer
        </h1>
        
        {/* Job Title: Blue stays vibrant but shifts shade slightly for light mode */}
        <p className={`font-bold text-2xl mt-2 transition-all duration-300 hover:translate-x-4 cursor-default ${
          isDark ? "text-blue-400" : "text-blue-600"
        }`}>
          Assistant Engineer (Electrical)
        </p>
        
        <p className={`font-semibold text-xl transition-all duration-300 hover:translate-x-2 cursor-default ${
          isDark ? "text-slate-400" : "text-slate-500"
        }`}>
          Plant Head - Crushing & Screening
        </p>
        
        {/* Summary Card: Dynamic Background and Border */}
        <p className={`max-w-2xl leading-relaxed mt-4 p-5 rounded-2xl backdrop-blur-md border transition-all duration-500 ${
          isDark 
            ? "text-slate-300 bg-white/5 border-white/10" 
            : "text-slate-700 bg-white border-slate-200 shadow-sm"
        }`}>
          Dynamic and results-oriented engineering professional with over 8 years of experience in mining and industrial plant operations. Currently leading a workforce of 28 employees at State Mining Corporation Limited.
        </p>
      </div>
    </section>
  );
}