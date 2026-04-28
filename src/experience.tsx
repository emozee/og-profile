interface ComponentProps {
  isDark: boolean;
}
export function Experience({ isDark }: ComponentProps) {
  return (
    <section className={`p-8 rounded-[2.5rem] border shadow-sm transition-all duration-500 ${
      isDark ? "bg-white/5 border-white/10" : "bg-white border-slate-200"
    }`}>
      <h2 className={`text-2xl font-bold mb-8 flex items-center gap-3 transition-colors ${
        isDark ? "text-white" : "text-slate-800"
      }`}>
        <span className="w-2 h-8 bg-blue-500 rounded-full" />
        Professional Experience
      </h2>
      
      <div className="space-y-12">
        {/* Assistant Engineer Role */}
        <div className={`relative pl-8 border-l-2 group ${isDark ? "border-blue-500/30" : "border-blue-100"}`}>
          <div className={`absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-blue-500 border-4 transition-transform group-hover:scale-150 ${
            isDark ? "border-[#0f172a]" : "border-white"
          }`} />
          
          <h3 className={`text-2xl font-bold transition-all ${isDark ? "text-white" : "text-slate-800"}`}>
            Assistant Engineer (Electrical)
          </h3>
          <p className="text-blue-500 font-bold">State Mining Corporation Limited (SMCL)</p>
          <p className="text-slate-500 text-sm italic mb-4">October 2020 - Present</p>
          
          <ul className={`text-sm space-y-2 p-4 rounded-xl border transition-all ${
            isDark ? "bg-white/5 border-transparent text-slate-300" : "bg-slate-50 border-slate-100 text-slate-600"
          }`}>
            <li>• Head of Crushing & Screening Plant (250 MT capacity).</li>
            <li>• Supervise and coordinate operators, technicians, and support staff.</li>
            <li>• Oversee maintenance of motors, transformers, and distribution systems.</li>
          </ul>
        </div>

        {/* Junior Engineer Role */}
        <div className={`relative pl-8 border-l-2 group ${isDark ? "border-slate-700" : "border-slate-100"}`}>
          <div className={`absolute -left-[9px] top-0 w-4 h-4 rounded-full border-4 transition-transform group-hover:scale-150 ${
            isDark ? "bg-slate-700 border-[#0f172a]" : "bg-slate-300 border-white"
          }`} />
          
          <h3 className={`text-xl font-bold ${isDark ? "text-slate-200" : "text-slate-700"}`}>
            Junior Engineer (Electrical)
          </h3>
          <p className={isDark ? "text-slate-400 font-bold" : "text-slate-600 font-bold"}>Jigme Mining Corporation Limited (JMCL)</p>
          <p className="text-slate-500 text-sm italic">2016 - 2020</p>
        </div>
      </div>
    </section>
  );
}