interface BadgeProps {
  children: React.ReactNode;
  variant?: "purple" | "cyan" | "green" | "gray";
}

const variantClasses = {
  purple: "bg-purple-900/40 text-purple-300 border-purple-500/30",
  cyan: "bg-cyan-900/40 text-cyan-300 border-cyan-500/30",
  green: "bg-emerald-900/40 text-emerald-300 border-emerald-500/30",
  gray: "bg-slate-800/60 text-slate-400 border-slate-600/30",
};

export default function Badge({ children, variant = "purple" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${variantClasses[variant]}`}
    >
      {children}
    </span>
  );
}
