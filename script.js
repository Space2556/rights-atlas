// Rights Atlas page module.
// Exports App.page so both the manual UI and site-actions.js share one deterministic source.
import { RightsData } from "./data.js";

export class App {
  static page = {
    activeJurisdiction: "ALL",
    activeCategory: "all",
    lastCalc: null,

    listRightsTopics() {
      return RightsData.listTopics();
    },

    lookupConsumerRights(args = {}) {
      const result = RightsData.lookupRights(args);
      if (result.ok) {
        this.activeJurisdiction = String(args.jurisdiction || "ALL").trim().toUpperCase() || "ALL";
        this.activeCategory = String(args.category || "all").trim().toLowerCase() || "all";
        if (typeof document !== "undefined") {
          App.renderFilterState();
          App.renderRules(result.rules);
        }
      }
      return result;
    },

    calculateFlightCompensation(args = {}) {
      const result = RightsData.calculateFlightCompensation(args);
      if (result.ok) {
        this.lastCalc = result;
        if (typeof document !== "undefined") {
          App.renderCalcResult(result);
        }
      }
      return result;
    },
  };

  static init() {
    if (typeof document === "undefined") return;
    const jurSel = document.querySelector("#filter-jurisdiction");
    const catSel = document.querySelector("#filter-category");
    const applyFilter = () => {
      App.page.lookupConsumerRights({
        jurisdiction: jurSel?.value || "ALL",
        category: catSel?.value || "all",
      });
    };
    jurSel?.addEventListener("change", applyFilter);
    catSel?.addEventListener("change", applyFilter);

    const calcForm = document.querySelector("#flight-calc-form");
    calcForm?.addEventListener("submit", (ev) => {
      ev.preventDefault();
      const jur = document.querySelector("#calc-jur")?.value || "EU";
      const dist = document.querySelector("#calc-distance")?.value || "344";
      const delay = document.querySelector("#calc-delay")?.value || "4";
      const noticeRaw = document.querySelector("#calc-notice")?.value ?? "";
      const out = App.page.calculateFlightCompensation({
        jurisdiction: jur,
        distance_km: Number(dist),
        delay_hours: Number(delay),
        notice_days: noticeRaw === "" ? undefined : Number(noticeRaw),
      });
      if (!out.ok) {
        App.renderCalcError(out.reason);
      }
    });

    App.renderRules(RightsData.RULES);
    App.renderCalcResult(
      App.page.calculateFlightCompensation({
        jurisdiction: "UK",
        distance_km: 344,
        delay_hours: 4,
        notice_days: 0,
      })
    );
  }

  static renderFilterState() {
    const jurSel = document.querySelector("#filter-jurisdiction");
    const catSel = document.querySelector("#filter-category");
    if (jurSel) jurSel.value = App.page.activeJurisdiction;
    if (catSel) catSel.value = App.page.activeCategory;
  }

  static renderRules(rules) {
    const container = document.querySelector("#rules-list");
    if (!container) return;
    container.innerHTML = "";
    for (const r of rules) {
      const card = document.createElement("article");
      card.className = "rule-card";

      const meta = document.createElement("div");
      meta.className = "rule-meta";
      const jBadge = document.createElement("span");
      jBadge.className = "badge badge-jur";
      jBadge.textContent = r.jurisdiction;
      const cBadge = document.createElement("span");
      cBadge.className = "badge badge-cat";
      cBadge.textContent = r.category.toUpperCase();
      meta.append(jBadge, cBadge);

      const h3 = document.createElement("h3");
      h3.textContent = r.title;

      const cite = document.createElement("p");
      cite.className = "rule-cite";
      cite.textContent = r.citation;

      const sum = document.createElement("p");
      sum.className = "rule-summary";
      sum.textContent = r.summary;

      const ul = document.createElement("ul");
      ul.className = "rule-remedies";
      for (const rem of r.remedies) {
        const li = document.createElement("li");
        li.textContent = rem;
        ul.append(li);
      }

      const foot = document.createElement("div");
      foot.className = "rule-foot";
      const dl = document.createElement("span");
      dl.textContent = `Window: ${r.deadline}`;
      const src = document.createElement("a");
      src.href = r.sourceUrl;
      src.target = "_blank";
      src.rel = "noreferrer";
      src.textContent = "Official reference";
      foot.append(dl, src);

      card.append(meta, h3, cite, sum, ul, foot);
      container.append(card);
    }
  }

  static renderCalcResult(res) {
    const box = document.querySelector("#calc-output");
    if (!box) return;
    box.className = res.eligible ? "calc-result ok" : "calc-result no";
    box.innerHTML = "";

    const head = document.createElement("div");
    head.className = "calc-amount";
    head.textContent = res.eligible
      ? `${res.currency} ${res.compensation_amount} statutory compensation`
      : `No lump sum owed (${res.currency} 0)`;

    const reason = document.createElement("p");
    reason.textContent = res.trigger_reason;

    const details = document.createElement("p");
    details.className = "calc-meta";
    details.textContent = `${res.citation} | Band: ${res.distance_band} | ${res.voucher_note}`;

    box.append(head, reason, details);
  }

  static renderCalcError(msg) {
    const box = document.querySelector("#calc-output");
    if (!box) return;
    box.className = "calc-result no";
    box.textContent = msg;
  }
}

if (typeof document !== "undefined") {
  App.init();
}
