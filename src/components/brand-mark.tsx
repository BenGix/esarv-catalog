import { cn } from "@/lib/utils";

export function SarvLogoMark({
  className,
  variant = "green",
}: {
  className?: string;
  variant?: "green" | "white";
}) {
  const fill = variant === "white" ? "#ffffff" : "#a6dc76";
  const stroke = variant === "white" ? "#ffffff" : "#a6dc76";

  return (
    <svg
      viewBox="0 0 120 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-12 w-auto", className)}
      aria-label="لوگوی سرو سبز چاپگر"
    >
      <path d="M60 8L98 44H22L60 8Z" fill={fill} />
      <rect
        x="22"
        y="25"
        width="7"
        height="7"
        transform="rotate(45 22 25)"
        stroke={stroke}
        strokeWidth="2.5"
      />
      <rect
        x="14"
        y="37"
        width="5"
        height="5"
        transform="rotate(45 14 37)"
        fill={fill}
      />
      <path
        d="M20 53C33 43 47 45 58 53C69 61 84 62 98 52"
        stroke={stroke}
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M34 67C46 58 60 58 74 68C81 73 89 72 95 66"
        stroke={stroke}
        strokeWidth="5"
        strokeLinecap="round"
      />
      <circle cx="52" cy="79" r="3.5" fill={fill} />
      <circle cx="66" cy="81" r="3.5" fill={fill} />
    </svg>
  );
}

export function BrandLockup({
  variant = "green",
  compact = false,
}: {
  variant?: "green" | "white";
  compact?: boolean;
}) {
  const textColor = variant === "white" ? "text-white" : "text-leaf";
  const subColor = variant === "white" ? "text-leaf/80" : "text-slate-300";

  return (
    <div className="inline-flex items-center gap-2.5">
      <SarvLogoMark variant={variant} className={compact ? "h-8" : "h-11"} />
      <div className="leading-tight">
        <p
          className={cn(
            "font-extrabold",
            compact ? "text-xs" : "text-sm",
            textColor
          )}
        >
          گروه سرو سبز چاپگر
        </p>
        <p className={cn("text-[10px] font-medium", subColor)}>
          مرکز فروش و خدمات محصولات IT
        </p>
      </div>
    </div>
  );
}

export function StylizedPrinterIllustration({
  className,
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 260 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-auto w-56 drop-shadow-xl", className)}
    >
      <path
        d="M95 18L178 36L164 102L81 84L95 18Z"
        fill="#e8f3e7"
        stroke="#a6dc76"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <ellipse cx="132" cy="186" rx="88" ry="16" fill="#090d16" fillOpacity="0.45" />
      <path
        d="M44 96C44 84 52 74 64 72L144 58C156 56 170 62 178 72L204 96V146C204 156 196 164 186 166L106 180C94 182 82 178 74 170L44 140V96Z"
        fill="#102d25"
        stroke="#090d16"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M48 94L154 74L200 98L94 118L48 94Z"
        fill="#a6dc76"
        stroke="#090d16"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path d="M84 89L150 76L166 84L100 97L84 89Z" fill="#090d16" />
      <path
        d="M170 104L204 98V146L170 156V104Z"
        fill="#7bb85a"
        stroke="#090d16"
        strokeWidth="3.5"
      />
      <circle cx="186" cy="118" r="4" fill="#a6dc76" />
      <rect x="182" y="128" width="8" height="14" rx="3" fill="#e8f3e7" />
      <path
        d="M72 138L142 126L114 196C94 196 66 186 42 170L72 138Z"
        fill="#f1f5f9"
        stroke="#090d16"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M74 158L116 150"
        stroke="#94a3b8"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M66 170L104 162"
        stroke="#94a3b8"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function NetworkGlobeGraphic({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 360 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("pointer-events-none select-none", className)}
    >
      <circle
        cx="180"
        cy="180"
        r="145"
        stroke="#a6dc76"
        strokeOpacity="0.25"
        strokeWidth="1.2"
      />
      <circle
        cx="180"
        cy="180"
        r="110"
        stroke="#a6dc76"
        strokeOpacity="0.2"
        strokeDasharray="5 5"
      />
      <path
        d="M65 130L145 75L235 90L295 165L255 265L160 295L75 235L65 130Z"
        stroke="#a6dc76"
        strokeOpacity="0.32"
        strokeWidth="1.3"
      />
      <path
        d="M145 75L175 170L295 165M65 130L175 170L160 295M235 90L175 170L75 235M175 170L255 265"
        stroke="#a6dc76"
        strokeOpacity="0.28"
        strokeWidth="1.1"
      />
      {[
        [65, 130],
        [145, 75],
        [235, 90],
        [295, 165],
        [255, 265],
        [160, 295],
        [75, 235],
        [175, 170],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="4.5" fill="#a6dc76" fillOpacity="0.65" />
      ))}
    </svg>
  );
}
