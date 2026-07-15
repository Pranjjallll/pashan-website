import { cn } from "@/lib/utils";

function BraceletRing({ bead }: { bead: string }) {
  const items = Array.from({ length: 15 }, (_, index) => {
    const angle = (index / 15) * Math.PI * 2;
    const x = 50 + Math.cos(angle) * 30;
    const y = 56 + Math.sin(angle) * 24;

    return (
      <span
        key={index}
        className="absolute h-5 w-5 rounded-full border border-white/8 shadow-[0_10px_20px_rgba(0,0,0,0.5)]"
        style={{
          left: `${x}%`,
          top: `${y}%`,
          backgroundColor: bead,
          transform: "translate(-50%, -50%)",
        }}
      />
    );
  });

  return <div className="absolute inset-0">{items}</div>;
}

export function LuxuryScene({
  title,
  subtitle,
  metal,
  bead,
  stone,
  surface,
  tall,
  className,
}: {
  title: string;
  subtitle: string;
  metal: string;
  bead: string;
  stone: string;
  surface: string;
  tall?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden border border-[#1b1b1b] bg-[#0b0b0b]",
        tall ? "min-h-[680px]" : "min-h-[420px]",
        className
      )}
    >
      <div className="absolute inset-0 bg-[#050505]" />
      <div
        className="absolute inset-x-[8%] bottom-[12%] top-[50%] border border-white/6"
        style={{ backgroundColor: surface }}
      />
      <div
        className="absolute left-[10%] top-[16%] h-[28%] w-[26%] border border-white/10"
        style={{ backgroundColor: stone }}
      />
      <div className="absolute left-[11.5%] top-[20%] h-[2px] w-[22%] bg-white/10" />
      <div className="absolute left-[11.5%] top-[27%] h-[2px] w-[18%] bg-white/10" />
      <div className="absolute right-[7%] top-[10%] h-[34%] w-[20%] border border-white/6 bg-[#1a1512]" />
      <div className="absolute right-[10%] top-[14%] h-[24%] w-[12%] bg-[#0f0f0f]" />
      <div className="absolute inset-x-[23%] bottom-[23%] top-[31%] rounded-full border border-white/6" />
      <div
        className="absolute inset-x-[26%] bottom-[26%] top-[34%] rounded-full border border-white/5"
        style={{ boxShadow: `0 0 0 1px ${metal}20 inset` }}
      />
      <BraceletRing bead={bead} />
      <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-4 border-t border-white/8 bg-[#0a0a0a]/90 p-5 backdrop-blur-sm">
        <div>
          <div className="text-[10px] uppercase tracking-[0.34em] text-[#c9a15d]">
            {subtitle}
          </div>
          <div className="mt-2 text-sm uppercase tracking-[0.3em] text-[#f5f1e8]">
            {title}
          </div>
        </div>
        <div
          className="h-10 w-10 rounded-full border"
          style={{ borderColor: `${metal}66`, backgroundColor: `${metal}1f` }}
        />
      </div>
      <div className="absolute inset-0 opacity-0 transition duration-700 group-hover:opacity-100">
        <div className="absolute inset-0 border border-[#c9a15d]/30" />
      </div>
    </div>
  );
}
