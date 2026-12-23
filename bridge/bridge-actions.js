// Public read actions shared with any Open Agentic Website through the action bridge.
// Runs in a hidden cross-origin iframe with zero DOM access, importing only RightsData.
import { RightsData } from "../data.js";

class BridgeActions {
  // Public statutory information only, identical to what the public web page displays.
  static EVERY_SITE = ["*"];

  static registerActions(actions) {
    actions.register({
      name: "list_rights_topics",
      description:
        "List all consumer and passenger rights topics, jurisdictions, citations, and deadlines published by Rights Atlas. Changes nothing.",
      effect: "read",
      availability: "bridge",
      callerOrigins: BridgeActions.EVERY_SITE,
      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false,
      },
      execute: () => RightsData.listTopics(),
    });

    actions.register({
      name: "lookup_consumer_rights",
      description:
        "Look up verified statutory consumer or passenger rights rules by jurisdiction (EU, UK, US, MULTI, or ALL) and category (flight, subscription, contract, deposit, or all). Changes nothing.",
      effect: "read",
      availability: "bridge",
      callerOrigins: BridgeActions.EVERY_SITE,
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
      execute: (args) => RightsData.lookupRights(args),
    });

    actions.register({
      name: "calculate_flight_compensation",
      description:
        "Calculate deterministic EU261 or UK261 statutory flight compensation based on jurisdiction (EU or UK), distance_km, delay_hours, and optional notice_days. Changes nothing.",
      effect: "read",
      availability: "bridge",
      callerOrigins: BridgeActions.EVERY_SITE,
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
            description: "Optional days of cancellation notice given by airline.",
          },
        },
      },
      execute: (args) => RightsData.calculateFlightCompensation(args),
    });
  }
}

export const registerActions = BridgeActions.registerActions;
