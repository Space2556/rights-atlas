// Public statutory consumer and passenger rights registry.
// Shared directly between the page UI, site-actions.js, and bridge/bridge-actions.js.
// Zero DOM dependencies so it runs cleanly inside hidden cross-origin bridge frames.

export class RightsData {
  static DISCLAIMER =
    "General public statutory information only, not formal legal representation or legal advice. Always verify current thresholds with the relevant national regulator.";

  static RULES = [
    {
      id: "eu_flight_261",
      jurisdiction: "EU",
      category: "flight",
      title: "EU Flight Delay and Cancellation Compensation (EC 261/2004)",
      citation: "Regulation (EC) No 261/2004, Articles 5, 7, and 8",
      deadline: "Claim windows vary by member state (typically 2 to 6 years).",
      summary:
        "Applies to flights departing any EU airport and EU carrier flights arriving in the EU. Passengers delayed 3+ hours at arrival or cancelled with under 14 days notice may owe statutory lump sum compensation, plus refund or re-routing in cash (you do not have to accept a voucher).",
      remedies: [
        "Under 1,500 km: EUR 250 compensation",
        "1,500 km to 3,500 km: EUR 400 compensation",
        "Over 3,500 km (outside EU): EUR 600 compensation",
        "Refund to original payment method within 7 days for cancelled flights (vouchers require written passenger agreement)",
        "Meals, refreshments, and hotel care during extended waits",
      ],
      sourceUrl: "https://europa.eu/youreurope/citizens/travel/passenger-rights/air/index_en.htm",
    },
    {
      id: "uk_flight_261",
      jurisdiction: "UK",
      category: "flight",
      title: "UK Air Passenger Rights (UK261)",
      citation: "Air Passenger Rights and Air Travel Organisers' Licensing (Amendment) (EU Exit) Regulations 2019",
      deadline: "Generally up to 6 years in England, Wales, and Northern Ireland (5 years in Scotland).",
      summary:
        "Applies to flights departing UK airports or arriving in the UK on UK/EU carriers. Mirrors EU261 protections in GBP with statutory cash compensation for 3+ hour arrival delays or short notice cancellations unless extraordinary circumstances apply.",
      remedies: [
        "Under 1,500 km: GBP 220 compensation",
        "1,500 km to 3,500 km: GBP 350 compensation",
        "Over 3,500 km: GBP 520 compensation",
        "Full refund in cash within 7 days if you choose not to travel after cancellation",
        "Duty of care (food, communication, accommodation) regardless of extraordinary circumstances",
      ],
      sourceUrl: "https://www.caa.co.uk/passengers-and-public/resolving-travel-problems/delays-and-cancellations/",
    },
    {
      id: "eu_withdrawal_14d",
      jurisdiction: "EU",
      category: "subscription",
      title: "EU 14 Day Distance Contract Cooling Off Right",
      citation: "Directive 2011/83/EU (Consumer Rights Directive), Articles 9 to 14",
      deadline: "14 calendar days from conclusion of a service contract or receipt of goods.",
      summary:
        "Consumers buying online or by distance contract generally have 14 days to cancel without penalty or reason. Traders must refund all standard payments within 14 days of withdrawal notice. Auto renewals and hidden add-ons require clear affirmative consent.",
      remedies: [
        "Cancel online purchases or eligible subscriptions within 14 days",
        "Full refund within 14 days using original payment method",
        "No hidden pre-ticked boxes or surprise recurring charges allowed",
        "National consumer protection authorities handle unfair renewal clauses",
      ],
      sourceUrl: "https://europa.eu/youreurope/citizens/consumers/shopping/guarantees-returns/index_en.htm",
    },
    {
      id: "uk_consumer_rights_2015",
      jurisdiction: "UK",
      category: "contract",
      title: "UK Consumer Rights Act 2015 (Faulty Goods and Unfair Terms)",
      citation: "Consumer Rights Act 2015, Parts 1 and 2 (Sections 9, 22, and 62)",
      deadline: "30 days short term right to reject faulty goods; up to 6 years for contract claims.",
      summary:
        "Goods must be of satisfactory quality, fit for purpose, and as described. Services must be performed with reasonable care and skill. Unfair contract terms that create a significant imbalance to a consumer's detriment (such as punitive one-sided cancellation traps) are not binding.",
      remedies: [
        "Full refund within 30 days for faulty goods",
        "Repair or replacement after 30 days, then price reduction or final rejection",
        "Unfair fine print terms (excessive lock-ins or unilateral fee hikes) are unenforceable under Section 62",
        "Repeat performance or price reduction for defective services",
      ],
      sourceUrl: "https://www.legislation.gov.uk/ukpga/2015/15/contents",
    },
    {
      id: "us_subscription_ftc",
      jurisdiction: "US",
      category: "subscription",
      title: "US Subscription Cancellation and Chargeback Protections",
      citation: "ROSCA (15 U.S.C. 8401 et seq.) and Fair Credit Billing Act (15 U.S.C. 1666)",
      deadline: "Credit card billing error notices must be sent within 60 days of statement date.",
      summary:
        "Under US federal law (ROSCA), online negative option subscriptions must clearly disclose all material terms before charging, obtain express informed consent, and offer simple cancellation mechanisms. Unauthorized or deceptive charges can be disputed through your card issuer.",
      remedies: [
        "Demand immediate cancellation and refund citing lack of clear renewal disclosure",
        "File a written billing error dispute with your credit card issuer within 60 days",
        "Card issuer must acknowledge dispute within 30 days and investigate within 2 billing cycles",
        "Report deceptive recurring billing practices to the FTC at ReportFraud.ftc.gov",
      ],
      sourceUrl: "https://consumer.ftc.gov/articles/getting-out-unwanted-subscriptions",
    },
    {
      id: "tenancy_deposits_global",
      jurisdiction: "MULTI",
      category: "deposit",
      title: "Security Deposit Return Windows (UK, California, New York, Germany)",
      citation: "UK Housing Act 2004; CA Civ. Code 1950.5; NY GOL 7-108; Germany BGB 551",
      deadline: "UK: 10 days after agreement; NY: 14 days; CA: 21 days; DE: reasonable inspection window (max 3 months net rent cap).",
      summary:
        "Landlords cannot keep security deposits indefinitely or deduct normal wear and tear. Most jurisdictions require itemized receipts for any claimed repair costs and enforce strict return deadlines after move out.",
      remedies: [
        "UK: Deposits must sit in TDP, DPS, or MyDeposits; undisputed sum returned within 10 days",
        "California (US): Itemized statement plus receipts and balance due within 21 days of move out",
        "New York (US): Itemized statement and balance due within 14 days, or landlord forfeits right to keep deposit",
        "Germany: Maximum deposit is 3 months cold rent; landlord must account for actual itemized costs and interest",
      ],
      sourceUrl: "https://www.gov.uk/tenancy-deposit-protection",
    },
  ];

  static listTopics() {
    return {
      ok: true,
      disclaimer: RightsData.DISCLAIMER,
      jurisdictions: ["EU", "UK", "US", "MULTI"],
      categories: ["flight", "subscription", "contract", "deposit"],
      count: RightsData.RULES.length,
      topics: RightsData.RULES.map((r) => ({
        id: r.id,
        jurisdiction: r.jurisdiction,
        category: r.category,
        title: r.title,
        citation: r.citation,
        deadline: r.deadline,
      })),
    };
  }

  static lookupRights(args = {}) {
    const rawJur = String(args.jurisdiction || "").trim().toUpperCase();
    const rawCat = String(args.category || "").trim().toLowerCase();

    const validJurs = ["EU", "UK", "US", "MULTI", "ALL", ""];
    const validCats = ["flight", "subscription", "contract", "deposit", "all", ""];

    if (!validJurs.includes(rawJur)) {
      return {
        ok: false,
        field: "jurisdiction",
        reason: `Unknown jurisdiction "${rawJur}". Use EU, UK, US, MULTI, or ALL.`,
      };
    }
    if (!validCats.includes(rawCat)) {
      return {
        ok: false,
        field: "category",
        reason: `Unknown category "${rawCat}". Use flight, subscription, contract, deposit, or all.`,
      };
    }

    const matches = RightsData.RULES.filter((r) => {
      const jurOk = !rawJur || rawJur === "ALL" || r.jurisdiction === rawJur || r.jurisdiction === "MULTI";
      const catOk = !rawCat || rawCat === "all" || r.category === rawCat;
      return jurOk && catOk;
    });

    if (matches.length === 0) {
      return {
        ok: false,
        reason: `No statutory rule matched jurisdiction=${rawJur || "ALL"} and category=${rawCat || "all"}.`,
      };
    }

    return {
      ok: true,
      disclaimer: RightsData.DISCLAIMER,
      count: matches.length,
      rules: matches,
    };
  }

  static calculateFlightCompensation(args = {}) {
    const jur = String(args.jurisdiction || "EU").trim().toUpperCase();
    if (jur !== "EU" && jur !== "UK") {
      return {
        ok: false,
        field: "jurisdiction",
        reason: `Flight calculator supports EU or UK statutory rules only (received "${jur}").`,
      };
    }

    const distance = Number(args.distance_km);
    const delayHours = Number(args.delay_hours ?? 0);
    const noticeDays = args.notice_days === undefined || args.notice_days === "" || args.notice_days === null
      ? null
      : Number(args.notice_days);

    if (!Number.isFinite(distance) || distance <= 0 || distance > 25000) {
      return {
        ok: false,
        field: "distance_km",
        reason: "distance_km must be a positive number between 1 and 25000.",
      };
    }
    if (!Number.isFinite(delayHours) || delayHours < 0 || delayHours > 240) {
      return {
        ok: false,
        field: "delay_hours",
        reason: "delay_hours must be between 0 and 240.",
      };
    }
    if (noticeDays !== null && (!Number.isFinite(noticeDays) || noticeDays < 0 || noticeDays > 365)) {
      return {
        ok: false,
        field: "notice_days",
        reason: "notice_days must be between 0 and 365 when provided.",
      };
    }

    const isShortNoticeCancel = noticeDays !== null && noticeDays < 14;
    const isEligibleDelay = delayHours >= 3;
    const eligible = isEligibleDelay || isShortNoticeCancel;

    const currency = jur === "UK" ? "GBP" : "EUR";
    const tiers = jur === "UK" ? [220, 350, 520] : [250, 400, 600];
    let amount = 0;
    let band = "N/A";
    if (distance <= 1500) {
      amount = tiers[0];
      band = "Under or equal to 1,500 km";
    } else if (distance <= 3500) {
      amount = tiers[1];
      band = "1,501 km to 3,500 km";
    } else {
      amount = tiers[2];
      band = "Over 3,500 km";
    }

    const citation =
      jur === "UK"
        ? "UK261 (Air Passenger Rights Regulations 2019)"
        : "EU Regulation (EC) No 261/2004, Articles 5 and 7";

    return {
      ok: true,
      jurisdiction: jur,
      citation,
      distance_km: distance,
      distance_band: band,
      delay_hours: delayHours,
      notice_days: noticeDays,
      eligible,
      compensation_amount: eligible ? amount : 0,
      currency,
      trigger_reason: eligible
        ? isShortNoticeCancel
          ? `Cancellation notice (${noticeDays} days) is under 14 days.`
          : `Arrival delay (${delayHours} hours) meets the 3 hour threshold.`
        : "Neither 3+ hour arrival delay nor under 14 day cancellation notice was met.",
      voucher_note:
        "If your flight was cancelled, airlines cannot force you to accept a voucher instead of a cash refund to your original payment method.",
      caveat:
        "Airlines may be exempt from lump sum compensation if the disruption was caused by proven extraordinary circumstances (such as severe weather or air traffic control strikes), though refund and duty of care still apply.",
      disclaimer: RightsData.DISCLAIMER,
    };
  }
}
