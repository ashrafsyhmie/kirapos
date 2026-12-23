import { useTranslation } from "react-i18next";
import PublicLayout from "@/Layouts/PublicLayout";
import PublicSeo from "@/Components/Public/PublicSeo";
import { BrandLogo } from "@/Components/Brand/Logo";
import {
    IconShoppingCart,
    IconBuildingWarehouse,
    IconTruckDelivery,
    IconReportMoney,
    IconUsers,
    IconChartBar,
    IconShieldLock,
    IconCreditCard,
    IconCheck,
    IconArrowRight,
    IconQrcode,
    IconApi,
    IconSparkles,
} from "@tabler/icons-react";

const GITHUB_URL = "https://github.com/ashrafsyhmie/kirapos";
const VISIBLE_ITEMS = 5;

const MODULE_VISUALS: Record<
    string,
    {
        icon: typeof IconShoppingCart;
        badge: string;
        metricLabel: string;
        metricValue: string;
        tag: string;
    }
> = {
    pos: {
        icon: IconShoppingCart,
        badge: "POS",
        metricLabel: "Average Checkout",
        metricValue: "RM 34.50",
        tag: "DuitNow QR Â· SST 6%",
    },
    inventory: {
        icon: IconBuildingWarehouse,
        badge: "INV",
        metricLabel: "KL & PJ Warehouses",
        metricValue: "1,280 SKUs",
        tag: "FEFO Â· Transfers",
    },
    purchasing: {
        icon: IconTruckDelivery,
        badge: "PO",
        metricLabel: "Active Suppliers",
        metricValue: "24 Vendors",
        tag: "PO Â· Goods Receiving",
    },
    finance: {
        icon: IconReportMoney,
        badge: "FIN",
        metricLabel: "Monthly SST (6%)",
        metricValue: "RM 5,185.20",
        tag: "Receivables Â· Aging",
    },
    crm: {
        icon: IconUsers,
        badge: "CRM",
        metricLabel: "Loyalty Members",
        metricValue: "840 Active",
        tag: "Tiers Â· Vouchers",
    },
    reports: {
        icon: IconChartBar,
        badge: "RPT",
        metricLabel: "Monthly Revenue",
        metricValue: "RM 86,420.00",
        tag: "Profit Â· CSV / PDF",
    },
    admin: {
        icon: IconShieldLock,
        badge: "IAM",
        metricLabel: "Role Policies",
        metricValue: "123 Perms",
        tag: "Audit Logs Â· Outlets",
    },
    payments: {
        icon: IconCreditCard,
        badge: "PAY",
        metricLabel: "Settlement Channels",
        metricValue: "MYR Â· Instant",
        tag: "DuitNow Â· FPX Â· TNG",
    },
    dinein: {
        icon: IconQrcode,
        badge: "F&B",
        metricLabel: "Table QR & Kitchen",
        metricValue: "Live KDS",
        tag: "Split Bill Â· Modifiers",
    },
    api: {
        icon: IconApi,
        badge: "API",
        metricLabel: "REST Endpoints",
        metricValue: "OpenAPI v1",
        tag: "Sanctum Â· Webhooks",
    },
};

export default function Features() {
    const { t } = useTranslation("landing");
    const modules = t("pages.features.modules", { returnObjects: true }) as {
        key: string;
        title: string;
        desc: string;
        items: string[];
    }[];

    return (
        <PublicLayout active="/features">
            <PublicSeo />

            {/* Hero */}
            <section className="pt-16 pb-10 px-6">
                <div className="max-w-4xl mx-auto text-center">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-50 dark:bg-primary-950/60 text-primary-600 dark:text-primary-400 text-xs font-medium mb-4 border border-primary-100 dark:border-primary-900">
                        <IconSparkles size={14} />
                        {t("pages.features.badge")}
                    </div>
                    <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
                        {t("pages.features.title")}
                    </h1>
                    <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                        {t("pages.features.subtitle")}
                    </p>
                </div>
            </section>

            {/* Anchor chips */}
            <nav
                aria-label="Feature categories"
                className="sticky top-16 z-30 border-y border-slate-200 dark:border-slate-800 bg-white/85 dark:bg-slate-900/85 backdrop-blur-md"
            >
                <div className="max-w-5xl mx-auto px-6 py-2.5 flex items-center gap-2 overflow-x-auto">
                    {modules.map((mod) => (
                        <a
                            key={mod.key}
                            href={`#${mod.key}`}
                            className="shrink-0 inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-primary-50 hover:text-primary-600 dark:hover:bg-primary-950/60 dark:hover:text-primary-400 transition-colors"
                        >
                            {mod.title}
                        </a>
                    ))}
                </div>
            </nav>

            {/* Module cards */}
            <section className="pt-10 pb-20 px-6">
                <div className="max-w-5xl mx-auto grid gap-6 sm:grid-cols-2">
                    {modules.map((mod) => {
                        const visual = MODULE_VISUALS[mod.key] ?? MODULE_VISUALS.pos;
                        const Icon = visual.icon;
                        const hidden = mod.items.length - VISIBLE_ITEMS;

                        return (
                            <article
                                key={mod.key}
                                id={mod.key}
                                className="scroll-mt-28 flex flex-col overflow-hidden rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-primary-300 dark:hover:border-primary-800 transition-colors"
                            >
                                <div className="p-5 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 flex flex-col justify-between gap-4">
                                    <div className="flex items-center justify-between gap-2">
                                        <BrandLogo height={20} />
                                        <span className="inline-flex items-center rounded-full bg-primary-50 dark:bg-primary-950/60 border border-primary-200/70 dark:border-primary-800/60 px-2.5 py-0.5 text-[11px] font-semibold text-primary-700 dark:text-primary-300">
                                            {visual.tag}
                                        </span>
                                    </div>
                                    <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3.5 flex items-center justify-between gap-3 shadow-sm">
                                        <div className="flex items-center gap-3 min-w-0">
                                            <div className="w-10 h-10 shrink-0 rounded-xl bg-primary-600 text-white flex items-center justify-center shadow-sm shadow-primary-600/25">
                                                <Icon size={20} />
                                            </div>
                                            <div className="min-w-0">
                                                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                                                    {visual.metricLabel}
                                                </div>
                                                <div className="text-base font-extrabold text-slate-900 dark:text-white truncate">
                                                    {visual.metricValue}
                                                </div>
                                            </div>
                                        </div>
                                        <span className="shrink-0 rounded-lg bg-slate-100 dark:bg-slate-800 px-2 py-1 text-[11px] font-bold tracking-wide text-primary-600 dark:text-primary-400">
                                            {visual.badge}
                                        </span>
                                    </div>
                                </div>

                                <div className="flex flex-1 flex-col p-5">
                                    <div className="flex items-center gap-3 mb-2">
                                        <div className="w-9 h-9 shrink-0 rounded-xl bg-primary-50 text-primary-600 dark:bg-primary-950/50 dark:text-primary-400 flex items-center justify-center">
                                            <Icon size={20} />
                                        </div>
                                        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                                            {mod.title}
                                        </h2>
                                    </div>
                                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                                        {mod.desc}
                                    </p>
                                    <ul className="space-y-2">
                                        {mod.items.slice(0, VISIBLE_ITEMS).map((f) => (
                                            <li key={f} className="flex items-start gap-2.5">
                                                <IconCheck
                                                    size={16}
                                                    className="text-success-500 mt-0.5 shrink-0"
                                                />
                                                <span className="text-sm text-slate-700 dark:text-slate-300">
                                                    {f}
                                                </span>
                                            </li>
                                        ))}
                                        {hidden > 0 && (
                                            <li className="pl-[26px] text-xs font-medium text-slate-500 dark:text-slate-400">
                                                {t("pages.features.moreItems", { count: hidden })}
                                            </li>
                                        )}
                                    </ul>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </section>

            {/* CTA */}
            <section className="pb-20 px-6">
                <div className="max-w-3xl mx-auto">
                    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center">
                        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                            {t("pages.features.ctaTitle")}
                        </h2>
                        <p className="text-slate-600 dark:text-slate-400 mb-6">
                            {t("pages.features.ctaDesc")}
                        </p>
                        <a
                            href={`${GITHUB_URL}/issues`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold rounded-xl hover:from-primary-600 hover:to-primary-700 transition-all"
                        >
                            {t("pages.features.ctaButton")}
                            <IconArrowRight size={16} />
                        </a>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
