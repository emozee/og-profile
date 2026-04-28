interface ComponentProps {
  isDark: boolean;
}
export function Education({ isDark }: ComponentProps){ 
  const cardClass = `p-8 rounded-[2.5rem] border shadow-sm transition-all duration-500 group ${
    isDark ? "bg-white/5 border-white/10" : "bg-white border-slate-200"
  }`;

  const titleClass = `text-xl font-bold mb-6 transition-all group-hover:translate-x-2 ${
    isDark ? "text-white" : "text-slate-800"
  }`;

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div className={cardClass}>
        <h2 className={titleClass}>Academic Background</h2>
        <p className="text-blue-500 font-bold">Diploma in Electrical Engineering</p>
        <p className={isDark ? "text-slate-300" : "text-slate-600"}>Jigme Namgyel Polytechnic</p>
        <p className="text-slate-500 text-xs mt-1">Royal University of Bhutan | 2015</p>
      </div>

      <div className={cardClass}>
        <h2 className={titleClass}>Professional Development</h2>
        <div className="space-y-4">
          <div>
            <p className={`font-bold text-sm ${isDark ? "text-slate-200" : "text-slate-700"}`}>Google People Management Essentials</p>
            <p className="text-slate-500 text-xs italic">Coursera - Nov 2025</p>
          </div>
          <div>
            <p className={`font-bold text-sm ${isDark ? "text-slate-200" : "text-slate-700"}`}>Finance for Non-Finance Professionals</p>
            <p className="text-slate-500 text-xs italic">May 2025</p>
          </div>
        </div>
      </div>
    </div>
  );
}