import type { CursorLngLat } from '@/features/map/types';

interface MapCoordinateBarProps {
  cursorLngLat: CursorLngLat;
}

// Kotak lintang/bujur posisi kursor di pojok kanan bawah (disembunyikan di layar < 640 px, yaitu ponsel).
export default function MapCoordinateBar({ cursorLngLat }: MapCoordinateBarProps) {
  return (
    <div className="absolute bottom-12 right-[56px] z-40 bg-white/95 backdrop-blur-md rounded-xl p-3 shadow-lg border border-slate-200 hidden sm:flex gap-4">
      <div className="flex flex-col">
        <span className="text-[9px] text-slate-400 font-bold uppercase tracking-widest font-mono">Lintang</span>
        <span className="text-xs font-bold text-slate-700 w-[65px]">{cursorLngLat.lat.toFixed(5)}</span>
      </div>
      <div className="flex flex-col">
        <span className="text-[9px] text-slate-400 font-bold uppercase tracking-widest font-mono">Bujur</span>
        <span className="text-xs font-bold text-slate-700 w-[65px]">{cursorLngLat.lng.toFixed(5)}</span>
      </div>
    </div>
  );
}
