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
      className="@container w-full h-full bg-[#FAF7F0] text-[#121417] flex flex-col overflow-hidden select-none"
      role="img"
      aria-label="PrintNow mobile-first QR web printing interface preview showing A4 photo sheet imposition, Razorpay checkout, and live tracking"
    >
      {/* Mini App Header */}
      <div className="flex items-center justify-between px-3 @[420px]:px-4 py-2 @[420px]:py-2.5 bg-white border-b border-[#E6E0D3] shrink-0">
        <div className="flex items-center gap-1.5 @[420px]:gap-2 min-w-0">
          <span className="w-5 h-5 @[420px]:w-6 @[420px]:h-6 rounded-lg bg-[#121417] text-white flex items-center justify-center shrink-0">
            <Printer size={11} className="@[420px]:w-[13px] @[420px]:h-[13px]" />
          </span>
          <span className="font-display font-extrabold text-[11px] @[420px]:text-[13px] tracking-tight truncate">
            PrintNow
          </span>
          <span className="hidden @[440px]:inline-flex items-center gap-1 bg-[#FFF1E5] text-[#C85600] px-2 py-0.5 rounded-full text-[9px] font-extrabold shrink-0">
            <QrCode size={9} />
            No app needed
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <span className="w-1.5 h-1.5 @[420px]:w-2 @[420px]:h-2 rounded-full bg-[#00AE38] animate-pulse" />
          <span className="text-[9px] @[420px]:text-[10px] font-bold text-[#4B525C] whitespace-nowrap">
            Shop Open
          </span>
        </div>
      </div>

      {/* Main Split Stage — adapts cleanly via container width */}
      <div
        className={`flex-1 grid grid-cols-12 gap-2 @[420px]:gap-3 ${
          compact ? "p-2.5 @[420px]:p-3" : "p-2.5 @[420px]:p-4"
        } min-h-0 overflow-hidden`}
      >
        {/* Left: Client-side 300 DPI A4 Sheet Imposition */}
        <div className="col-span-7 bg-white border border-[#E6E0D3] rounded-xl @[420px]:rounded-2xl p-2 @[420px]:p-3 flex flex-col min-h-0 overflow-hidden shadow-sm">
          <div className="flex items-center justify-between gap-1.5 mb-1.5 @[420px]:mb-2 shrink-0">
            <div className="flex items-center gap-1 min-w-0">
              <FileText size={10} className="text-[#FF7300] shrink-0" />
              <span className="text-[9px] @[420px]:text-[10px] font-extrabold whitespace-nowrap">
                A4 Sheet
              </span>
            </div>
            <span className="bg-[#121417] text-white text-[7px] @[420px]:text-[8px] font-extrabold px-1.5 @[420px]:px-2 py-0.5 rounded-full whitespace-nowrap shrink-0">
              <span className="hidden @[420px]:inline">300 DPI • </span>6-up
            </span>
          </div>

          {/* Crisp A4 Canvas Sheet with 6 Photo Copies */}
          <div className="flex-1 bg-[#F5F2EA] rounded-lg @[420px]:rounded-xl p-1.5 @[420px]:p-2 border border-dashed border-[#C9C1B0] grid grid-cols-3 grid-rows-2 gap-1 @[420px]:gap-1.5 min-h-[72px] overflow-hidden">
            {copies.map((_, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0.75, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.04, duration: 0.3 }}
                className="relative rounded-[4px] @[420px]:rounded-md bg-white border border-[#D9D2C4] overflow-hidden flex items-center justify-center p-0.5 @[420px]:p-1 min-h-0 min-w-0"
              >
                {/* Tiny stylized portrait silhouette */}
                <div className="w-full h-full rounded-[3px] bg-[#E8F0FF] flex flex-col items-center justify-end overflow-hidden pt-0.5">
                  <div className="w-2.5 h-2.5 @[420px]:w-4 @[420px]:h-4 rounded-full bg-[#0055FF] shrink-0 mb-[1px]" />
                  <div className="w-4 h-2 @[420px]:w-7 @[420px]:h-3.5 rounded-t-full bg-[#0055FF] shrink-0" />
                </div>
                <span className="hidden @[360px]:flex absolute top-0.5 right-0.5 w-2.5 h-2.5 rounded-full bg-[#FF7300] text-white text-[6px] font-black items-center justify-center">
                  {idx + 1}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Micro Config Pills — only when card has breathing room */}
          <div className="hidden @[420px]:flex items-center gap-1.5 mt-2 shrink-0 flex-wrap">
            <span className="text-[8px] font-bold bg-[#FAF7F0] border border-[#E6E0D3] px-2 py-0.5 rounded-full whitespace-nowrap">
              PDF Unlock
            </span>
            <span className="text-[8px] font-bold bg-[#FAF7F0] border border-[#E6E0D3] px-2 py-0.5 rounded-full whitespace-nowrap">
              Crop &amp; Rotate
            </span>
            <span className="text-[8px] font-bold bg-[#FFF1E5] text-[#C85600] px-2 py-0.5 rounded-full whitespace-nowrap">
              Canvas Export
            </span>
          </div>
        </div>

        {/* Right: Checkout & Live Status Tracker */}
        <div className="col-span-5 flex flex-col gap-1.5 @[420px]:gap-2.5 min-h-0 overflow-hidden">
          {/* Payment Methods Card */}
          <div className="bg-[#121417] text-white rounded-xl @[420px]:rounded-2xl p-2 @[420px]:p-3 flex flex-col gap-1 @[420px]:gap-1.5 shrink-0">
            <div className="flex items-center justify-between gap-1">
              <span className="text-[8px] @[420px]:text-[9px] font-bold text-white/70">
                Checkout
              </span>
              <span className="text-[8px] @[420px]:text-[10px] font-mono font-extrabold text-[#FFB800]">
                ₹40
              </span>
            </div>

            <div className="flex items-center gap-1 @[420px]:gap-1.5 bg-[#0055FF] rounded-md @[420px]:rounded-lg px-1.5 @[420px]:px-2 py-1 @[420px]:py-1.5 min-w-0">
              <CreditCard size={9} className="shrink-0 @[420px]:w-[10px] @[420px]:h-[10px]" />
              <span className="text-[8px] @[420px]:text-[9px] font-extrabold whitespace-nowrap truncate">
                <span className="hidden @[420px]:inline">Razorpay </span>UPI
              </span>
            </div>

            <div className="hidden @[360px]:flex items-center gap-1 @[420px]:gap-1.5 bg-white/10 rounded-md @[420px]:rounded-lg px-1.5 @[420px]:px-2 py-1 @[420px]:py-1.5 min-w-0">
              <Store size={9} className="shrink-0 text-[#FFB800] @[420px]:w-[10px] @[420px]:h-[10px]" />
              <span className="text-[8px] @[420px]:text-[9px] font-bold whitespace-nowrap truncate text-white/90">
                Pay at Shop
              </span>
            </div>
          </div>

          {/* Live Job Tracker Card */}
          <div className="flex-1 bg-white border border-[#E6E0D3] rounded-xl @[420px]:rounded-2xl p-2 @[420px]:p-3 flex flex-col justify-center gap-1 @[420px]:gap-2 min-h-0 overflow-hidden shadow-sm">
            <p className="hidden @[400px]:block text-[8px] @[420px]:text-[9px] font-extrabold uppercase tracking-wider text-[#767E8A] leading-none">
              Live Job
            </p>
            {[
              { label: "Uploaded", done: true, showMobile: true },
              { label: "Paid", done: true, showMobile: false },
              { label: "Printing", done: false, showMobile: true },
            ].map((step) => (
              <div
                key={step.label}
                className={`${
                  step.showMobile ? "flex" : "hidden @[400px]:flex"
                } items-center gap-1.5 @[420px]:gap-2 min-w-0`}
              >
                {step.done ? (
                  <CheckCircle2
                    size={10}
                    className="shrink-0 text-[#00AE38] @[420px]:w-[12px] @[420px]:h-[12px]"
                  />
                ) : (
                  <span className="w-2.5 h-2.5 @[420px]:w-3 @[420px]:h-3 rounded-full border-2 border-[#FF7300] flex items-center justify-center shrink-0">
                    <span className="w-1 h-1 @[420px]:w-1.5 @[420px]:h-1.5 rounded-full bg-[#FF7300] animate-ping" />
                  </span>
                )}
                <span
                  className={`text-[8px] @[420px]:text-[10px] font-bold leading-none truncate ${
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
