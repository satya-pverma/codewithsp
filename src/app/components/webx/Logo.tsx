// src/components/Logo.tsx
export default function Logo() {
  return (
    <div className="relative group">
      <span className="
        text-3xl md:text-4xl font-black tracking-tight
        bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500
        bg-clip-text text-transparent
        drop-shadow-[0_0_10px_rgba(168,85,247,0.6)]
        group-hover:drop-shadow-[0_0_25px_rgba(168,85,247,0.9)]
        transition-all duration-500
      ">
        CodeWithSP
      </span>
      {/* Optional subtle underline glow */}
      <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 opacity-70 blur-sm group-hover:opacity-100 transition-opacity" />
    </div>
  );
}