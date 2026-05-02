import { Incident } from "@/types/incident";

export const mockIncidents: Incident[] = [
  {
    id: "incident_001",
    title: "Customer charged but order not confirmed",
    description:
      "Payment failed during checkout. Amount was deducted from the customer account but order was not created.",
    system_module: "Payment Gateway",
    channel: "Web",
    country_region: "UK",
    customer_impact: "High",
    status: "Open",
    severity_user_selected: "High",
    created_at: "2026-05-01T10:00:00Z",
    last_updated_at: "2026-05-01T10:05:00Z",

    incident_type: "Payment Failure",
    subcategory: "Customer charged without order confirmation",
    priority: "High",
    risk_level: "High",
    risk_score: 78,

    financial_impact: "High",
    system_impact: "Medium",
    compliance_sensitivity: "Medium",
    workaround_available: "Partial",

    sla_status: "At risk",
    sla_due_at: "2026-05-01T18:00:00Z",

    suggested_owner: "Payments Operations / Application Support",
    recommended_action:
      "Check payment gateway logs, confirm settlement status and prepare customer communication.",
    stakeholder_summary:
      "A customer-facing payment issue requires urgent triage because the customer appears to have been charged without order confirmation.",

    escalation_required: true,
    confidence_score: 0.88,
    needs_human_review: false,

    source: "Demo data",
  },
  {
    id: "incident_002",
    title: "KYC approved but account still blocked",
    description:
      "Customer identity verification has been approved, but the customer cannot access account features.",
    system_module: "KYC / Onboarding",
    channel: "Mobile App",
    country_region: "Germany",
    customer_impact: "Medium",
    status: "In Progress",
    severity_user_selected: "Medium",
    created_at: "2026-05-01T09:15:00Z",
    last_updated_at: "2026-05-01T09:45:00Z",

    incident_type: "KYC / Verification Issue",
    subcategory: "Approved verification not reflected in account state",
    priority: "Medium",
    risk_level: "Medium",
    risk_score: 56,

    financial_impact: "Low",
    system_impact: "Medium",
    compliance_sensitivity: "High",
    workaround_available: "Partial",

    sla_status: "On track",
    sla_due_at: "2026-05-02T09:15:00Z",

    suggested_owner: "KYC Operations / Customer Onboarding Support",
    recommended_action:
      "Check onboarding status sync and confirm whether account state was updated after KYC approval.",
    stakeholder_summary:
      "A KYC status mismatch is preventing the customer from accessing account features after verification approval.",

    escalation_required: false,
    confidence_score: 0.84,
    needs_human_review: false,

    source: "Demo data",
  },
  {
    id: "incident_003",
    title: "Payment provider API timeout",
    description:
      "Checkout requests are intermittently failing due to API timeout errors from the payment provider.",
    system_module: "Payment Provider API",
    channel: "API",
    country_region: "Netherlands",
    customer_impact: "High",
    status: "Open",
    severity_user_selected: "Critical",
    created_at: "2026-05-01T08:30:00Z",
    last_updated_at: "2026-05-01T08:45:00Z",

    incident_type: "API Error",
    subcategory: "Payment provider timeout during checkout",
    priority: "Critical",
    risk_level: "Critical",
    risk_score: 86,

    financial_impact: "High",
    system_impact: "High",
    compliance_sensitivity: "Medium",
    workaround_available: "No",

    sla_status: "Escalation required",
    sla_due_at: "2026-05-01T12:30:00Z",

    suggested_owner: "Payments Engineering / Application Support",
    recommended_action:
      "Escalate to payments engineering and contact the payment provider to confirm service availability.",
    stakeholder_summary:
      "Intermittent API timeout errors are affecting checkout payments and may cause failed or delayed customer transactions.",

    escalation_required: true,
    confidence_score: 0.91,
    needs_human_review: false,

    source: "Demo data",
  },
  {
    id: "incident_004",
    title: "Ledger balance mismatch after settlement",
    description:
      "Daily reconciliation identified a mismatch between internal ledger balance and settlement report.",
    system_module: "Reconciliation",
    channel: "Back Office",
    country_region: "UK",
    customer_impact: "Low",
    status: "Open",
    severity_user_selected: "Medium",
    created_at: "2026-05-01T07:00:00Z",
    last_updated_at: "2026-05-01T07:20:00Z",

    incident_type: "Reconciliation Mismatch",
    subcategory: "Ledger and settlement report discrepancy",
    priority: "Medium",
    risk_level: "Medium",
    risk_score: 59,

    financial_impact: "Medium",
    system_impact: "Low",
    compliance_sensitivity: "Medium",
    workaround_available: "Partial",

    sla_status: "At risk",
    sla_due_at: "2026-05-02T07:00:00Z",

    suggested_owner: "Finance Operations / Reconciliation Support",
    recommended_action:
      "Compare ledger entries, settlement files and transaction references for the affected batch.",
    stakeholder_summary:
      "A reconciliation mismatch has been detected between the internal ledger and settlement report, requiring finance operations review.",

    escalation_required: false,
    confidence_score: 0.82,
    needs_human_review: false,

    source: "Demo data",
  },
];
