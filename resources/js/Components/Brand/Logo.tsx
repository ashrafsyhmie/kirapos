import { useId } from "react";

const TONES = {
    brand: {
        pillarFrom: "#6366F1",
        pillarTo: "#4338CA",
        ribbonFrom: "#818CF8",
        ribbonMid: "#4F46E5",
        ribbonTo: "#3730A3",
        legFrom: "#4F46E5",
        legTo: "#312E81",
        wedgeClass: "fill-slate-900 dark:fill-white",
        wordmark: "text-slate-900 dark:text-white",
        pos: "text-primary-600 dark:text-primary-400",
    },
    mono: {
        pillarFrom: "currentColor",
        pillarTo: "currentColor",
        ribbonFrom: "currentColor",
        ribbonMid: "currentColor",
        ribbonTo: "currentColor",
        legFrom: "currentColor",
        legTo: "currentColor",
        wedgeClass: "fill-current opacity-65",
        wordmark: "text-current",
        pos: "text-current opacity-80",
    },
    white: {
        pillarFrom: "#FFFFFF",
        pillarTo: "#E0E7FF",
        ribbonFrom: "#FFFFFF",
        ribbonMid: "#E0E7FF",
        ribbonTo: "#C7D2FE",
        legFrom: "#E0E7FF",
        legTo: "#A5B4FC",
        wedgeClass: "fill-white/75",
        wordmark: "text-white",
        pos: "text-indigo-200",
    },
};

export function BrandMark({ size = 32, tone = "brand", className = "" }) {
    const uid = useId().replace(/:/g, "");
    const c = TONES[tone] ?? TONES.brand;
    const gPillar = `kp-pillar-${uid}`;
    const gRibbon = `kp-ribbon-${uid}`;
    const gLeg = `kp-leg-${uid}`;

    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 256 256"
            width={size}
            height={size}
            role="img"
            aria-label="KiraPOS"
            className={className}
        >
            <defs>
                <linearGradient id={gPillar} x1="36" y1="24" x2="84" y2="154" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor={c.pillarFrom} />
                    <stop offset="100%" stopColor={c.pillarTo} />
                </linearGradient>
                <linearGradient id={gRibbon} x1="220" y1="24" x2="36" y2="232" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor={c.ribbonFrom} />
                    <stop offset="52%" stopColor={c.ribbonMid} />
                    <stop offset="100%" stopColor={c.ribbonTo} />
                </linearGradient>
                <linearGradient id={gLeg} x1="126" y1="148" x2="220" y2="232" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor={c.legFrom} />
                    <stop offset="100%" stopColor={c.legTo} />
                </linearGradient>
            </defs>

            {/* Upper-left vertical ribbon pillar */}
            <polygon points="36,24 84,24 84,106 36,154" fill={`url(#${gPillar})`} />

            {/* Subtle dark/light facet slice under upper pillar */}
            <polygon points="36,144 84,96 84,106 36,154" className={c.wedgeClass} />

            {/* Main sweeping diagonal ribbon (Concept A signature slash) */}
            <polygon points="36,168 180,24 220,24 220,48 36,232" fill={`url(#${gRibbon})`} />

            {/* Subtle faceted highlight fold along upper-right diagonal */}
            <polygon points="180,24 220,24 220,48 134,134 118,118" fill="#FFFFFF" fillOpacity={tone === "brand" ? 0.14 : 0.08} />

            {/* Lower-left contrast triangle wedge */}
            <polygon points="50,232 84,198 84,232" className={c.wedgeClass} />

            {/* Lower-right diagonal leg with dark/light top collar */}
            <polygon points="118,164 150,132 160,142 128,174" className={c.wedgeClass} />
            <polygon points="128,174 160,142 220,202 220,232 186,232" fill={`url(#${gLeg})`} />
        </svg>
    );
}

export function BrandLogo({ height = 44, tone = "brand", className = "" }) {
    const colors = TONES[tone] ?? TONES.brand;
    const markSize = Math.round(height * 0.88);
    const fontSize = Math.max(16, Math.round(height * 0.58));

    return (
        <span
            role="img"
            aria-label="KiraPOS"
            className={`inline-flex items-center gap-2.5 select-none ${className}`}
            style={{ height }}
        >
            <BrandMark size={markSize} tone={tone} className="shrink-0" />
            <span
                className={`font-extrabold tracking-tight leading-none ${colors.wordmark}`}
                style={{ fontSize }}
            >
                Kira<span className={colors.pos}>POS</span>
            </span>
        </span>
    );
}
