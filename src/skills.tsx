const skills = [
  "Team Leadership & Workforce Supervision",
  "Plant Operations & Performance Monitoring",
  "Strategic Maintenance Planning",
  "Store & Inventory Management",
  "Safety & Compliance Management",
  "Problem Solving & Decision Making"
];

interface ComponentProps {
  isDark: boolean;
}

export function Skills({ isDark }: ComponentProps) {
  return (
    <section className={`p-8 rounded-[2.5rem] border shadow-sm transition-all duration-500 ${
      isDark ? "bg-white/5 border-white/10" : "bg-white border-slate-200"
    }`}>
      <h2 className={`text-2xl font-bold mb-8 flex items-center gap-3 transition-colors ${
        isDark ? "text-white" : "text-slate-800"
      }`}>
        <span className="w-2 h-8 bg-blue-500 rounded-full" />
        Leadership Competencies
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {skills.map((s, index) => (
          <div key={index} className={`flex items-center gap-3 p-4 rounded-xl border transition-all hover:-translate-y-1 ${
            isDark 
              ? "bg-slate-800/30 border-white/5 text-slate-200 hover:bg-slate-800/50" 
              : "bg-slate-50 border-slate-100 text-slate-700 hover:bg-white hover:shadow-md"
          }`}>
            <div className="w-2 h-2 rounded-full bg-blue-500" />
            <span className="font-medium">{s}</span>
          </div>
        ))}
      </div>
    </section>
  );
}