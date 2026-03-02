(function () {
  const targetURL = window.location.href;
  let isPaused = false;
  let stopRequested = false;

  function addControlButtons() {
    if (document.querySelector("#btn_auto_update")) return;

    const container = document.createElement("div");
    container.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      z-index: 9999;
      display: flex;
      flex-direction: column;
      gap: 8px;
      background: rgba(30, 30, 30, 0.85);
      padding: 12px;
      border-radius: 10px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
      font-family: 'Segoe UI', sans-serif;
    `;

    const title = document.createElement("div");
    title.innerText = "⚙ Automate Update Process";
    title.style.cssText = `
      color: white;
      font-size: 14px;
      font-weight: bold;
      text-align: center;
      margin-bottom: 4px;
    `;

    const btnStart = createButton("Begin Bypass", "#28a745", startAutoUpdate);
    btnStart.id = "btn_auto_update";

    const btnPause = createButton("Pause", "#ffc107", () => {
      isPaused = !isPaused;
      btnPause.innerText = isPaused ? "Resume" : "Pause";
      btnPause.style.background = isPaused ? "#17a2b8" : "#ffc107";
      console.log(isPaused ? "Proses dijeda" : "Proses dilanjutkan");
    });
    btnPause.id = "btn_pause";

    const btnStop = createButton("Stop", "#dc3545", () => {
      stopRequested = true;
      isPaused = false;
      console.log("Proses dihentikan total");
    });
    btnStop.id = "btn_stop";

    container.appendChild(title);
    container.appendChild(btnStart);
    container.appendChild(btnPause);
    container.appendChild(btnStop);
    document.body.appendChild(container);
  }

  function createButton(text, bgColor, onClick) {
    const btn = document.createElement("button");
    btn.innerText = text;
    btn.style.cssText = `
      padding: 8px 12px;
      background: ${bgColor};
      color: white;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      font-size: 13px;
      font-weight: 500;
      transition: background 0.2s ease, transform 0.1s ease;
    `;
    btn.addEventListener("mouseenter", () => {
      btn.style.transform = "scale(1.05)";
      btn.style.filter = "brightness(1.1)";
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "scale(1)";
      btn.style.filter = "brightness(1)";
    });
    btn.addEventListener("click", onClick);
    return btn;
  }

  function delay(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  async function waitIfPaused() {
    while (isPaused) {
      await delay(200);
    }
  }

  function isVisible(el) {
    if (!el) return false;
    const style = window.getComputedStyle(el);
    return (
      style.display !== "none" &&
      style.visibility !== "hidden" &&
      el.getClientRects().length > 0
    );
  }

  function waitForElementVisible(selector, callback) {
    const el = document.querySelector(selector);
    if (el && isVisible(el)) {
      callback(el);
      return;
    }
    const observer = new MutationObserver(() => {
      const elNow = document.querySelector(selector);
      if (elNow && isVisible(elNow)) {
        observer.disconnect();
        callback(elNow);
      }
    });
    observer.observe(document, {
      childList: true,
      subtree: true,
      attributes: true,
    });
  }

  async function highlightField(el, value) {
    el.style.backgroundColor = "yellow";
    await delay(500);
    el.value = value;
    el.style.backgroundColor = "#90ee90";
    await delay(500);
    el.style.backgroundColor = "";
  }

  async function fillFormSlowly() {
    const sistole = document.querySelector("#txtmodal_sistole");
    const diastole = document.querySelector("#txtmodal_diastole");
    const tBadan = document.querySelector("#txtmodal_tbadan");
    const bBadan = document.querySelector("#txtmodal_berat");
    const respRate = document.querySelector("#txtmodal_respRate");
    const heartRate = document.querySelector("#txtmodal_heartRate");
    const keluhan = document.querySelector("#txtmodal_keluhan");
    const anamnesa = document.querySelector("#txtmodal_anamnesa");
    const terapiObat = document.querySelector("#txtmodal_terapiMedikamentosa");
    const terapiNonObat = document.querySelector(
      "#txtmodal_terapiNonMedikamentosa",
    );

    let sistoleText = sistole.value.trim();
    let diastoleText = diastole.value.trim();
    let tBadanText = tBadan.value.trim();
    let bBadanText = bBadan.value.trim();
    let respRateText = respRate.value.trim();
    let heartRateText = heartRate.value.trim();
    if (sistoleText == "0") {
      await highlightField(sistole, 120);
    }

    await waitIfPaused();
    if (diastoleText == "0") {
      await highlightField(diastole, 80);
    }

    await waitIfPaused();
    if (tBadanText == "0") {
      await highlightField(tBadan, 165);
    }

    await waitIfPaused();
    if (bBadanText == "0") {
      await highlightField(bBadan, 55);
    }

    await waitIfPaused();
    if (respRateText == "0") {
      await highlightField(respRate, 22);
    }

    await waitIfPaused();
    if (heartRateText == "0") {
      await highlightField(heartRate, 78);
    }

    await waitIfPaused();
    let keluhanText = keluhan.value.trim();
    if (!keluhanText || keluhanText.length < 4) {
      keluhanText = "Kontrol Kesehatan";
      await highlightField(keluhan, keluhanText);
      await highlightField(anamnesa, keluhanText);
    } else {
      await highlightField(keluhan, keluhanText);
      if (keluhanText.length < 10) {
        await highlightField(anamnesa, "Kontrol Kesehatan");
      } else {
        await highlightField(anamnesa, keluhanText);
      }
    }

    await waitIfPaused();
    let terapiObatText = terapiObat.value.trim();
    if (!terapiObatText) {
      await highlightField(terapiObat, "Paracetamol");
    } else if (terapiObatText.length < 4) {
      await highlightField(terapiObat, terapiObatText + ", Paracetamol");
    }

    await waitIfPaused();
    if (!terapiNonObat.value.trim()) {
      await highlightField(terapiNonObat, "Konseling");
    }
  }

  function waitForPopupClose(callback) {
    const field = document.querySelector("#txtmodal_keluhan");
    if (!field || !isVisible(field)) {
      callback();
      return;
    }
    const modal = field.closest(".modal") || field;
    const done = (() => {
      let called = false;
      return () => {
        if (called) return;
        called = true;
        observer.disconnect();
        clearInterval(poll);
        clearTimeout(fallback);
        callback();
      };
    })();

    const observer = new MutationObserver(() => {
      const f = document.querySelector("#txtmodal_keluhan");
      if (!f || !isVisible(f) || (modal !== f && !isVisible(modal))) {
        done();
      }
    });

    observer.observe(document, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["style", "class", "aria-hidden"],
    });

    const poll = setInterval(() => {
      const f = document.querySelector("#txtmodal_keluhan");
      if (!f || !isVisible(f) || (modal !== f && !isVisible(modal))) {
        done();
      }
    }, 200);

    const fallback = setTimeout(() => {
      console.warn("Fallback close terpanggil.");
      done();
    }, 8000);
  }

  function startAutoUpdate() {
    console.log("Mulai proses update otomatis...");
    stopRequested = false;
    isPaused = false;
    processNextUpdateButton();
  }

  function processNextUpdateButton() {
    if (stopRequested) {
      console.log("Proses dihentikan.");
      return;
    }
    const updateBtn =
      document.querySelector(".btn.btnView.btn-default.btn-xs") ||
      document.querySelector(".btn.btnView");
    if (!updateBtn) {
      console.log("Tidak ada tombol update lagi. Proses selesai.");
      return;
    }

    try {
      updateBtn.style.outline = "2px solid #ffeb3b";
      updateBtn.style.backgroundColor = "#fff59d";
      updateBtn.scrollIntoView({ behavior: "smooth", block: "center" });
    } catch (e) {}

    updateBtn.click();
    console.log(
      "Klik tombol update:",
      updateBtn.title || updateBtn.textContent?.trim(),
    );

    waitForElementVisible("#txtmodal_keluhan", async () => {
      console.log("Popup siap, mulai isi form...");
      await fillFormSlowly();

      await waitIfPaused();
      const simpanBtn = document.querySelector("#btn_simpan_modal_updatedata");
      if (!simpanBtn) {
        console.warn("Tombol Simpan tidak ditemukan.");
        setTimeout(processNextUpdateButton, 800);
        return;
      }
      simpanBtn.click();
      console.log("Klik Simpan...");

      waitForPopupClose(() => {
        console.log("Popup tertutup. Lanjut item berikut.");
        try {
          const group = updateBtn.closest(".btn-group");
          if (group && group.isConnected) group.remove();
        } catch (e) {}
        setTimeout(processNextUpdateButton, 600);
      });
    });
  }
  addControlButtons();
})();
