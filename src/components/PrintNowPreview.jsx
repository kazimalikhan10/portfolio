import { motion } from "framer-motion";
import {
  CheckCircle2,
  CreditCard,
  FileText,
  Printer,
  QrCode,
  Store,
} from "lucide-react";

export default function PrintNowPreview({ compact = false }) {
  const copies = Array.from({ length: 6 });

  return (
    <div
      className="w-full h-full bg-[#FAF7F0] text-[#121417] flex flex-col overflow-hidden select-none"
      role="img"
      aria-label="PrintNow mobile-first QR web printing interface preview showing A4 photo sheet imposition, Razorpay checkout, and live tracking"
    >
      {/* Mini App Header */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-white border-b border-[#E6E0D3] shrink-0">
        <div className="flex items-center gap-2">
          <span className="w-6 h-6 rounded-lg bg-[#121417] text-white flex items-center justify-center">
            <Printer size={13} />
          </span>
          <span className="font-display font-extrabold text-[13px] tracking-tight">
            PrintNow
          </span>
          <span className="hidden sm:inline-flex items-center gap-1 bg-[#FFF1E5] text-[#C85600] px-2 py-0.5 rounded-full text-[9px] font-extrabold">
            <QrCode size={9} />
            No app needed
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#00AE38] animate-pulse" />
          <span className="text-[10px] font-bold text-[#4B525C]">
            Shop Open
          </span>
        </div>
      </div>

      {/* Main Split Stage */}
      <div
        className={`flex-1 grid grid-cols-12 gap-3 ${
          compact ? "p-3" : "p-3.5 sm:p-4"
        } min-h-0`}
      >
        {/* Left: Client-side 300 DPI A4 Sheet Imposition */}
        <div className="col-span-7 bg-white border border-[#E6E0D3] rounded-2xl p-2.5 sm:p-3 flex flex-col min-h-0 shadow-sm">
          <div className="flex items-center justify-between gap-2 mb-2 shrink-0">
            <div className="flex items-center gap-1.5 min-w-0">
              <FileText size={11} className="text-[#FF7300] shrink-0" />
              <span className="text-[10px] font-extrabold truncate">
                A4 Photo Sheet
              </span>
            </div>
            <span className="bg-[#121417] text-white text-[8px] font-extrabold px-2 py-0.5 rounded-full shrink-0">
              300 DPI • 6-up
            </span>
          </div>

          {/* Crisp A4 Canvas Sheet with 6 Photo Copies */}
          <div className="flex-1 bg-[#F5F2EA] rounded-xl p-2 border border-dashed border-[#C9C1B0] grid grid-cols-3 grid-rows-2 gap-1.5 min-h-0">
            {copies.map((_, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0.75, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.05, duration: 0.35 }}
                className="relative rounded-md bg-white border border-[#D9D2C4] overflow-hidden flex flex-col items-center justify-center p-1"
              >
                {/* Tiny stylized portrait silhouette */}
                <div className="w-full h-full rounded-[4px] bg-[#E8F0FF] flex flex-col items-center justify-end overflow-hidden pt-1">
                  <div className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-[#0055FF] mb-0.5" />
                  <div className="w-6 h-3 sm:w-7 sm:h-3.5 rounded-t-full bg-[#0055FF]" />
                </div>
                <span className="absolute top-0.5 right-0.5 w-2.5 h-2.5 rounded-full bg-[#FF7300] text-white text-[6px] font-black flex items-center justify-center">
                  {idx + 1}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Micro Config Pills */}
          <div className="flex items-center gap-1.5 mt-2 shrink-0 flex-wrap">
            <span className="text-[8px] font-bold bg-[#FAF7F0] border border-[#E6E0D3] px-2 py-0.5 rounded-full">
              PDF Unlock
            </span>
            <span className="text-[8px] font-bold bg-[#FAF7F0] border border-[#E6E0D3] px-2 py-0.5 rounded-full">
              Crop &amp; Rotate
            </span>
            <span className="text-[8px] font-bold bg-[#FFF1E5] text-[#C85600] px-2 py-0.5 rounded-full">
              Canvas Export
            </span>
          </div>
        </div>

        {/* Right: Checkout & Live Status Tracker */}
        <div className="col-span-5 flex flex-col gap-2.5 min-h-0">
          {/* Payment Methods Card */}
          <div className="bg-[#121417] text-white rounded-2xl p-2.5 sm:p-3 flex flex-col gap-1.5 shrink-0">
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-bold text-white/70">
                Checkout
              </span>
              <span className="text-[10px] font-mono font-extrabold text-[#FFB800]">
                ₹40.00
              </span>
            </div>

            <div className="flex items-center gap-1.5 bg-[#0055FF] rounded-lg px-2 py-1.5">
              <CreditCard size={10} className="shrink-0" />
              <span className="text-[9px] font-extrabold truncate">
                Razorpay UPI
              </span>
            </div>

            <div className="flex items-center gap-1.5 bg-white/10 rounded-lg px-2 py-1.5">
              <Store size={10} className="shrink-0 text-[#FFB800]" />
              <span className="text-[9px] font-bold truncate text-white/90">
                Pay at Shop
              </span>
            </div>
          </div>

          {/* Live Job Tracker Card */}
          <div className="flex-1 bg-white border border-[#E6E0D3] rounded-2xl p-2.5 sm:p-3 flex flex-col justify-center gap-2 min-h-0 shadow-sm">
            <p className="text-[9px] font-extrabold uppercase tracking-wider text-[#767E8A]">
              Live Job
            </p>
            {[
              { label: "Uploaded", done: true, color: "#00AE38" },
              { label: "Paid", done: true, color: "#00AE38" },
              { label: "Printing", done: false, color: "#FF7300" },
            ].map((step) => (
              <div key={step.label} className="flex items-center gap-2">
                {step.done ? (
                  <CheckCircle2
                    size={12}
                    className="shrink-0"
                    style={{ color: step.color }}
                  />
                ) : (
                  <span className="w-3 h-3 rounded-full border-2 border-[#FF7300] flex items-center justify-center shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF7300] animate-ping" />
                  </span>
                )}
                <span
                  className={`text-[10px] font-bold ${
                    step.done ? "text-[#121417]" : "text-[#FF7300]"
                  }`}
                >
                  {step.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
