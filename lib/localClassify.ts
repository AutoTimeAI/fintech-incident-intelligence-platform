import {
  IncidentCategory,
  ImpactLevel,
  Priority,
  WorkaroundAvailability,
} from "@/types/incident";

export interface LocalClassificationResult {
  incident_type: IncidentCategory;
  priority: Priority;
  financial_impact: ImpactLevel;
  system_impact: ImpactLevel;
  compliance_sensitivity: ImpactLevel;
  workaround_available: WorkaroundAvailability;
  suggested_owner: string;
  risk_indicators: string[];
}

export function localClassify(
  title: string,
  description: string
): LocalClassificationResult {
  const text = `${title} ${description}`.toLowerCase();

  if (/outage|down|unavailable|system failure|service degraded/.test(text)) {
    return {
      incident_type: "System Outage",
      priority: "Critical",
      financial_impact: "High",
      system_impact: "High",
      compliance_sensitivity: "Medium",
      workaround_available: "No",
      suggested_owner: "Application Support / Engineering",
      risk_indicators: ["Service unavailable", "High customer impact"],
    };
  }

  if (/security|fraud|breach|unauthorised|unauthorized|suspicious/.test(text)) {
    return {
      incident_type: "Security-Sensitive Issue",
      priority: "Critical",
      financial_impact: "High",
      system_impact: "Medium",
      compliance_sensitivity: "High",
      workaround_available: "No",
      suggested_owner: "Security Operations / Risk Team",
      risk_indicators: ["Security-sensitive", "Immediate escalation required"],
    };
  }

  if (/payment|charged|deducted|order not confirmed|declined/.test(text)) {
    return {
      incident_type: "Payment Failure",
      priority: "High",
      financial_impact: "High",
      system_impact: "Medium",
      compliance_sensitivity: "Medium",
      workaround_available: "Partial",
      suggested_owner: "Payments Operations / Application Support",
      risk_indicators: ["Customer money affected", "Financial impact"],
    };
  }

  if (/api|timeout|500|gateway|connection refused|endpoint/.test(text)) {
    return {
      incident_type: "API Error",
      priority: "High",
      financial_impact: "Medium",
      system_impact: "High",
      compliance_sensitivity: "Low",
      workaround_available: "Partial",
      suggested_owner: "Engineering / API Support",
      risk_indicators: ["System impact", "Possible integration failure"],
    };
  }

  if (/kyc|verification|document|identity|approved but blocked/.test(text)) {
    return {
      incident_type: "KYC / Verification Issue",
      priority: "Medium",
      financial_impact: "Low",
      system_impact: "Medium",
      compliance_sensitivity: "High",
      workaround_available: "Partial",
      suggested_owner: "KYC Operations / Onboarding Support",
      risk_indicators: ["Compliance sensitivity", "Customer access blocked"],
    };
  }

  if (/reconciliation|mismatch|ledger|discrepancy|balance/.test(text)) {
    return {
      incident_type: "Reconciliation Mismatch",
      priority: "Medium",
      financial_impact: "Medium",
      system_impact: "Low",
      compliance_sensitivity: "Medium",
      workaround_available: "Partial",
      suggested_owner: "Finance Operations / Reconciliation Support",
      risk_indicators: ["Financial accuracy", "Audit risk"],
    };
  }

  if (/refund|settlement|not received|reversal/.test(text)) {
    return {
      incident_type: "Refund / Settlement Issue",
      priority: "High",
      financial_impact: "High",
      system_impact: "Medium",
      compliance_sensitivity: "Medium",
      workaround_available: "Partial",
      suggested_owner: "Payments Operations / Finance Support",
      risk_indicators: ["Customer money affected", "Settlement issue"],
    };
  }

  if (/pending|stuck|delayed|not processed|transaction/.test(text)) {
    return {
      incident_type: "Transaction Delay",
      priority: "Medium",
      financial_impact: "Medium",
      system_impact: "Medium",
      compliance_sensitivity: "Low",
      workaround_available: "Partial",
      suggested_owner: "Transaction Monitoring / Application Support",
      risk_indicators: ["Customer impact", "Possible SLA risk"],
    };
  }

  if (/login|access|locked|blocked|cannot sign in/.test(text)) {
    return {
      incident_type: "Account Access Issue",
      priority: "High",
      financial_impact: "Low",
      system_impact: "Medium",
      compliance_sensitivity: "Medium",
      workaround_available: "Partial",
      suggested_owner: "Customer Support / Application Support",
      risk_indicators: ["Customer access blocked"],
    };
  }

  return {
    incident_type: "Unknown / Needs Review",
    priority: "Medium",
    financial_impact: "None",
    system_impact: "Low",
    compliance_sensitivity: "Low",
    workaround_available: "Partial",
    suggested_owner: "Application Support",
    risk_indicators: ["Manual review required"],
  };
}
