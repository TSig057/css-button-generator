/* =====================================================================
   CSS Element Studio — Presets Data
   ข้อมูลเทมเพลต 26 สไตล์ แยกออกจาก Logic ทั้งหมด
   - ค่าสีทั้งหมดเป็น hex (#rrggbb) เพราะ <input type="color"> รองรับเฉพาะ hex
   - เอฟเฟกต์โปร่งใส/ขั้นสูงใช้ Custom CSS แทน (ผ่านช่อง custom-css)
   ===================================================================== */

(function () {
  "use strict";

  // ค่าพื้นฐานที่ทุก preset ต้องมี (กันค่าค้างจาก preset ก่อนหน้า)
  var BASE = {
    "el-type": "button",
    "el-class": "cbg-el",
    "btn-text": "Click Me",
    "btn-font-size": "16",
    "btn-font-weight": "600",
    "btn-letter-spacing": "0",
    "bg-type": "solid",
    "btn-bg": "#3b82f6",
    "grad-start": "#3b82f6",
    "grad-end": "#8b5cf6",
    "grad-dir": "135deg",
    "btn-text-color": "#ffffff",
    "btn-border-color": "#2563eb",
    "btn-border-width": "2",
    "btn-border-radius": "8",
    "btn-padding": "12px 24px",
    "btn-shadow": "0 4px 6px -1px rgba(0,0,0,0.1)",
    "btn-hover": "scale(1.05)",
    "btn-active": "scale(1)",
    "btn-active-shadow": "none",
    "custom-css": "",
    "custom-css-mode": "declarations",
  };

  function make(overrides) {
    var out = {};
    var k;
    for (k in BASE) {
      if (Object.prototype.hasOwnProperty.call(BASE, k)) out[k] = BASE[k];
    }
    for (k in overrides) {
      if (Object.prototype.hasOwnProperty.call(overrides, k)) out[k] = overrides[k];
    }
    return out;
  }

  window.PRESET_DEFAULTS = BASE;

  window.PRESETS = {
    /* ---------- Minimal ---------- */
    minimal: {
      name: "Minimal",
      category: "Minimal",
      values: make({
        "btn-text": "Get Started",
        "btn-font-size": "15",
        "btn-font-weight": "500",
        "btn-letter-spacing": "0.5",
        "btn-bg": "#ffffff",
        "btn-text-color": "#1f2937",
        "btn-border-color": "#e5e7eb",
        "btn-border-width": "1",
        "btn-border-radius": "6",
        "btn-padding": "10px 22px",
        "btn-shadow": "0 1px 2px 0 rgba(0,0,0,0.05)",
        "btn-hover": "scale(1.02)",
      }),
    },
    ghost: {
      name: "Ghost",
      category: "Minimal",
      values: make({
        "btn-text": "Ghost",
        "btn-bg": "#f1f5f9",
        "btn-text-color": "#475569",
        "btn-border-color": "#cbd5e1",
        "btn-border-width": "1",
        "btn-border-radius": "8",
        "btn-shadow": "none",
        "btn-hover": "scale(1.03)",
      }),
    },
    paper: {
      name: "Paper",
      category: "Minimal",
      values: make({
        "btn-text": "Read More",
        "btn-bg": "#fffbeb",
        "btn-text-color": "#92400e",
        "btn-border-color": "#fde68a",
        "btn-border-width": "1",
        "btn-border-radius": "4",
        "btn-shadow": "0 2px 4px rgba(120,80,0,0.08)",
        "btn-hover": "translateY(-2px)",
      }),
    },
    "clean-dark": {
      name: "Clean Dark",
      category: "Minimal",
      values: make({
        "btn-text": "Explore",
        "btn-bg": "#0f172a",
        "btn-text-color": "#f8fafc",
        "btn-border-color": "#334155",
        "btn-border-width": "1",
        "btn-border-radius": "6",
        "btn-shadow": "0 4px 12px rgba(15,23,42,0.25)",
        "btn-hover": "scale(1.02)",
      }),
    },

    /* ---------- Solid ---------- */
    classic: {
      name: "Classic Blue",
      category: "Solid",
      values: make({
        "btn-text": "Click Me",
        "btn-bg": "#3b82f6",
        "btn-text-color": "#ffffff",
        "btn-border-color": "#2563eb",
        "btn-border-width": "2",
        "btn-border-radius": "8",
        "btn-hover": "scale(1.05)",
      }),
    },
    emerald: {
      name: "Emerald",
      category: "Solid",
      values: make({
        "btn-text": "Confirm",
        "btn-bg": "#10b981",
        "btn-text-color": "#ffffff",
        "btn-border-color": "#059669",
        "btn-border-radius": "10",
        "btn-shadow": "0 6px 14px -4px rgba(16,185,129,0.5)",
        "btn-hover": "scale(1.05)",
      }),
    },
    coral: {
      name: "Coral",
      category: "Solid",
      values: make({
        "btn-text": "Add to Cart",
        "btn-bg": "#f97316",
        "btn-text-color": "#ffffff",
        "btn-border-color": "#ea580c",
        "btn-border-radius": "12",
        "btn-shadow": "0 6px 14px -4px rgba(249,115,22,0.5)",
        "btn-hover": "translateY(-2px)",
      }),
    },
    rose: {
      name: "Rose Pill",
      category: "Solid",
      values: make({
        "btn-text": "Love It",
        "btn-bg": "#f43f5e",
        "btn-text-color": "#ffffff",
        "btn-border-color": "#e11d48",
        "btn-border-radius": "9999",
        "btn-padding": "12px 28px",
        "btn-shadow": "0 6px 14px -4px rgba(244,63,94,0.5)",
        "btn-hover": "scale(1.05)",
      }),
    },
    indigo: {
      name: "Indigo",
      category: "Solid",
      values: make({
        "btn-text": "Continue",
        "btn-bg": "#6366f1",
        "btn-text-color": "#ffffff",
        "btn-border-color": "#4f46e5",
        "btn-border-radius": "8",
        "btn-shadow": "0 6px 14px -4px rgba(99,102,241,0.5)",
        "btn-hover": "translateY(-2px)",
      }),
    },

    /* ---------- Gradient ---------- */
    vivid: {
      name: "Vivid",
      category: "Gradient",
      values: make({
        "btn-text": "Gradient",
        "bg-type": "gradient",
        "grad-start": "#f472b6",
        "grad-end": "#4f46e5",
        "btn-text-color": "#ffffff",
        "btn-border-width": "0",
        "btn-border-color": "#4f46e5",
        "btn-border-radius": "9999",
        "btn-padding": "12px 36px",
        "btn-shadow": "0 10px 15px -3px rgba(168,85,247,0.5)",
        "btn-hover": "scale(1.05)",
      }),
    },
    aurora: {
      name: "Aurora",
      category: "Gradient",
      values: make({
        "btn-text": "Aurora",
        "bg-type": "gradient",
        "grad-start": "#22d3ee",
        "grad-end": "#a78bfa",
        "grad-dir": "120deg",
        "btn-text-color": "#ffffff",
        "btn-border-width": "0",
        "btn-border-color": "#a78bfa",
        "btn-border-radius": "14",
        "btn-shadow": "0 10px 20px -6px rgba(34,211,238,0.5)",
        "btn-hover": "scale(1.04)",
      }),
    },
    ocean: {
      name: "Ocean",
      category: "Gradient",
      values: make({
        "btn-text": "Dive In",
        "bg-type": "gradient",
        "grad-start": "#0ea5e9",
        "grad-end": "#0369a1",
        "btn-text-color": "#ffffff",
        "btn-border-width": "0",
        "btn-border-color": "#0369a1",
        "btn-border-radius": "10",
        "btn-shadow": "0 10px 18px -6px rgba(14,165,233,0.5)",
        "btn-hover": "translateY(-2px)",
      }),
    },
    sunset: {
      name: "Sunset",
      category: "Gradient",
      values: make({
        "btn-text": "Sunset",
        "bg-type": "gradient",
        "grad-start": "#fbbf24",
        "grad-end": "#ef4444",
        "btn-text-color": "#ffffff",
        "btn-border-width": "0",
        "btn-border-color": "#ef4444",
        "btn-border-radius": "12",
        "btn-shadow": "0 10px 20px -6px rgba(239,68,68,0.5)",
        "btn-hover": "scale(1.05)",
      }),
    },
    grape: {
      name: "Grape",
      category: "Gradient",
      values: make({
        "btn-text": "Grape",
        "bg-type": "gradient",
        "grad-start": "#8b5cf6",
        "grad-end": "#ec4899",
        "btn-text-color": "#ffffff",
        "btn-border-width": "0",
        "btn-border-color": "#ec4899",
        "btn-border-radius": "9999",
        "btn-shadow": "0 10px 18px -6px rgba(139,92,246,0.5)",
        "btn-hover": "scale(1.05)",
      }),
    },

    /* ---------- Outline ---------- */
    outline: {
      name: "Outline",
      category: "Outline",
      values: make({
        "btn-text": "Outline",
        "btn-font-size": "15",
        "btn-bg": "#ffffff",
        "btn-text-color": "#2563eb",
        "btn-border-color": "#2563eb",
        "btn-border-width": "2",
        "btn-border-radius": "6",
        "btn-shadow": "none",
        "btn-hover": "scale(1.03)",
        "custom-css": "background: transparent;",
      }),
    },
    "double-line": {
      name: "Double Line",
      category: "Outline",
      values: make({
        "btn-text": "Double",
        "btn-bg": "#ffffff",
        "btn-text-color": "#2563eb",
        "btn-border-color": "#2563eb",
        "btn-border-width": "2",
        "btn-border-radius": "10",
        "btn-shadow": "none",
        "btn-hover": "scale(1.03)",
        "custom-css": "background: transparent;\nbox-shadow: 0 0 0 3px #ffffff, 0 0 0 5px #2563eb;",
      }),
    },

    /* ---------- Glass ---------- */
    glass: {
      name: "Glassmorphism",
      category: "Glass",
      values: make({
        "btn-text": "Glass",
        "btn-bg": "#ffffff",
        "btn-text-color": "#1f2937",
        "btn-border-color": "#ffffff",
        "btn-border-width": "1",
        "btn-border-radius": "14",
        "btn-padding": "12px 28px",
        "btn-shadow": "0 8px 32px 0 rgba(31,38,135,0.15)",
        "btn-hover": "scale(1.03)",
        "custom-css": "background: rgba(255,255,255,0.65);\nbackdrop-filter: blur(12px);\n-webkit-backdrop-filter: blur(12px);",
      }),
    },
    "frosted-dark": {
      name: "Frosted Dark",
      category: "Glass",
      values: make({
        "btn-text": "Frosted",
        "btn-bg": "#0f172a",
        "btn-text-color": "#f8fafc",
        "btn-border-color": "#475569",
        "btn-border-width": "1",
        "btn-border-radius": "14",
        "btn-shadow": "0 8px 32px 0 rgba(15,23,42,0.35)",
        "btn-hover": "scale(1.03)",
        "custom-css": "background: rgba(15,23,42,0.55);\nbackdrop-filter: blur(14px);\n-webkit-backdrop-filter: blur(14px);",
      }),
    },

    /* ---------- Glow ---------- */
    neon: {
      name: "Neon",
      category: "Glow",
      values: make({
        "btn-text": "Neon",
        "btn-font-size": "16",
        "btn-font-weight": "700",
        "btn-letter-spacing": "1",
        "bg-type": "gradient",
        "grad-start": "#bc13fe",
        "grad-end": "#3b82f6",
        "btn-text-color": "#ffffff",
        "btn-border-color": "#bc13fe",
        "btn-border-width": "2",
        "btn-border-radius": "30",
        "btn-padding": "10px 26px",
        "btn-shadow": "0 0 24px rgba(188,19,254,0.7), 0 0 40px rgba(59,130,246,0.4)",
        "btn-hover": "scale(1.05)",
      }),
    },
    cyber: {
      name: "Cyber Glow",
      category: "Glow",
      values: make({
        "btn-text": "Cyber",
        "btn-font-size": "15",
        "btn-font-weight": "700",
        "btn-letter-spacing": "1.5",
        "btn-bg": "#06b6d4",
        "btn-text-color": "#ecfeff",
        "btn-border-color": "#22d3ee",
        "btn-border-width": "1",
        "btn-border-radius": "4",
        "btn-shadow": "none",
        "btn-hover": "scale(1.03)",
        "custom-css": "box-shadow: 0 0 0 1px #22d3ee, 0 0 18px rgba(6,182,212,0.8);",
      }),
    },

    /* ---------- 3D ---------- */
    "3d-push": {
      name: "3D Push",
      category: "3D",
      values: make({
        "btn-text": "Push Me",
        "btn-font-size": "17",
        "btn-font-weight": "700",
        "btn-bg": "#eab308",
        "btn-text-color": "#ffffff",
        "btn-border-color": "#ca8a04",
        "btn-border-width": "3",
        "btn-border-radius": "8",
        "btn-padding": "14px 34px",
        "btn-shadow": "0 6px 0 #ca8a04",
        "btn-hover": "translateY(-2px)",
        "btn-active": "translateY(4px)",
        "btn-active-shadow": "0 2px 0 #ca8a04",
      }),
    },
    neumorphism: {
      name: "Neumorphism",
      category: "3D",
      values: make({
        "btn-text": "Soft UI",
        "btn-font-weight": "600",
        "btn-bg": "#e2e8f0",
        "btn-text-color": "#475569",
        "btn-border-color": "#f8fafc",
        "btn-border-width": "2",
        "btn-border-radius": "14",
        "btn-padding": "14px 30px",
        "btn-shadow": "6px 6px 12px #cbd5e1, -6px -6px 12px #ffffff",
        "btn-hover": "none",
        "btn-active": "scale(0.98)",
        "btn-active-shadow": "inset 4px 4px 8px #cbd5e1, inset -4px -4px 8px #ffffff",
      }),
    },

    /* ---------- Elements (ไม่ใช่ปุ่ม) ---------- */
    "product-card": {
      name: "Product Card",
      category: "Elements",
      values: make({
        "el-type": "card",
        "btn-text": "Premium Plan · $19/month",
        "btn-font-size": "16",
        "btn-font-weight": "600",
        "btn-bg": "#ffffff",
        "btn-text-color": "#0f172a",
        "btn-border-color": "#e2e8f0",
        "btn-border-width": "1",
        "btn-border-radius": "16",
        "btn-padding": "26px 30px",
        "btn-shadow": "0 12px 30px rgba(15,23,42,0.08)",
        "btn-hover": "translateY(-4px)",
      }),
    },
    "status-badge": {
      name: "Status Badge",
      category: "Elements",
      values: make({
        "el-type": "badge",
        "btn-text": "● Active",
        "btn-font-size": "13",
        "btn-font-weight": "700",
        "btn-letter-spacing": "0.5",
        "btn-bg": "#dcfce7",
        "btn-text-color": "#166534",
        "btn-border-color": "#86efac",
        "btn-border-width": "1",
        "btn-border-radius": "9999",
        "btn-padding": "6px 14px",
        "btn-shadow": "none",
        "btn-hover": "scale(1.05)",
      }),
    },
    "link-button": {
      name: "Link Button",
      category: "Elements",
      values: make({
        "el-type": "link",
        "btn-text": "Learn more →",
        "btn-bg": "#0f172a",
        "btn-text-color": "#ffffff",
        "btn-border-color": "#0f172a",
        "btn-border-width": "1",
        "btn-border-radius": "8",
        "btn-shadow": "0 4px 10px -2px rgba(15,23,42,0.3)",
        "btn-hover": "translateY(-2px)",
      }),
    },
    "input-field": {
      name: "Input Field",
      category: "Elements",
      values: make({
        "el-type": "input",
        "btn-text": "you@example.com",
        "btn-font-size": "15",
        "btn-font-weight": "400",
        "btn-bg": "#ffffff",
        "btn-text-color": "#0f172a",
        "btn-border-color": "#cbd5e1",
        "btn-border-width": "1",
        "btn-border-radius": "10",
        "btn-padding": "12px 16px",
        "btn-shadow": "0 1px 2px rgba(0,0,0,0.04)",
        "btn-hover": "none",
      }),
    },

    /* ---------- Game UI (10 สไตล์) ---------- */
    "rpg-button": {
      name: "RPG Attack",
      category: "Game UI",
      values: make({
        "btn-text": "⚔ Attack",
        "btn-font-size": "17",
        "btn-font-weight": "900",
        "btn-letter-spacing": "1",
        "btn-bg": "#f59e0b",
        "btn-text-color": "#fffbeb",
        "btn-border-color": "#92400e",
        "btn-border-width": "3",
        "btn-border-radius": "8",
        "btn-padding": "14px 34px",
        "btn-shadow": "0 6px 0 #92400e, inset 0 2px 0 rgba(255,255,255,0.35)",
        "btn-hover": "translateY(-2px)",
        "btn-active": "translateY(4px)",
        "btn-active-shadow": "0 2px 0 #92400e",
      }),
    },
    "hp-bar": {
      name: "HP Bar",
      category: "Game UI",
      values: make({
        "el-type": "card",
        "btn-text": "HP  85 / 100",
        "btn-font-size": "13",
        "btn-font-weight": "700",
        "btn-letter-spacing": "1",
        "btn-bg": "#14532d",
        "btn-text-color": "#dcfce7",
        "btn-border-color": "#22c55e",
        "btn-border-width": "2",
        "btn-border-radius": "6",
        "btn-padding": "7px 14px",
        "btn-shadow": "inset 0 2px 6px rgba(0,0,0,0.5)",
        "btn-hover": "none",
        "custom-css": "background: linear-gradient(90deg, #16a34a 0%, #22c55e 85%, #14532d 85%);\ntext-shadow: 0 1px 2px rgba(0,0,0,0.8);",
      }),
    },
    "mana-bar": {
      name: "Mana Bar",
      category: "Game UI",
      values: make({
        "el-type": "card",
        "btn-text": "MANA  42 / 100",
        "btn-font-size": "13",
        "btn-font-weight": "700",
        "btn-letter-spacing": "1",
        "btn-bg": "#1e3a8a",
        "btn-text-color": "#dbeafe",
        "btn-border-color": "#3b82f6",
        "btn-border-width": "2",
        "btn-border-radius": "6",
        "btn-padding": "7px 14px",
        "btn-shadow": "inset 0 2px 6px rgba(0,0,0,0.5)",
        "btn-hover": "none",
        "custom-css": "background: linear-gradient(90deg, #2563eb 0%, #3b82f6 42%, #1e3a8a 42%);\ntext-shadow: 0 1px 2px rgba(0,0,0,0.8);",
      }),
    },
    "item-card": {
      name: "Item Card",
      category: "Game UI",
      values: make({
        "el-type": "card",
        "btn-text": "🗡️ Iron Sword\nRare · ATK +24",
        "btn-font-size": "15",
        "btn-font-weight": "600",
        "btn-bg": "#1e293b",
        "btn-text-color": "#e2e8f0",
        "btn-border-color": "#a78bfa",
        "btn-border-width": "2",
        "btn-border-radius": "14",
        "btn-padding": "18px 22px",
        "btn-shadow": "0 12px 28px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.08)",
        "btn-hover": "translateY(-4px)",
        "custom-css": "background: linear-gradient(160deg, #1e293b, #0f172a);\nwhite-space: pre-line;\nline-height: 1.6;",
      }),
    },
    "skill-badge": {
      name: "Skill Badge",
      category: "Game UI",
      values: make({
        "el-type": "pill",
        "btn-text": "✦ FIREBALL",
        "btn-font-size": "13",
        "btn-font-weight": "700",
        "btn-letter-spacing": "1",
        "btn-bg": "#7c3aed",
        "btn-text-color": "#ffffff",
        "btn-border-color": "#c4b5fd",
        "btn-border-width": "2",
        "btn-border-radius": "9999",
        "btn-padding": "8px 18px",
        "btn-shadow": "0 0 18px rgba(124,58,237,0.8)",
        "btn-hover": "scale(1.05)",
        "custom-css": "background: linear-gradient(135deg, #7c3aed, #db2777);",
      }),
    },
    "damage-number": {
      name: "Damage Number",
      category: "Game UI",
      values: make({
        "el-type": "pill",
        "btn-text": "-248",
        "btn-font-size": "34",
        "btn-font-weight": "900",
        "btn-letter-spacing": "-1",
        "btn-bg": "#ef4444",
        "btn-text-color": "#fef2f2",
        "btn-border-color": "#7f1d1d",
        "btn-border-width": "0",
        "btn-border-radius": "8",
        "btn-padding": "4px 12px",
        "btn-shadow": "none",
        "btn-hover": "none",
        "custom-css": "background: transparent;\ntext-shadow: 0 0 14px #ef4444, 2px 3px 0 #7f1d1d;",
      }),
    },
    "coin-pill": {
      name: "Coin Pill",
      category: "Game UI",
      values: make({
        "el-type": "pill",
        "btn-text": "◈ 1,250 G",
        "btn-font-size": "14",
        "btn-font-weight": "700",
        "btn-letter-spacing": "0.5",
        "btn-bg": "#fbbf24",
        "btn-text-color": "#78350f",
        "btn-border-color": "#b45309",
        "btn-border-width": "2",
        "btn-border-radius": "9999",
        "btn-padding": "8px 18px",
        "btn-shadow": "0 4px 0 #b45309, inset 0 2px 0 rgba(255,255,255,0.5)",
        "btn-hover": "translateY(-2px)",
        "btn-active": "translateY(2px)",
        "btn-active-shadow": "0 2px 0 #b45309",
      }),
    },
    "quest-panel": {
      name: "Quest Panel",
      category: "Game UI",
      values: make({
        "el-type": "card",
        "btn-text": "📜 Quest: Defeat the Dragon\nReward: 500 gold",
        "btn-font-size": "14",
        "btn-font-weight": "600",
        "btn-bg": "#fef3c7",
        "btn-text-color": "#78350f",
        "btn-border-color": "#d97706",
        "btn-border-width": "2",
        "btn-border-radius": "12",
        "btn-padding": "18px 24px",
        "btn-shadow": "0 10px 24px rgba(120,53,15,0.25)",
        "btn-hover": "translateY(-4px)",
        "custom-css": "white-space: pre-line;\nline-height: 1.6;",
      }),
    },
    "hud-button": {
      name: "HUD Neon",
      category: "Game UI",
      values: make({
        "btn-text": "SCAN",
        "btn-font-size": "14",
        "btn-font-weight": "700",
        "btn-letter-spacing": "2",
        "btn-bg": "#0f172a",
        "btn-text-color": "#22d3ee",
        "btn-border-color": "#22d3ee",
        "btn-border-width": "1",
        "btn-border-radius": "4",
        "btn-padding": "11px 24px",
        "btn-shadow": "none",
        "btn-hover": "scale(1.03)",
        "custom-css": "background: rgba(15,23,42,0.85);\nbox-shadow: 0 0 16px rgba(34,211,238,0.8), inset 0 0 12px rgba(34,211,238,0.25);",
      }),
    },
    "inventory-slot": {
      name: "Inventory Slot",
      category: "Game UI",
      values: make({
        "el-type": "card",
        "btn-text": "+",
        "btn-font-size": "28",
        "btn-font-weight": "400",
        "btn-bg": "#334155",
        "btn-text-color": "#94a3b8",
        "btn-border-color": "#64748b",
        "btn-border-width": "2",
        "btn-border-radius": "10",
        "btn-padding": "18px",
        "btn-shadow": "inset 0 3px 8px rgba(0,0,0,0.5)",
        "btn-hover": "scale(1.03)",
        "custom-css": "width: 84px; height: 84px; min-width: 84px; padding: 0;",
      }),
    },
  };

  /* ---------- พาเลตต์ / ชุดสีสำหรับ Randomize ---------- */
  window.PRESETS_PALETTE = [
    "#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#ec4899",
    "#8b5cf6", "#6366f1", "#14b8a6", "#0f172a", "#f97316",
  ];

  window.PRESETS.pickRandom = function (arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  };

  window.PRESETS.randomGradient = function () {
    var start = window.PRESETS.pickRandom(window.PRESETS_PALETTE);
    var end = window.PRESETS.pickRandom(window.PRESETS_PALETTE);
    while (end === start) end = window.PRESETS.pickRandom(window.PRESETS_PALETTE);
    return { start: start, end: end };
  };

  /* ---------- ระบบตรวจสอบความถูกต้องของ preset ----------
     ใช้ยืนยันว่าทุก preset สามารถใช้งานได้จริงกับ UI
  ------------------------------------------------------ */
  window.PRESETS.validate = function () {
    var errors = [];
    var allowed = {
      "el-type": ["button", "card", "badge", "link", "input", "alert", "pill", "avatar"],
      "bg-type": ["solid", "gradient"],
      "btn-font-weight": ["400", "500", "600", "700", "900"],
      "btn-hover": ["none", "scale(1.02)", "scale(1.03)", "scale(1.04)", "scale(1.05)", "scale(1.08)", "translateY(-2px)", "translateY(-4px)", "rotate(-2deg)"],
      "custom-css-mode": ["declarations", "rules"],
    };
    var colorKeys = ["btn-bg", "grad-start", "grad-end", "btn-text-color", "btn-border-color"];
    var numberKeys = ["btn-font-size", "btn-letter-spacing", "btn-border-width", "btn-border-radius"];
    var keys = Object.keys(window.PRESETS).filter(function (k) {
      return typeof window.PRESETS[k] === "object" && window.PRESETS[k].values;
    });

    keys.forEach(function (key) {
      var p = window.PRESETS[key];
      var v = p.values;
      if (!p.name || !p.category) errors.push(key + ": ขาด name/category");

      Object.keys(BASE).forEach(function (field) {
        if (!Object.prototype.hasOwnProperty.call(v, field)) {
          errors.push(key + ": ขาด field '" + field + "'");
        }
      });

      colorKeys.forEach(function (field) {
        if (!/^#[0-9a-fA-F]{6}$/.test(v[field])) {
          errors.push(key + ": " + field + " ไม่ใช่ hex สีที่ถูกต้อง (" + v[field] + ")");
        }
      });

      numberKeys.forEach(function (field) {
        if (isNaN(parseFloat(v[field]))) errors.push(key + ": " + field + " ไม่ใช่ตัวเลข");
      });

      Object.keys(allowed).forEach(function (field) {
        if (allowed[field].indexOf(String(v[field])) === -1) {
          errors.push(key + ": " + field + " มีค่าไม่รองรับ (" + v[field] + ")");
        }
      });

      if (parseFloat(v["btn-font-size"]) < 10 || parseFloat(v["btn-font-size"]) > 40) {
        errors.push(key + ": btn-font-size อยู่นอกช่วง 10-40");
      }
      if (parseFloat(v["btn-border-width"]) < 0 || parseFloat(v["btn-border-width"]) > 6) {
        errors.push(key + ": btn-border-width อยู่นอกช่วง 0-6");
      }
      if (parseFloat(v["btn-border-radius"]) < 0 || parseFloat(v["btn-border-radius"]) > 9999) {
        errors.push(key + ": btn-border-radius อยู่นอกช่วง 0-9999");
      }
    });

    return { total: keys.length, errors: errors, ok: errors.length === 0 };
  };
})();
