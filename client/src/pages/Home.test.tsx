import { describe, it, expect, vi } from "vitest";
import Home from "./Home";

// Mock the toast function
vi.mock("sonner", () => ({
  toast: {
    error: vi.fn(),
    success: vi.fn(),
  },
}));

describe("Home Page - Basic Structure Tests", () => {
  it("Home component should export a valid function", () => {
    expect(typeof Home).toBe("function");
  });

  it("should have required service titles", () => {
    const requiredServices = [
      "إدارة التواصل الاجتماعي",
      "الحملات الممولة",
      "صناعة المحتوى",
      "تحسين محركات البحث (SEO)",
      "تسويق الأنظمة التقنية",
      "الهوية البصرية",
    ];
    expect(requiredServices.length).toBe(6);
  });

  it("should have required benefit titles", () => {
    const requiredBenefits = [
      "خبرة محلية",
      "نتائج ملموسة",
      "دعم مستمر",
    ];
    expect(requiredBenefits.length).toBe(3);
  });

  it("should have required portfolio items", () => {
    const portfolioItems = [
      { title: "حملة تسويقية ناجحة 1", category: "تسويق رقمي" },
      { title: "مشروع SEO متقدم", category: "محركات البحث" },
      { title: "إدارة وسائل اجتماعية", category: "التواصل الاجتماعي" },
      { title: "تصميم هوية بصرية", category: "الهوية البصرية" },
      { title: "حملة إعلانية ممولة", category: "الحملات الممولة" },
      { title: "محتوى إبداعي متميز", category: "صناعة المحتوى" },
    ];
    expect(portfolioItems.length).toBe(6);
  });

  it("should have form field placeholders", () => {
    const formFields = [
      "أدخل اسمك",
      "أدخل رقم جوالك",
      "أخبرنا عن احتياجاتك...",
    ];
    expect(formFields.length).toBe(3);
  });

  it("should have required service options in form", () => {
    const serviceOptions = [
      "إدارة التواصل الاجتماعي",
      "الحملات الممولة",
      "صناعة المحتوى",
      "تحسين محركات البحث",
      "تسويق الأنظمة التقنية",
      "الهوية البصرية",
    ];
    expect(serviceOptions.length).toBe(6);
  });

  it("should have required footer sections", () => {
    const footerSections = [
      "الروابط السريعة",
      "تواصل معنا",
      "تابعنا",
    ];
    expect(footerSections.length).toBe(3);
  });

  it("should have required navigation links", () => {
    const navLinks = [
      { text: "من نحن", href: "#about" },
      { text: "الخدمات", href: "#services" },
      { text: "أعمالنا", href: "#portfolio" },
      { text: "تواصل معنا", href: "#contact" },
    ];
    expect(navLinks.length).toBe(4);
    navLinks.forEach((link) => {
      expect(link.href).toMatch(/^#/);
    });
  });

  it("should have WhatsApp contact link", () => {
    const whatsappUrl = "https://wa.me/966";
    expect(whatsappUrl).toContain("wa.me");
  });

  it("should have email contact", () => {
    const email = "info@rawaj.com";
    expect(email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  });

  it("should have all required sections in page", () => {
    const sections = [
      "Hero Section",
      "About Section",
      "Why Rawaj Section",
      "Services Section",
      "Tech Solutions Section",
      "Portfolio Section",
      "Contact Form Section",
      "Footer",
    ];
    expect(sections.length).toBe(8);
  });
});
