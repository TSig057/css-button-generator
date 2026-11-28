/* =====================================================================
   CSS Element Studio — Script (Vanilla JavaScript ES6+)
   - อัปเดต CSS Custom Properties แบบ Real-time กับ Element หลายประเภท
   - Presets 26 สไตล์ พร้อมค้นหา / กรองหมวดหมู่ / Randomize
   - Custom CSS 2 โหมด (Declarations / Full CSS Rules)
   - Code Exporter (Vanilla CSS / CSS Variables) + Copy
   ===================================================================== */

(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);

  // ---------- ตั้งค่า Element ที่รองรับ ----------
  const ELEMENTS = {
    button: { tag: "button", attrs: { type: "button" }, display: "inline-flex", cursor: "pointer", text: true },
    card: { tag: "div", attrs: {}, display: "flex", cursor: "default", text: true },
    badge: { tag: "span", attrs: {}, display: "inline-flex", cursor: "default", text: true },
    link: { tag: "a", attrs: { href: "#" }, display: "inline-flex", cursor: "pointer", text: true },
    input: { tag: "input", attrs: { type: "text" }, display: "inline-block", cursor: "text", text: false },
    alert: { tag: "div", attrs: { role: "alert" }, display: "flex", cursor: "default", text: true },
    pill: { tag: "span", attrs: {}, display: "inline-flex", cursor: "default", text: true },
    avatar: { tag: "div", attrs: {}, display: "flex", cursor: "default", text: true },
  };

  const SWATCHES = [
    "#3b82f6", "#6366f1", "#8b5cf6", "#ec4899", "#ef4444",
    "#f97316", "#f59e0b", "#10b981", "#14b8a6", "#0f172a",
    "#ffffff", "#e2e8f0",
  ];

  const GRADIENT_PRESETS = [
    ["#f472b6", "#4f46e5"], ["#22d3ee", "#a78bfa"], ["#0ea5e9", "#0369a1"],
    ["#fbbf24", "#ef4444"], ["#8b5cf6", "#ec4899"], ["#10b981", "#3b82f6"],
  ];

  const HEX_COLORS = [
    ["btn-bg", "btn-bg-hex"],
    ["grad-start", "grad-start-hex"],
    ["grad-end", "grad-end-hex"],
    ["btn-text-color", "btn-text-color-hex"],
    ["btn-border-color", "btn-border-color-hex"],
  ];

  // ---------- สถานะ ----------
  let previewEl = null;
  let activeMode = "vanilla"; // vanilla | variables
  let currentPreset = null;

  // ---------- ฟังก์ชันช่วย ----------
  function getConfig() {
    const type = $("el-type") ? $("el-type").value : "button";
    return ELEMENTS[type] || ELEMENTS.button;
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function syncAllHex() {
    HEX_COLORS.forEach(([colorId, hexId]) => {
      const c = $(colorId);
      const h = $(hexId);
      if (c && h) h.value = c.value.toUpperCase();
    });
  }

  function updateValueLabels() {
    [["btn-font-size", "val-font-size"], ["btn-letter-spacing", "val-letter-spacing"], ["btn-border-width", "val-border-width"]].forEach(([inputId, outId]) => {
      if ($(inputId) && $(outId)) $(outId).textContent = $(inputId).value + " px";
    });
  }

  function updateVisibility() {
    const isGradient = $("bg-type") && $("bg-type").value === "gradient";
    if ($("gradient-controls")) $("gradient-controls").style.display = isGradient ? "grid" : "none";
    if ($("grad-dir-field")) $("grad-dir-field").style.display = isGradient ? "" : "none";

    const mode = $("custom-css-mode") ? $("custom-css-mode").value : "declarations";
    const hint = $("custom-css-hint");
    if (hint) {
      hint.textContent = mode === "rules"
        ? "Full CSS: เขียนกฎ CSS ได้อิสระ เช่น .my-class:hover { ... } — จะแสดงใน Preview และส่งออกร่วมด้วย"
        : "Declarations: พิมพ์ property: value; ทีละบรรทัด — จะถูกเพิ่มเข้าไปใน Element ที่ออกแบบ";
    }
  }

  // ---------- Element Preview ----------
  function ensurePreviewElement(cfg) {
    const mount = $("preview-mount");
    if (!mount) return;
    const type = $("el-type").value;

    if (!previewEl || previewEl.tagName.toLowerCase() !== cfg.tag) {
      mount.innerHTML = "";
      const el = document.createElement(cfg.tag);
      el.id = "preview-el";
      el.className = "cbg-el";
      el.setAttribute("data-el", type);
      Object.keys(cfg.attrs).forEach((key) => el.setAttribute(key, cfg.attrs[key]));
      mount.appendChild(el);
      previewEl = el;
    } else {
      previewEl.setAttribute("data-el", type);
    }

    const text = $("btn-text").value;
    if (cfg.tag === "input") previewEl.value = text;
    else previewEl.textContent = text;
  }

  function setVar(name, value) {
    if (previewEl) previewEl.style.setProperty(name, value);
  }

  function updateCustomStyle() {
    const styleEl = $("custom-css-preview");
    if (!styleEl) return;
    let css = $("custom-css").value.trim().replace(/<\/style/gi, "<\\/style");
    if (!css) {
      styleEl.textContent = "";
      return;
    }
    styleEl.textContent = $("custom-css-mode").value === "rules"
      ? css
      : "#preview-el {\n" + css + "\n}";
  }

  // ---------- อัปเดตตัวอย่างแบบ Real-time ----------
  function updatePreview() {
    updateValueLabels();
    updateVisibility();

    const cfg = getConfig();
    ensurePreviewElement(cfg);
    if (!previewEl) return;

    const isGradient = $("bg-type").value === "gradient";
    const gradient = isGradient
      ? `linear-gradient(${$("grad-dir").value}, ${$("grad-start").value}, ${$("grad-end").value})`
      : "none";

    setVar("--el-font-size", $("btn-font-size").value + "px");
    setVar("--el-font-weight", $("btn-font-weight").value);
    setVar("--el-letter-spacing", $("btn-letter-spacing").value + "px");
    setVar("--el-bg", isGradient ? "transparent" : $("btn-bg").value);
    setVar("--el-bg-gradient", gradient);
    setVar("--el-text-color", $("btn-text-color").value);
    setVar("--el-border-color", $("btn-border-color").value);
    setVar("--el-border-width", $("btn-border-width").value + "px");
    setVar("--el-border-radius", $("btn-border-radius").value + "px");
    setVar("--el-padding", $("btn-padding").value || "12px 24px");
    setVar("--el-shadow", $("btn-shadow").value || "none");
    setVar("--el-hover-transform", $("btn-hover").value);
    setVar("--el-active-transform", $("btn-active").value);
    setVar("--el-active-shadow", $("btn-active-shadow").value || "none");

    updateCustomStyle();
    generateCode();
  }

  // ---------- ค่าที่ใช้สร้างโค้ด ----------
  function getValues() {
    const isGradient = $("bg-type").value === "gradient";
    return {
      text: $("btn-text").value,
      fontSize: $("btn-font-size").value + "px",
      fontWeight: $("btn-font-weight").value,
      letterSpacing: $("btn-letter-spacing").value + "px",
      bg: isGradient ? "transparent" : $("btn-bg").value,
      bgGradient: isGradient
        ? `linear-gradient(${$("grad-dir").value}, ${$("grad-start").value}, ${$("grad-end").value})`
        : "",
      textColor: $("btn-text-color").value,
      borderColor: $("btn-border-color").value,
      borderWidth: $("btn-border-width").value + "px",
      borderRadius: $("btn-border-radius").value + "px",
      padding: $("btn-padding").value || "12px 24px",
      shadow: $("btn-shadow").value || "none",
      hover: $("btn-hover").value,
      active: $("btn-active").value,
      activeShadow: $("btn-active-shadow").value || "none",
      className: $("el-class").value.trim() || "cbg-el",
      customCss: $("custom-css").value.trim(),
      customMode: $("custom-css-mode").value,
    };
  }

  // ---------- สร้าง CSS ----------
  function buildCss(v, cfg) {
    const structural = [
      `display: ${cfg.display};`,
      "align-items: center;",
      "justify-content: center;",
      "box-sizing: border-box;",
      "max-width: 100%;",
      "text-align: center;",
      'font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;',
      "text-decoration: none;",
      `cursor: ${cfg.cursor};`,
      "transition: transform 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;",
    ];

    const literal = [
      `color: ${v.textColor};`,
      `background-color: ${v.bg};`,
      ...(v.bgGradient ? [`background-image: ${v.bgGradient};`] : []),
      `border: ${v.borderWidth} solid ${v.borderColor};`,
      `border-radius: ${v.borderRadius};`,
      `padding: ${v.padding};`,
      `font-size: ${v.fontSize};`,
      `font-weight: ${v.fontWeight};`,
      `letter-spacing: ${v.letterSpacing};`,
      `box-shadow: ${v.shadow};`,
    ];

    const variable = [
      "color: var(--el-text-color);",
      "background-color: var(--el-bg);",
      "background-image: var(--el-bg-gradient, none);",
      "border: var(--el-border-width) solid var(--el-border-color);",
      "border-radius: var(--el-border-radius);",
      "padding: var(--el-padding);",
      "font-size: var(--el-font-size);",
      "font-weight: var(--el-font-weight);",
      "letter-spacing: var(--el-letter-spacing);",
      "box-shadow: var(--el-shadow);",
    ];

    const customDecls = v.customMode === "declarations" && v.customCss
      ? v.customCss.split("\n").map((line) => line.trim()).filter(Boolean)
      : [];

    const valueDecls = activeMode === "variables" ? variable : literal;
    const decls = structural.concat(valueDecls, customDecls);

    let css = "";
    if (activeMode === "variables") {
      const vars = [
        `--el-font-size: ${v.fontSize};`,
        `--el-font-weight: ${v.fontWeight};`,
        `--el-letter-spacing: ${v.letterSpacing};`,
        `--el-bg: ${v.bg};`,
        `--el-bg-gradient: ${v.bgGradient || "none"};`,
        `--el-text-color: ${v.textColor};`,
        `--el-border-color: ${v.borderColor};`,
        `--el-border-width: ${v.borderWidth};`,
        `--el-border-radius: ${v.borderRadius};`,
        `--el-padding: ${v.padding};`,
        `--el-shadow: ${v.shadow};`,
        `--el-hover-transform: ${v.hover};`,
        `--el-active-transform: ${v.active};`,
        `--el-active-shadow: ${v.activeShadow};`,
      ];
      css += ":root {\n  " + vars.join("\n  ") + "\n}\n\n";
    }

    css += `/* ${cfg.tag} · ${v.className} */\n.${v.className} {\n  ${decls.join("\n  ")}\n}\n\n`;
    css += `.${v.className}:hover {\n  transform: ${activeMode === "variables" ? "var(--el-hover-transform)" : v.hover};\n}\n\n`;
    css += `.${v.className}:active {\n  transform: ${activeMode === "variables" ? "var(--el-active-transform)" : v.active};\n  box-shadow: ${activeMode === "variables" ? "var(--el-active-shadow)" : v.activeShadow};\n}`;

    if (v.customMode === "rules" && v.customCss) {
      css += "\n\n/* Custom CSS (Full Rules) */\n" + v.customCss;
    }
    return css;
  }

  function generateCode() {
    const v = getValues();
    const cfg = getConfig();
    const css = buildCss(v, cfg);
    const attrs = Object.keys(cfg.attrs).map((key) => ` ${key}="${cfg.attrs[key]}"`).join("");

    let html;
    if (cfg.tag === "input") {
      html = `<input class="${v.className}"${attrs} value="${escapeHtml(v.text)}">`;
    } else {
      html = `<${cfg.tag} class="${v.className}"${attrs}>${escapeHtml(v.text)}</${cfg.tag}>`;
    }

    $("code-output").textContent = `<!-- HTML -->\n${html}\n\n/* CSS */\n${css}`;
  }

  // ---------- Presets ----------
  function renderPresets() {
    const grid = $("preset-grid");
    const filters = $("preset-filters");
    if (!grid || !filters || !window.PRESETS) return;

    const query = $("preset-search").value.trim().toLowerCase();
    const activeCat = filters.dataset.active || "all";

    const allEntries = Object.keys(PRESETS).filter((key) => PRESETS[key] && PRESETS[key].values);
    const counts = {};
    allEntries.forEach((key) => {
      const cat = PRESETS[key].category || "Other";
      counts[cat] = (counts[cat] || 0) + 1;
    });
    // จัดลำดับหมวดหมู่ให้ Game UI อยู่ด้านบนสุดเพื่อความน่าสนใจ
    const preferred = ["all", "Game UI", "Minimal", "Solid", "Gradient", "Outline", "Glass", "Glow", "3D", "Elements"];
    const categories = preferred.filter((cat) => cat === "all" || counts[cat]);
    Object.keys(counts).forEach((cat) => { if (!categories.includes(cat)) categories.push(cat); });

    filters.innerHTML = "";
    categories.forEach((cat) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "chip" + (cat === activeCat ? " active" : "");
      chip.dataset.cat = cat;
      chip.textContent = cat === "all" ? `ทั้งหมด ${allEntries.length}` : `${cat} ${counts[cat]}`;
      chip.addEventListener("click", () => {
        filters.dataset.active = cat;
        renderPresets();
      });
      filters.appendChild(chip);
    });

    grid.innerHTML = "";
    let shown = 0;
    Object.keys(PRESETS).forEach((key) => {
      const preset = PRESETS[key];
      if (!preset || !preset.values) return;
      const cat = preset.category || "Other";
      if (activeCat !== "all" && cat !== activeCat) return;
      if (query && !(preset.name + " " + cat + " " + key).toLowerCase().includes(query)) return;

      shown++;
      const item = document.createElement("button");
      item.type = "button";
      item.className = "preset-item" + (key === currentPreset ? " active" : "") + (cat === "Game UI" ? " preset-game" : "");
      item.title = preset.name + " (" + cat + ")";
      item.dataset.key = key;

      const swatch = document.createElement("span");
      swatch.className = "preset-swatch";
      const v = preset.values;
      swatch.style.background = v["bg-type"] === "gradient"
        ? `linear-gradient(135deg, ${v["grad-start"]}, ${v["grad-end"]})`
        : v["btn-bg"];

      const label = document.createElement("span");
      label.className = "preset-name";
      label.textContent = preset.name;

      item.appendChild(swatch);
      item.appendChild(label);
      item.addEventListener("click", () => applyPreset(key));
      grid.appendChild(item);
    });

    const total = Object.keys(PRESETS).filter((key) => PRESETS[key] && PRESETS[key].values).length;
    $("preset-meta").textContent = `แสดง ${shown} / ${total} preset`;
  }

  function applyPreset(key) {
    const preset = window.PRESETS && PRESETS[key];
    if (!preset || !preset.values) return;
    currentPreset = key;

    Object.keys(preset.values).forEach((id) => {
      const el = $(id);
      if (el) el.value = preset.values[id];
    });

    syncAllHex();
    updatePreview();
    renderPresets();
  }

  function randomize() {
    const keys = Object.keys(PRESETS).filter((key) => PRESETS[key] && PRESETS[key].values);
    if (!keys.length) return;
    applyPreset(PRESETS.pickRandom(keys));

    const grad = PRESETS.randomGradient();
    $("grad-start").value = grad.start;
    $("grad-end").value = grad.end;
    $("btn-bg").value = PRESETS.pickRandom(PRESETS_PALETTE);
    $("btn-border-color").value = PRESETS.pickRandom(PRESETS_PALETTE);
    $("btn-border-radius").value = String(Math.floor(Math.random() * 33));
    $("btn-font-size").value = String(Math.floor(Math.random() * 13) + 13);
    $("btn-shadow").value = `0 ${Math.floor(Math.random() * 8) + 4}px ${Math.floor(Math.random() * 16) + 4}px -${Math.floor(Math.random() * 3) + 1}px rgba(0,0,0,0.${Math.floor(Math.random() * 9) + 1})`;
    $("btn-hover").value = PRESETS.pickRandom(["none", "scale(1.03)", "scale(1.05)", "translateY(-2px)", "translateY(-4px)"]);
    $("btn-active").value = "scale(1)";
    $("btn-active-shadow").value = "none";

    currentPreset = null;
    syncAllHex();
    updatePreview();
    renderPresets();
  }

  function resetAll() {
    const defaults = window.PRESET_DEFAULTS || {};
    Object.keys(defaults).forEach((id) => {
      const el = $(id);
      if (el) el.value = defaults[id];
    });
    $("preset-search").value = "";
    $("preset-filters").dataset.active = "all";
    currentPreset = null;
    syncAllHex();
    updatePreview();
    renderPresets();
  }

  // ---------- Color Swatches & Gradient Presets ----------
  function renderSwatches() {
    const wrap = $("bg-swatches");
    if (!wrap) return;
    SWATCHES.forEach((color) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "swatch";
      btn.style.background = color;
      btn.title = color;
      btn.addEventListener("click", () => {
        $("btn-bg").value = color;
        $("btn-bg-hex").value = color.toUpperCase();
        updatePreview();
      });
      wrap.appendChild(btn);
    });
  }

  function renderGradientPresets() {
    const wrap = $("gradient-presets");
    if (!wrap) return;
    GRADIENT_PRESETS.forEach(([start, end]) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "gradient-chip";
      btn.style.background = `linear-gradient(135deg, ${start}, ${end})`;
      btn.title = `${start} → ${end}`;
      btn.addEventListener("click", () => {
        $("bg-type").value = "gradient";
        $("grad-start").value = start;
        $("grad-end").value = end;
        syncAllHex();
        updatePreview();
      });
      wrap.appendChild(btn);
    });
  }

  // ---------- Theme (Light / Dark) ----------
  function applyTheme(theme) {
    const htmlEl = document.documentElement;
    const btn = $("btn-theme-toggle");
    if (theme === "dark") {
      htmlEl.setAttribute("data-theme", "dark");
      if (btn) btn.querySelector(".theme-icon").textContent = "☀️";
    } else {
      htmlEl.removeAttribute("data-theme");
      if (btn) btn.querySelector(".theme-icon").textContent = "🌙";
    }
    localStorage.setItem("cbg-theme", theme);
  }

  function toggleTheme() {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    applyTheme(isDark ? "light" : "dark");
  }

  // ---------- Context Preview ----------
  function setContext(context) {
    const stage = $("preview-stage");
    if (!stage) return;
    stage.setAttribute("data-context", context);
    localStorage.setItem("cbg-context", context);
  }

  function loadSavedSettings() {
    const theme = localStorage.getItem("cbg-theme");
    if (theme) applyTheme(theme);

    const savedContext = localStorage.getItem("cbg-context");
    const select = $("btn-context");
    const stage = $("preview-stage");
    if (savedContext && select) select.value = savedContext;
    if (savedContext && stage) stage.setAttribute("data-context", savedContext);
  }

  // ---------- Copy ----------
  async function copyCode() {
    const text = $("code-output").textContent;
    if (!text) return;
    const btn = $("btn-copy");
    const original = btn ? btn.textContent : "";

    async function done(ok) {
      if (btn) btn.textContent = ok ? "✓ Copied" : "✗ Failed";
      setTimeout(() => { if (btn) btn.textContent = original; }, 1800);
    }

    try {
      await navigator.clipboard.writeText(text);
      done(true);
    } catch (err) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      try { document.execCommand("copy"); done(true); } catch (e) { done(false); }
      document.body.removeChild(ta);
    }
  }

  // ---------- Init ----------
  function init() {
    // ตรวจสอบความถูกต้องของ preset ทั้งหมด
    if (window.PRESETS && typeof PRESETS.validate === "function") {
      const result = PRESETS.validate();
      if (!result.ok) console.warn("[CSS Element Studio] Preset ไม่ถูกต้อง:", result.errors);
    }

    renderSwatches();
    renderGradientPresets();
    renderPresets();

    // ผูก Hex input กับ Color input แบบสองทาง
    HEX_COLORS.forEach(([colorId, hexId]) => {
      const colorEl = $(colorId);
      const hexEl = $(hexId);
      if (!colorEl || !hexEl) return;
      colorEl.addEventListener("input", () => {
        hexEl.value = colorEl.value.toUpperCase();
        updatePreview();
      });
      hexEl.addEventListener("input", () => {
        const val = hexEl.value.trim();
        if (/^#[0-9a-fA-F]{6}$/.test(val)) {
          colorEl.value = val.toLowerCase();
          updatePreview();
        }
      });
      hexEl.addEventListener("blur", () => { hexEl.value = colorEl.value.toUpperCase(); });
    });

    // ควบคุมทั่วไป
    const inputs = [
      "el-type", "el-class", "btn-text", "btn-font-size", "btn-font-weight", "btn-letter-spacing",
      "bg-type", "grad-dir", "btn-border-width", "btn-border-radius", "btn-padding",
      "btn-shadow", "btn-hover", "btn-active", "custom-css", "custom-css-mode",
    ];
    inputs.forEach((id) => {
      const el = $(id);
      if (!el) return;
      el.addEventListener("input", updatePreview);
      el.addEventListener("change", updatePreview);
    });

    // ค้นหา preset
    $("preset-search").addEventListener("input", renderPresets);

    // Card ยุบ/ขยาย
    document.querySelectorAll(".card-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        const panel = $(btn.dataset.panel);
        const card = btn.closest(".card");
        if (!panel || !card) return;
        card.classList.toggle("collapsed");
        btn.setAttribute("aria-expanded", String(!card.classList.contains("collapsed")));
      });
    });

    // แท็บโค้ด
    document.querySelectorAll(".code-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        document.querySelectorAll(".code-tab").forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        activeMode = tab.dataset.mode;
        generateCode();
      });
    });

    const bind = (id, fn) => { const el = $(id); if (el) el.addEventListener("click", fn); };
    bind("btn-copy", copyCode);
    bind("btn-randomize", randomize);
    bind("btn-reset", resetAll);
    bind("btn-theme-toggle", toggleTheme);

    const ctx = $("btn-context");
    if (ctx) ctx.addEventListener("change", (e) => setContext(e.target.value));

    loadSavedSettings();
    syncAllHex();
    updatePreview();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
