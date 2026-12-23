// Registers Rights Atlas read-only actions with the Open Agentic Web browser runtime.
import { App } from "./script.js";

class SiteActions {
  static registerActions(actions) {
    actions.register({
      name: "list_rights_topics",
      description:
        "List all consumer and passenger rights topics, jurisdictions, citations, and deadlines published by Rights Atlas. Call this first when unsure what jurisdictions or categories exist.",
      effect: "read",
      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false,
      },
      execute: () => App.page.listRightsTopics(),
    });

    actions.register({
      name: "lookup_consumer_rights",
      description:
        "Look up verified statutory consumer or passenger rights rules by jurisdiction (EU, UK, US, MULTI, or ALL) and category (flight, subscription, contract, deposit, or all). Returns citations, deadlines, remedies, and official reference links.",
      effect: "read",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        properties: {
          jurisdiction: {
            type: "string",
            enum: ["EU", "UK", "US", "MULTI", "ALL"],
            description: "Jurisdiction code to filter by.",
          },
          category: {
            type: "string",
            enum: ["flight", "subscription", "contract", "deposit", "all"],
            description: "Rights category to filter by.",
          },
        },
      },
      execute: (args) => App.page.lookupConsumerRights(args),
    });

    actions.register({
      name: "calculate_flight_compensation",
      description:
        "Calculate deterministic EU261 or UK261 statutory flight compensation based on jurisdiction (EU or UK), flight distance in km, arrival delay hours, and optional cancellation notice days. Also returns voucher vs cash refund rules.",
      effect: "read",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["jurisdiction", "distance_km", "delay_hours"],
        properties: {
          jurisdiction: {
            type: "string",
            enum: ["EU", "UK"],
            description: "Statutory regime: EU (EUR) or UK (GBP).",
          },
          distance_km: {
            type: "number",
            minimum: 1,
            maximum: 25000,
            description: "Approximate great-circle flight distance in kilometers.",
          },
          delay_hours: {
            type: "number",
            minimum: 0,
            maximum: 240,
            description: "Delay at final destination in hours.",
          },
          notice_days: {
            type: "number",
            minimum: 0,
            maximum: 365,
            description: "Optional days of cancellation notice given by airline before departure.",
          },
        },
      },
      execute: (args) => App.page.calculateFlightCompensation(args),
    });
  }
}

export const registerActions = SiteActions.registerActions;
