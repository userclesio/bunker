interface StatsCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  color?: "purple" | "cyan" | "green";
}

const colorClasses = {
  purple: "text-neon-purple bg-purple-900/20 border-purple-500/30",
  cyan: "text-neon-cyan bg-cyan-900/20 border-cyan-500/30",
  green: "text-price-green bg-emerald-900/20 border-emerald-500/30",
};

export default function StatsCard({ title, value, icon, color = "purple" }: StatsCardProps) {
  return (
    <div className="bg-bunker-card border border-bunker-border rounded-2xl p-6">
      <div className="flex items-center gap-4">
        <div className={`w-12 h-12 rounded-xl border flex items-center justify-center ${colorClasses[color]}`}>
          {icon}
        </div>
        <div>
          <p className="text-slate-400 text-sm">{title}</p>
          <p className="text-2xl font-bold text-white mt-0.5">{value}</p>
        </div>
      </div>
    </div>
  );
}
