import { afterAll, beforeAll, describe, expect, it } from "vitest";
import i18n from "@/i18n";
import {
    formatCurrency,
    formatDate,
    formatDateTime,
    formatNumber,
    formatPercentage,
    formatTime,
} from "./format";

describe("format utilities (en-MY)", () => {
    beforeAll(async () => {
        await i18n.changeLanguage("en");
    });

    it("formats currency as Malaysian Ringgit (RM) with 2 decimals", () => {
        expect(formatCurrency(150)).toContain("RM");
        expect(formatCurrency(150)).toContain("150.00");
        expect(formatCurrency(null)).toContain("0.00");
    });

    it("formats numbers with Malaysian separators", () => {
        expect(formatNumber(1234567)).toBe("1,234,567");
        expect(formatNumber(12.345, { maximumFractionDigits: 2 })).toBe("12.35");
        expect(formatPercentage(12.5)).toBe("12.5");
    });

    it("formats dates and returns a dash for empty values", () => {
        expect(formatDate("2026-11-29")).toBe("29 Nov 2026");
        expect(formatDate(null)).toBe("-");
        expect(formatDate("not-a-date")).toBe("-");
    });

    it("formats date time and 24-hour time", () => {
        expect(formatDateTime("2026-11-29T14:30:00")).toContain("2026");
        expect(formatTime("2026-11-29T14:30:00")).toMatch(/14[.:]30/);
    });

    it("supports dateStyle and explicit components without conflicts", () => {
        expect(formatDate("2026-11-29", { dateStyle: "medium" })).toContain("2026");
        expect(
            formatDateTime("2026-11-29T14:30:00", {
                year: "numeric",
                month: "long",
                day: "numeric",
            })
        ).toContain("2026");
    });
});

describe("format utilities (ms-MY)", () => {
    beforeAll(async () => {
        await i18n.changeLanguage("ms");
    });

    afterAll(async () => {
        await i18n.changeLanguage("en");
    });

    it("formats currency as RM in Bahasa Melayu", () => {
        expect(formatCurrency(1500)).toContain("RM");
        expect(formatCurrency(1500)).toContain("1,500.00");
    });

    it("formats numbers with Malaysian separators", () => {
        expect(formatNumber(1234567)).toBe("1,234,567");
        expect(formatPercentage(6)).toBe("6");
    });
});
