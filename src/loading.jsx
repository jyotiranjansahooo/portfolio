export default function Loading() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#231042] overflow-hidden">
      
      {/* Animated background orbs */}
      <div className="absolute inset-0">
        <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-[#6D33D0]/30 blur-3xl animate-spin-slow" />
        <div className="absolute top-1/2 -right-32 h-96 w-96 rounded-full bg-[#6D33D0]/20 blur-3xl animate-pulse" />
      </div>

      {/* Main loader */}
      <div className="relative z-10 flex flex-col items-center gap-8">
        
        {/* Rotating ring */}
        <div className="relative flex items-center justify-center">
          <div className="h-32 w-32 sm:h-40 sm:w-40 rounded-full border-4 border-[#6D33D0]/30 animate-spin" />
          <div className="absolute h-24 w-24 sm:h-28 sm:w-28 rounded-full border-4 border-t-[#6D33D0] border-transparent animate-spin-reverse" />
          
          {/* Center icon */}
          <div className="absolute flex items-center justify-center h-16 w-16 sm:h-20 sm:w-20 rounded-full bg-[#6D33D0] text-white shadow-xl animate-pulse">
            <span className="text-xl sm:text-2xl font-bold">🐰</span>
          </div>
        </div>

        {/* Text */}
        <div className="text-center">
          <p className="text-lg sm:text-xl font-semibold text-white tracking-wide">
            Loading jr.sahoo Profile
          </p>
          <p className="text-sm text-white/60 mt-1">
            Preparing your jr. space
          </p>
        </div>

        {/* Progress bar */}
        <div className="w-48 sm:w-64 h-1 bg-white/10 rounded-full overflow-hidden">
          <div className="h-full w-1/3 bg-[#6D33D0] animate-loading-bar" />
        </div>
      </div>

      {/* Tailwind custom animations */}
      <style jsx>{`
        @keyframes loading-bar {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(300%); }
        }
        .animate-loading-bar {
          animation: loading-bar 1.4s infinite ease-in-out;
        }
        .animate-spin-slow {
          animation: spin 18s linear infinite;
        }
        .animate-spin-reverse {
          animation: spin 1.2s linear infinite reverse;
        }
      `}</style>
    </div>
  );
}
