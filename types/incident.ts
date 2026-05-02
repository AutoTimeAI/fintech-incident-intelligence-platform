export type Priority = "Critical" | "High" | "Medium" | "Low";

export type RiskLevel = "Critical" | "High" | "Medium" | "Low";

export type ImpactLevel = "High" | "Medium" | "Low" | "None";

export type SLAStatus =
  | "On track"
  | "At risk"
  | "Breached"
  | "Escalation required";

export type IncidentStatus = "Open" | "In Progress" | "Resolved" | "Closed";

export type WorkaroundAvailability = "No" | "Partial" | "Yes";

export type IncidentCategory =
  | "Payment Failure"
  | "Transaction Delay"
  | "Account Access Issue"
  | "KYC / Verification Issue"
  | "API Error"
  | "Reconciliation Mismatch"
  | "Refund / Settlement Issue"
  | "System Outage"
  | "Security-Sensitive Issue"
  | "Customer Support Escalation"
  | "Data Mismatch"
  | "Unknown / Needs Review";

export interface Incident {
  id: string;
  title: string;
  description: string;
  system_module: string;
  channel: string;
  country_region: string;
  customer_impact: Exclude<ImpactLevel, "None">;
  status: IncidentStatus;
  severity_user_selected: Priority;
  created_at: string;
  last_updated_at: string;

  incident_type: IncidentCategory;
  subcategory: string;
  priority: Priority;
  risk_level: RiskLevel;
  risk_score: number;

  financial_impact: ImpactLevel;
  system_impact: ImpactLevel;
  compliance_sensitivity: ImpactLevel;
  workaround_available: WorkaroundAvailability;

  sla_status: SLAStatus;
  sla_due_at: string;

  suggested_owner: string;
  recommended_action: string;
  stakeholder_summary: string;

  escalation_required: boolean;
  confidence_score: number;
  needs_human_review: boolean;

  source: "Manual entry" | "Imported" | "Demo data";
}
