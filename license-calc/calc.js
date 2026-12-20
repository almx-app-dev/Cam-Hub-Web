// Cam Hub license calculator: the form on the manual's "Plans and limits" chapter.
//
// site.js loads this file (and rules.js, calc.css) when that chapter is shown and calls
// CamHubLicenseCalc.mount(article, language). The calculator goes right before "What counts toward the limits"
// (#plans-count). Front-end only; nothing is sent anywhere. Prices are never shown: they differ by App Store region,
// so the calculator names plans and what they let the customer use, as the app does.
//
// Texts: license-calc/strings.js, all eleven site languages (a language it lacks falls back to English).
(function () {
  "use strict";

  const MAX_RECORDERS = 64;
  const MAX_COUNT = 9999;
  const fill = (text, values) => (typeof text === "function"
    ? text(values)
    : text.replace(/\{(\w+)\}/g, (m, key) => (key in values ? values[key] : m)));

  function el(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs)) {
      if (key === "text") node.textContent = value;
      else if (key === "className") node.className = value;
      else node.setAttribute(key, value);
    }
    for (const child of [].concat(children)) if (child != null) node.append(child);
    return node;
  }

  // State survives switching chapters within one page view (the chapter's markup is rebuilt each time).
  const state = { standalone: 0, recorders: [] };
  let uid = 0;

  function mount(article, language) {
    const R = window.CamHubLicenseRules;
    const STRINGS = window.CamHubLicenseCalcStrings;
    const anchor = article && article.querySelector("#plans-count");
    if (!R || !STRINGS || !anchor || article.querySelector(".license-calc")) return;
    const lang = STRINGS[language] ? language : "en";
    const t = STRINGS[lang];
    const id = `lc${(uid += 1)}`;

    const root = el("section", { className: "license-calc", id: "plans-calculator", "aria-labelledby": `${id}-title` });
    if (lang !== language) { root.lang = "en"; root.dir = "ltr"; }
    const heading = el("h3", { id: `${id}-title`, text: t.title });
    const form = el("form", { className: "lc-form", novalidate: "" });
    form.addEventListener("submit", (event) => event.preventDefault());

    const standaloneInput = el("input", {
      id: `${id}-standalone`, type: "number", inputmode: "numeric", min: "0", max: String(MAX_COUNT), step: "1",
      value: String(state.standalone)
    });
    const standaloneRow = el("div", { className: "lc-field" }, [
      el("label", { for: `${id}-standalone`, text: t.standalone }),
      standaloneInput
    ]);

    const list = el("ol", { className: "lc-recorders" });
    const empty = el("p", { className: "lc-empty", text: t.noRecorders });
    const addButton = el("button", { type: "button", className: "guide-button lc-add", text: `+ ${t.addRecorder}` });
    const recorders = el("fieldset", { className: "lc-fieldset" }, [
      el("legend", { text: t.recordersLegend }), el("p", { className: "lc-hint", text: t.orderHint }), list, empty, addButton
    ]);
    form.append(standaloneRow, recorders);

    const result = el("div", { className: "lc-result", "aria-live": "polite" });
    root.append(heading, el("p", { text: t.intro }), el("div", { className: "lc-grid" }, [form, result]),
      el("p", { className: "lc-footnote", text: t.footnote }));

    const count = (value) => {
      const n = Math.floor(Number(value));
      return Number.isFinite(n) && n > 0 ? Math.min(n, MAX_COUNT) : 0;
    };
    const productLine = (ids) => ids.map((p) => t.products[p].name).join(t.plus);

    function usesText(r) {
      const values = { s: r.standalone, r: r.recorders, rc: r.recorderCameras };
      const total = R.totals(state);
      if (total.recorders === 0) return fill(t.usesStandaloneOnly, values);
      if (total.standalone === 0) return fill(t.usesRecordersOnly, values);
      return fill(t.uses, values);
    }

    function optionCard(option, suggested, totals) {
      const products = el("ul", { className: "lc-products" }, option.products.map((p) => el("li", {}, [
        el("strong", { text: t.products[p].name }),
        el("span", { className: "lc-billing", text: t.products[p].billing }),
        el("span", { className: "lc-detail", text: t.products[p].detail })
      ])));
      return el("div", { className: suggested ? "lc-option is-suggested" : "lc-option" }, [
        products,
        el("p", { className: "lc-covers", text: fill(t.coversAll, { total: totals.cameras }) }),
        el("p", { className: "lc-uses", text: usesText(option.result) })
      ]);
    }

    function renderRecorders() {
      list.replaceChildren(...state.recorders.map((cameras, index) => {
        const n = index + 1;
        const input = el("input", {
          id: `${id}-rec-${n}`, type: "number", inputmode: "numeric", min: "0", max: String(MAX_COUNT), step: "1",
          value: String(cameras)
        });
        input.addEventListener("input", () => { state.recorders[index] = count(input.value); renderResult(); });
        const remove = el("button", { type: "button", className: "lc-remove", "aria-label": fill(t.removeRecorderLabel, { n }), text: t.removeRecorder });
        remove.addEventListener("click", () => {
          state.recorders.splice(index, 1);
          renderRecorders();
          renderResult();
          const inputs = list.querySelectorAll("input");
          (inputs[Math.min(index, inputs.length - 1)] || addButton).focus();
        });
        return el("li", { className: "lc-recorder" }, [
          el("label", { for: input.id }, [
            el("span", { className: "lc-rec-name", text: fill(t.recorderName, { n }) }),
            el("span", { className: "lc-rec-question", text: t.recorderQuestion })
          ]),
          input, remove
        ]);
      }));
      empty.hidden = state.recorders.length > 0;
      addButton.disabled = state.recorders.length >= MAX_RECORDERS;
    }

    function renderResult() {
      const answer = R.recommend(state);
      const { totals } = answer;
      const parts = [];
      if (totals.cameras === 0) {
        result.replaceChildren(el("p", { className: "lc-summary", text: t.startHint }));
        return;
      }
      parts.push(el("p", { className: "lc-summary", text: fill(totals.recorders ? t.summary : t.summaryNoRecorders, {
        total: totals.cameras, s: totals.standalone, r: totals.recorders, rc: totals.recorderCameras
      }) }));
      const freeText = answer.freeCovers
        ? fill(t.freeAll, { total: totals.cameras })
        : fill(t.freeSome, { used: answer.free.cameras, total: totals.cameras });
      parts.push(el("div", { className: answer.freeCovers ? "lc-free is-enough" : "lc-free" }, [
        el("h4", { text: t.freeTitle }), el("p", { text: freeText })
      ]));
      if (answer.options.length) {
        parts.push(el("h4", { text: t.suggestedTitle }), optionCard(answer.options[0], true, totals));
        if (answer.options.length > 1) {
          parts.push(el("h4", { text: t.othersTitle }),
            el("div", { className: "lc-others" }, answer.options.slice(1).map((o) => optionCard(o, false, totals))));
        }
      } else if (answer.best) {
        parts.push(el("div", { className: "lc-none" }, [
          el("h4", { text: t.noneTitle }),
          el("p", { text: fill(t.noneBody, { used: answer.best.result.cameras, total: totals.cameras, combo: productLine(answer.best.products) }) })
        ]));
      }
      result.replaceChildren(...parts);
    }

    standaloneInput.addEventListener("input", () => { state.standalone = count(standaloneInput.value); renderResult(); });
    addButton.addEventListener("click", () => {
      if (state.recorders.length >= MAX_RECORDERS) return;
      state.recorders.push(4);
      renderRecorders();
      renderResult();
      const inputs = list.querySelectorAll("input");
      if (inputs.length) { inputs[inputs.length - 1].focus(); inputs[inputs.length - 1].select(); }
    });

    renderRecorders();
    renderResult();
    anchor.before(root);
  }

  window.CamHubLicenseCalc = { mount };
})();
