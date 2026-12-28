/* One-Tap "Share as Islamic Card" PNG Generator (100% client-side HTML5 Canvas) */
(function () {
  "use strict";

  const THEMES = {
    light: {
      name: "Parchment",
      bgTop: "#faf7f0",
      bgBottom: "#f1e8d6",
      border: "#c49435",
      innerBorder: "#dfd3bb",
      title: "#0f5132",
      kicker: "#a67827",
      arabic: "#15231c",
      body: "#2e3c35",
      footer: "#5e6d65",
      pillBg: "#e6f2ec"
    },
    sepia: {
      name: "Warm Sepia",
      bgTop: "#f6eddc",
      bgBottom: "#eadcc3",
      border: "#9c6d21",
      innerBorder: "#d7c3a0",
      title: "#1c5a3c",
      kicker: "#8c6018",
      arabic: "#2a2015",
      body: "#463728",
      footer: "#6d5b47",
      pillBg: "#e4ebe2"
    },
    dark: {
      name: "Midnight",
      bgTop: "#0e1d16",
      bgBottom: "#08120e",
      border: "#d9b35f",
      innerBorder: "#233c30",
      title: "#34d399",
      kicker: "#e0b963",
      arabic: "#f3f7f4",
      body: "#cdd9d1",
      footer: "#8ea69a",
      pillBg: "rgba(52, 211, 153, 0.14)"
    }
  };

  let currentPayload = null;
  let cardTheme = "dark";
  let cardAspect = "square"; // square (1080x1080) or story (1080x1350)

  function cleanText(str) {
    return String(str || "").replace(/\s+/g, " ").trim();
  }

  function wrapLines(ctx, text, maxWidth, maxLines) {
    const words = cleanText(text).split(" ").filter(Boolean);
    const lines = [];
    let line = "";
    for (const w of words) {
      const test = line ? line + " " + w : w;
      if (ctx.measureText(test).width > maxWidth && line) {
        lines.push(line);
        line = w;
        if (maxLines && lines.length >= maxLines - 1) {
          break;
        }
      } else {
        line = test;
      }
    }
    if (line) {
      if (maxLines && lines.length >= maxLines - 1 && words.length > lines.join(" ").split(" ").length + line.split(" ").length) {
        lines.push(line.replace(/[,;:\s]+$/, "") + "...");
      } else {
        lines.push(line);
      }
    }
    return lines;
  }

  function drawRubElHizb(ctx, cx, cy, r, color) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.2;
    ctx.strokeRect(-r, -r, r * 2, r * 2);
    ctx.rotate(Math.PI / 4);
    ctx.strokeRect(-r, -r, r * 2, r * 2);
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.34, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.restore();
  }

  function drawCard(canvas, payload) {
    if (!canvas || !canvas.getContext || !payload) return;
    const W = 1080;
    const H = cardAspect === "story" ? 1350 : 1080;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const pal = THEMES[cardTheme] || THEMES.dark;

    // Background gradient
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, pal.bgTop);
    grad.addColorStop(1, pal.bgBottom);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Outer & inner decorative borders
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 4;
    ctx.strokeRect(36, 36, W - 72, H - 72);
    ctx.strokeStyle = pal.innerBorder;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(52, 52, W - 104, H - 104);

    // Top emblem & collection kicker
    drawRubElHizb(ctx, W / 2, 108, 16, pal.border);

    ctx.textAlign = "center";
    ctx.fillStyle = pal.kicker;
    ctx.font = '700 22px "Plus Jakarta Sans", "Segoe UI", sans-serif';
    ctx.fillText(cleanText(payload.kicker || "MIZAN AL-SALAH").toUpperCase(), W / 2, 168);

    // Title
    ctx.fillStyle = pal.title;
    ctx.font = '700 44px "Cormorant Garamond", Georgia, serif';
    const titleLines = wrapLines(ctx, payload.title || "", W - 180, 2);
    let y = 224;
    for (const tl of titleLines) {
      ctx.fillText(tl, W / 2, y);
      y += 50;
    }

    // Subtle divider rule
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(W / 2 - 70, y - 16);
    ctx.lineTo(W / 2 + 70, y - 16);
    ctx.stroke();
    y += 30;

    // Arabic text (if present)
    if (payload.arabic) {
      const arLen = payload.arabic.length;
      const arSize = arLen > 240 ? 32 : arLen > 140 ? 38 : 46;
      ctx.fillStyle = pal.arabic;
      ctx.font = `400 ${arSize}px "Amiri", "Traditional Arabic", serif`;
      ctx.direction = "rtl";
      const arLines = wrapLines(ctx, payload.arabic, W - 180, cardAspect === "story" ? 7 : 5);
      for (const al of arLines) {
        ctx.fillText(al, W / 2, y);
        y += arSize * 1.55;
      }
      ctx.direction = "ltr";
      y += 18;
    }

    // Translation / body text
    if (payload.body) {
      const isRtl = payload.dir === "rtl";
      const bodyLen = payload.body.length;
      const bodySize = bodyLen > 300 ? 25 : bodyLen > 170 ? 29 : 33;
      ctx.fillStyle = pal.body;
      ctx.font = isRtl
        ? `400 ${bodySize + 2}px "Noto Naskh Arabic", "Amiri", serif`
        : `500 ${bodySize}px "Plus Jakarta Sans", "Noto Sans Bengali", "Noto Sans Devanagari", sans-serif`;
      ctx.direction = isRtl ? "rtl" : "ltr";
      const maxBodyLines = cardAspect === "story" ? 9 : 6;
      const bodyLines = wrapLines(ctx, payload.body, W - 180, maxBodyLines);
      for (const bl of bodyLines) {
        if (y > H - 185) break;
        ctx.fillText(bl, W / 2, y);
        y += bodySize * (isRtl ? 1.65 : 1.48);
      }
      ctx.direction = "ltr";
    }

    // Footer attribution block (always preserves required QuranEnc / HadeethEnc / citation source!)
    ctx.strokeStyle = pal.innerBorder;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(96, H - 148);
    ctx.lineTo(W - 96, H - 148);
    ctx.stroke();

    ctx.fillStyle = pal.kicker;
    ctx.font = '600 21px "Plus Jakarta Sans", sans-serif';
    const srcLines = wrapLines(ctx, payload.source || "Mizan al-Salah", W - 190, 2);
    let fy = H - 110;
    for (const sl of srcLines) {
      ctx.fillText(sl, W / 2, fy);
      fy += 28;
    }

    ctx.fillStyle = pal.footer;
    ctx.font = '600 18px "Plus Jakarta Sans", sans-serif';
    ctx.fillText("Mizan al-Salah · tafsirfaiyaz.github.io/mizan-al-salah", W / 2, H - 56);
  }

  function ensureModal() {
    let backdrop = document.getElementById("shareCardBackdrop");
    if (backdrop) return backdrop;

    backdrop = document.createElement("div");
    backdrop.id = "shareCardBackdrop";
    backdrop.className = "share-modal-backdrop";
    backdrop.hidden = true;
    backdrop.innerHTML = `
      <div class="share-modal" role="dialog" aria-modal="true" aria-labelledby="shareModalTitle">
        <div class="share-modal-head">
          <div>
            <span class="eyebrow">Share as Image</span>
            <h3 id="shareModalTitle">Islamic Share Card</h3>
          </div>
          <button type="button" class="icon-btn" id="closeShareModalBtn" aria-label="Close share card">&times;</button>
        </div>

        <div class="share-controls-row">
          <div class="rp-seg" role="group" aria-label="Card theme">
            <button type="button" class="rp-seg-btn" data-card-theme="light">Parchment</button>
            <button type="button" class="rp-seg-btn" data-card-theme="sepia">Sepia</button>
            <button type="button" class="rp-seg-btn active" data-card-theme="dark">Midnight</button>
          </div>
          <div class="rp-seg rp-seg-2" role="group" aria-label="Card aspect">
            <button type="button" class="rp-seg-btn active" data-card-aspect="square">Square 1:1</button>
            <button type="button" class="rp-seg-btn" data-card-aspect="story">Portrait 4:5</button>
          </div>
        </div>

        <div class="share-preview-wrap">
          <canvas id="shareCardCanvas" width="1080" height="1080"></canvas>
        </div>

        <div class="share-modal-actions">
          <button type="button" class="btn-primary-share" id="downloadShareCardBtn">Download PNG</button>
          <button type="button" class="btn-secondary" id="nativeShareCardBtn">Share / Copy Caption</button>
        </div>
      </div>
    `;
    document.body.appendChild(backdrop);

    document.getElementById("closeShareModalBtn").addEventListener("click", () => {
      backdrop.hidden = true;
    });
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) backdrop.hidden = true;
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !backdrop.hidden) backdrop.hidden = true;
    });

    backdrop.querySelectorAll("[data-card-theme]").forEach((btn) => {
      btn.addEventListener("click", () => {
        cardTheme = btn.dataset.cardTheme;
        backdrop.querySelectorAll("[data-card-theme]").forEach((b) => b.classList.toggle("active", b === btn));
        drawCard(document.getElementById("shareCardCanvas"), currentPayload);
      });
    });

    backdrop.querySelectorAll("[data-card-aspect]").forEach((btn) => {
      btn.addEventListener("click", () => {
        cardAspect = btn.dataset.cardAspect;
        backdrop.querySelectorAll("[data-card-aspect]").forEach((b) => b.classList.toggle("active", b === btn));
        drawCard(document.getElementById("shareCardCanvas"), currentPayload);
      });
    });

    document.getElementById("downloadShareCardBtn").addEventListener("click", () => {
      const canvas = document.getElementById("shareCardCanvas");
      if (!canvas) return;
      const safeName = (currentPayload?.title || "mizan-card").toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 40);
      const a = document.createElement("a");
      a.download = `mizan-${safeName || "card"}.png`;
      a.href = canvas.toDataURL("image/png");
      a.click();
    });

    document.getElementById("nativeShareCardBtn").addEventListener("click", async () => {
      const canvas = document.getElementById("shareCardCanvas");
      const caption = [
        currentPayload?.title,
        currentPayload?.arabic,
        currentPayload?.body,
        currentPayload?.source,
        "https://tafsirfaiyaz.github.io/mizan-al-salah/"
      ]
        .filter(Boolean)
        .join("\n\n");

      try {
        if (navigator.share && canvas && canvas.toBlob) {
          const blob = await new Promise((res) => canvas.toBlob(res, "image/png"));
          const file = blob ? new File([blob], "mizan-al-salah.png", { type: "image/png" }) : null;
          if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
            await navigator.share({ title: currentPayload?.title || "Mizan al-Salah", text: caption, files: [file] });
            return;
          }
          await navigator.share({ title: currentPayload?.title || "Mizan al-Salah", text: caption });
          return;
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(caption);
          const btn = document.getElementById("nativeShareCardBtn");
          if (btn) {
            const orig = btn.textContent;
            btn.textContent = "Caption Copied!";
            setTimeout(() => (btn.textContent = orig), 1800);
          }
        }
      } catch {
        // User cancelled share sheet
      }
    });

    return backdrop;
  }

  function openShareCard(payload) {
    currentPayload = payload;
    const docTheme = document.documentElement.getAttribute("data-theme") || "dark";
    cardTheme = THEMES[docTheme] ? docTheme : "dark";
    const backdrop = ensureModal();
    backdrop.querySelectorAll("[data-card-theme]").forEach((b) => b.classList.toggle("active", b.dataset.cardTheme === cardTheme));
    backdrop.hidden = false;
    drawCard(document.getElementById("shareCardCanvas"), currentPayload);
  }

  function extractFromLibraryCard(card) {
    const pageTitle = document.querySelector("h1")?.textContent.trim() || "Mizan al-Salah";
    const h3 = card.querySelector("h3");
    let title = "";
    if (h3) {
      const clone = h3.cloneNode(true);
      clone.querySelectorAll(".ar-name").forEach((n) => n.remove());
      title = cleanText(clone.textContent);
    } else if (card.querySelector(".n-translit")) {
      const num = cleanText(card.querySelector(".badge")?.textContent);
      title = `#${num} ${cleanText(card.querySelector(".n-translit")?.textContent)}`;
    }

    const arabic = cleanText(
      card.querySelector(".n-arabic")?.textContent ||
        card.querySelector(".arabic .text")?.textContent ||
        card.querySelector(".arabic")?.textContent ||
        ""
    );

    const bodyEl =
      card.querySelector(".meaning .text") ||
      card.querySelector(".meaning") ||
      card.querySelector(".translation") ||
      card.querySelector(".n-meaning") ||
      card.querySelector(".body");
    let body = cleanText(bodyEl?.textContent || "");
    if (card.classList.contains("name")) {
      const refl = cleanText(card.querySelector(".reflection")?.textContent || "");
      body = refl ? `${body}: ${refl}` : body;
    }

    const dir = bodyEl?.getAttribute("dir") || document.documentElement.getAttribute("dir") || "ltr";
    const qeSource = cleanText(card.querySelector(".qe-source-line")?.textContent || "");
    const refLine = cleanText(card.querySelector(".ref")?.textContent || "");
    const source = qeSource || (refLine ? `${pageTitle} · ${refLine}` : pageTitle);

    return { kicker: pageTitle, title, arabic, body, source, dir };
  }

  function injectLibraryShareButtons() {
    const cards = document.querySelectorAll("article.card, article.dua, article.name");
    cards.forEach((card) => {
      if (card.querySelector(".share-card-trigger")) return;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "share-card-trigger";
      btn.title = "Share as Islamic Card (PNG)";
      btn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg><span>Share Card</span>`;
      btn.addEventListener("click", () => openShareCard(extractFromLibraryCard(card)));

      const head = card.querySelector(".card-head, .dua-head");
      if (head) {
        head.appendChild(btn);
      } else {
        card.appendChild(btn);
      }
    });
  }

  window.MIZAN_SHARE_CARD = { open: openShareCard, injectLibraryShareButtons };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", injectLibraryShareButtons);
  } else {
    injectLibraryShareButtons();
  }
})();
