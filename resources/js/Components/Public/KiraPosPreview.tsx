import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
    IconBarcode,
    IconBuildingWarehouse,
    IconCash,
    IconChartBar,
    IconCreditCard,
    IconDeviceMobile,
    IconMinus,
    IconPlus,
    IconQrcode,
    IconReceipt,
    IconSearch,
    IconShoppingCart,
    IconTrendingUp,
    IconUser,
} from "@tabler/icons-react";
import { BrandLogo } from "@/Components/Brand/Logo";
import Button from "@/Components/UI/Button";

type Category = "all" | "mains" | "drinks" | "bakery";
type PayMethod = "cash" | "duitnow" | "fpx" | "tng";

interface DemoProduct {
    id: number;
    name: string;
    category: Exclude<Category, "all">;
    price: number;
    stock: number;
    accent: string;
    badge: string;
}

const DEMO_PRODUCTS: DemoProduct[] = [
    { id: 1, name: "Nasi Lemak Ayam", category: "mains", price: 12.5, stock: 34, accent: "from-indigo-500/20 to-violet-500/20 text-indigo-700 dark:text-indigo-300", badge: "NL" },
    { id: 2, name: "Iced Spanish Latte", category: "drinks", price: 11.0, stock: 48, accent: "from-sky-500/20 to-indigo-500/20 text-sky-700 dark:text-sky-300", badge: "SL" },
    { id: 3, name: "Teh Tarik Kaw", category: "drinks", price: 3.5, stock: 80, accent: "from-amber-500/20 to-orange-500/20 text-amber-700 dark:text-amber-300", badge: "TT" },
    { id: 4, name: "Butter Croissant", category: "bakery", price: 7.5, stock: 19, accent: "from-yellow-500/20 to-amber-500/20 text-amber-700 dark:text-amber-300", badge: "BC" },
    { id: 5, name: "Mee Goreng Mamak", category: "mains", price: 9.5, stock: 26, accent: "from-rose-500/20 to-orange-500/20 text-rose-700 dark:text-rose-300", badge: "MG" },
    { id: 6, name: "Matcha Oat Latte", category: "drinks", price: 12.0, stock: 22, accent: "from-emerald-500/20 to-teal-500/20 text-emerald-700 dark:text-emerald-300", badge: "ML" },
    { id: 7, name: "Roti Canai Telur", category: "mains", price: 4.5, stock: 55, accent: "from-orange-500/20 to-amber-500/20 text-orange-700 dark:text-orange-300", badge: "RC" },
    { id: 8, name: "Kaya Butter Toast", category: "bakery", price: 5.0, stock: 41, accent: "from-teal-500/20 to-emerald-500/20 text-teal-700 dark:text-teal-300", badge: "KT" },
];

function rm(amount: number) {
    return `RM ${amount.toLocaleString("en-MY", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function KiraPosHeroPreview() {
    const { t } = useTranslation("landing");

    const [activeCat, setActiveCat] = useState<Category>("all");
    const [payMethod, setPayMethod] = useState<PayMethod>("duitnow");
    const [cart, setCart] = useState<Record<number, number>>({ 1: 1, 2: 1, 3: 2 });

    const categories: Array<{ id: Category; label: string }> = [
        { id: "all", label: t("preview.catAll") },
        { id: "mains", label: t("preview.catMains") },
        { id: "drinks", label: t("preview.catDrinks") },
        { id: "bakery", label: t("preview.catBakery") },
    ];

    const methods: Array<{ id: PayMethod; label: string; icon: typeof IconCash }> = [
        { id: "duitnow", label: "DuitNow QR", icon: IconQrcode },
        { id: "cash", label: t("preview.cash"), icon: IconCash },
        { id: "fpx", label: "FPX", icon: IconCreditCard },
        { id: "tng", label: "TNG eWallet", icon: IconDeviceMobile },
    ];

    const visibleProducts =
        activeCat === "all"
            ? DEMO_PRODUCTS
            : DEMO_PRODUCTS.filter((p) => p.category === activeCat);

    const cartRows = DEMO_PRODUCTS.filter((p) => (cart[p.id] ?? 0) > 0).map((p) => ({
        ...p,
        qty: cart[p.id],
    }));

    const subtotal = cartRows.reduce((sum, item) => sum + item.price * item.qty, 0);
    const sst = subtotal * 0.06;
    const total = subtotal + sst;
    const totalItems = cartRows.reduce((sum, item) => sum + item.qty, 0);

    const adjustQty = (id: number, delta: number) => {
        setCart((prev) => {
            const next = Math.max(0, (prev[id] ?? 0) + delta);
            const copy = { ...prev };
            if (next === 0) {
                delete copy[id];
            } else {
                copy[id] = next;
            }
            return copy;
        });
    };

    return (
        <div className="bg-slate-50 dark:bg-slate-950 text-left select-none">
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-3">
                    <BrandLogo height={26} />
                    <span className="hidden sm:inline-flex items-center rounded-full bg-primary-50 dark:bg-primary-950/60 border border-primary-200/70 dark:border-primary-800/60 px-2.5 py-0.5 text-[11px] font-semibold text-primary-700 dark:text-primary-300">
                        {t("preview.outlet")}
                    </span>
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                    <span className="hidden md:inline font-medium text-slate-700 dark:text-slate-300">
                        MYR Â· SST 6%
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-1 font-medium text-slate-700 dark:text-slate-200">
                        <span className="w-5 h-5 rounded-full bg-primary-600 text-white text-[10px] font-bold inline-flex items-center justify-center">
                            R
                        </span>
                        <span>Rudy Â· {t("preview.cashier")}</span>
                    </span>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-8 p-4 space-y-3.5 border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-slate-800">
                    <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-400">
                        <div className="flex items-center gap-2">
                            <IconSearch size={15} className="text-slate-400" />
                            <span>{t("preview.search")}</span>
                        </div>
                        <IconBarcode size={16} className="text-slate-400" />
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                        {categories.map((cat) => (
                            <Button
                                key={cat.id}
                                type="button"
                                size="sm"
                                variant={activeCat === cat.id ? "primary" : "ghost"}
                                onClick={() => setActiveCat(cat.id)}
                                className="!h-7 !px-3 !text-xs rounded-lg"
                            >
                                {cat.label}
                            </Button>
                        ))}
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {visibleProducts.map((item) => {
                            const inCart = cart[item.id] ?? 0;
                            return (
                                <div
                                    key={item.id}
                                    onClick={() => adjustQty(item.id, 1)}
                                    role="button"
                                    tabIndex={0}
                                    onKeyDown={(e) => {
                                        if (e.key === "Enter" || e.key === " ") {
                                            e.preventDefault();
                                            adjustQty(item.id, 1);
                                        }
                                    }}
                                    className={`relative rounded-xl p-2.5 bg-white dark:bg-slate-900 border transition-all cursor-pointer hover:shadow-md ${
                                        inCart > 0
                                            ? "border-primary-500 ring-1 ring-primary-500/30"
                                            : "border-slate-200 dark:border-slate-800 hover:border-primary-300 dark:hover:border-primary-700"
                                    }`}
                                >
                                    {inCart > 0 && (
                                        <span className="absolute top-2 right-2 min-w-5 h-5 px-1.5 rounded-full bg-primary-600 text-white text-[10px] font-bold inline-flex items-center justify-center shadow">
                                            {inCart}
                                        </span>
                                    )}
                                    <div
                                        className={`h-16 sm:h-20 rounded-lg bg-gradient-to-br ${item.accent} flex items-center justify-center font-extrabold text-lg tracking-tight mb-2`}
                                    >
                                        {item.badge}
                                    </div>
                                    <div className="text-xs font-semibold text-slate-800 dark:text-slate-100 truncate">
                                        {item.name}
                                    </div>
                                    <div className="mt-1 flex items-center justify-between">
                                        <span className="text-xs font-bold text-primary-600 dark:text-primary-400">
                                            {rm(item.price)}
                                        </span>
                                        <span className="text-[10px] text-slate-400">
                                            {item.stock} {t("preview.left")}
                                        </span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                <div className="lg:col-span-4 p-4 bg-white dark:bg-slate-900 flex flex-col justify-between gap-4">
                    <div className="space-y-3">
                        <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs">
                            <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200 font-medium">
                                <IconUser size={14} className="text-primary-600 dark:text-primary-400" />
                                <span>{t("preview.walkIn")}</span>
                            </div>
                            <span className="text-[10px] font-semibold text-primary-600 dark:text-primary-400">
                                {totalItems} {totalItems === 1 ? "item" : "items"}
                            </span>
                        </div>

                        <div className="space-y-2 max-h-44 overflow-y-auto pr-0.5">
                            {cartRows.length === 0 ? (
                                <div className="py-6 text-center text-xs text-slate-400">
                                    {t("preview.emptyCart")}
                                </div>
                            ) : (
                                cartRows.map((item) => (
                                    <div
                                        key={item.id}
                                        className="flex items-center justify-between gap-2 py-1.5 border-b border-slate-100 dark:border-slate-800 last:border-b-0"
                                    >
                                        <div className="min-w-0">
                                            <div className="text-xs font-semibold text-slate-800 dark:text-slate-100 truncate">
                                                {item.name}
                                            </div>
                                            <div className="text-[11px] text-slate-400">
                                                {rm(item.price)} Ã— {item.qty}
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-1.5 shrink-0">
                                            <Button
                                                type="button"
                                                size="sm"
                                                variant="ghost"
                                                onClick={() => adjustQty(item.id, -1)}
                                                className="!w-6 !h-6 !p-0 rounded-lg"
                                                aria-label="Decrease quantity"
                                            >
                                                <IconMinus size={12} />
                                            </Button>
                                            <span className="text-xs font-semibold w-4 text-center text-slate-800 dark:text-slate-200">
                                                {item.qty}
                                            </span>
                                            <Button
                                                type="button"
                                                size="sm"
                                                variant="ghost"
                                                onClick={() => adjustQty(item.id, 1)}
                                                className="!w-6 !h-6 !p-0 rounded-lg"
                                                aria-label="Increase quantity"
                                            >
                                                <IconPlus size={12} />
                                            </Button>
                                            <span className="text-xs font-bold text-slate-800 dark:text-slate-100 w-16 text-right">
                                                {rm(item.price * item.qty)}
                                            </span>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        <div>
                            <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
                                {t("preview.paymentMethod")}
                            </div>
                            <div className="grid grid-cols-2 gap-1.5">
                                {methods.map((m) => {
                                    const Icon = m.icon;
                                    const active = payMethod === m.id;
                                    return (
                                        <Button
                                            key={m.id}
                                            type="button"
                                            size="sm"
                                            variant={active ? "primary" : "ghost"}
                                            onClick={() => setPayMethod(m.id)}
                                            className={`!h-8 !px-2.5 !text-[11px] justify-start gap-1.5 rounded-lg border ${
                                                active
                                                    ? "border-primary-600"
                                                    : "border-slate-200 dark:border-slate-700"
                                            }`}
                                        >
                                            <Icon size={13} />
                                            <span className="truncate">{m.label}</span>
                                        </Button>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-1.5">
                        <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400">
                            <span>Subtotal</span>
                            <span>{rm(subtotal)}</span>
                        </div>
                        <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400">
                            <span>SST (6%)</span>
                            <span>{rm(sst)}</span>
                        </div>
                        <div className="flex justify-between items-baseline pt-1">
                            <span className="text-sm font-bold text-slate-900 dark:text-white">
                                {t("preview.total")}
                            </span>
                            <span className="text-base font-extrabold text-primary-600 dark:text-primary-400">
                                {rm(total)}
                            </span>
                        </div>
                        <div className="pt-1.5">
                            <div className="w-full py-2 rounded-xl bg-primary-600 text-white text-xs font-semibold text-center shadow-sm shadow-primary-600/25">
                                {t("preview.charge")} {rm(total)}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export function KiraPosGalleryGrid({
    t,
}: {
    t: (key: string) => string;
}) {
    const bars = [42, 68, 55, 84, 73, 95, 88];

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2 md:row-span-2 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between gap-4 shadow-sm">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <IconTrendingUp size={18} className="text-primary-600 dark:text-primary-400" />
                        <span className="text-sm font-bold text-slate-900 dark:text-white">
                            {t("screenshots.dashboard")}
                        </span>
                    </div>
                    <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-success-950/50 text-emerald-700 dark:text-emerald-300">
                        +18.4% vs last week
                    </span>
                </div>

                <div className="grid grid-cols-3 gap-3">
                    <div className="rounded-xl bg-slate-50 dark:bg-slate-800 p-3 border border-slate-100 dark:border-slate-700">
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">Today&apos;s Sales</div>
                        <div className="mt-1 text-base sm:text-lg font-extrabold text-primary-600 dark:text-primary-400">
                            RM 4,820.50
                        </div>
                    </div>
                    <div className="rounded-xl bg-slate-50 dark:bg-slate-800 p-3 border border-slate-100 dark:border-slate-700">
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">Orders</div>
                        <div className="mt-1 text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                            142
                        </div>
                    </div>
                    <div className="rounded-xl bg-slate-50 dark:bg-slate-800 p-3 border border-slate-100 dark:border-slate-700">
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">SST (6%)</div>
                        <div className="mt-1 text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                            RM 289.23
                        </div>
                    </div>
                </div>

                <div className="h-32 flex items-end justify-between gap-2 px-2 pt-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800">
                    {bars.map((pct, i) => (
                        <div key={i} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                            <div
                                className="w-full max-w-[36px] rounded-t-lg bg-gradient-to-t from-primary-600 to-indigo-400"
                                style={{ height: `${pct}%` }}
                            />
                            <span className="text-[10px] text-slate-400 pb-1">
                                {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i]}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex flex-col justify-between gap-3 shadow-sm">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                    <IconShoppingCart size={16} className="text-primary-600 dark:text-primary-400" />
                    <span>{t("screenshots.checkout")}</span>
                </div>
                <div className="space-y-1.5 text-xs">
                    <div className="flex justify-between text-slate-600 dark:text-slate-300">
                        <span>DuitNow QR Â· Instant</span>
                        <span className="font-bold text-emerald-600 dark:text-emerald-400">Paid</span>
                    </div>
                    <div className="flex justify-between text-slate-500 dark:text-slate-400">
                        <span>INV-MY-2026-0142</span>
                        <span className="font-bold text-slate-900 dark:text-white">RM 32.33</span>
                    </div>
                </div>
            </div>

            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex flex-col justify-between gap-3 shadow-sm">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                    <IconBuildingWarehouse size={16} className="text-primary-600 dark:text-primary-400" />
                    <span>{t("screenshots.opname")}</span>
                </div>
                <div className="space-y-1.5 text-xs">
                    <div className="flex justify-between text-slate-600 dark:text-slate-300">
                        <span>KL Central Store</span>
                        <span className="text-emerald-600 dark:text-emerald-400 font-semibold">Balanced</span>
                    </div>
                    <div className="flex justify-between text-slate-500 dark:text-slate-400">
                        <span>Petaling Jaya Hub</span>
                        <span className="font-semibold text-primary-600 dark:text-primary-400">128 SKUs</span>
                    </div>
                </div>
            </div>

            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex flex-col justify-between gap-3 shadow-sm">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                    <IconReceipt size={16} className="text-primary-600 dark:text-primary-400" />
                    <span>{t("screenshots.receivables")}</span>
                </div>
                <div className="flex items-baseline justify-between">
                    <span className="text-xs text-slate-500 dark:text-slate-400">Outstanding</span>
                    <span className="text-base font-extrabold text-slate-900 dark:text-white">RM 2,450.00</span>
                </div>
            </div>

            <div className="md:col-span-2 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex flex-wrap items-center justify-between gap-4 shadow-sm">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                    <IconChartBar size={16} className="text-primary-600 dark:text-primary-400" />
                    <span>{t("screenshots.report")}</span>
                </div>
                <div className="flex flex-wrap gap-4 text-xs">
                    <div>
                        <span className="text-slate-400 block">Monthly Revenue</span>
                        <span className="font-extrabold text-primary-600 dark:text-primary-400">RM 86,420.00</span>
                    </div>
                    <div>
                        <span className="text-slate-400 block">Net Profit</span>
                        <span className="font-extrabold text-emerald-600 dark:text-emerald-400">RM 29,840.00</span>
                    </div>
                    <div>
                        <span className="text-slate-400 block">SST Collected</span>
                        <span className="font-extrabold text-slate-900 dark:text-white">RM 5,185.20</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
