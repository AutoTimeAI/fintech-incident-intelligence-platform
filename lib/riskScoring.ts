import {
  ImpactLevel,
  RiskLevel,
  SLAStatus,
  WorkaroundAvailability,
} from "@/types/incident";

function impactScore(value: ImpactLevel, maxScore: number): number {
  if (value === "High") return maxScore;
  if (value === "Medium") return Math.round(maxScore * 0.5);
  if (value === "Low") return Math.round(maxScore * 0.25);
  return 0;
}

function slaScore(status: SLAStatus): number {
  if (status === "Escalation required") return 20;
  if (status === "Breached") return 20;
  if (status === "At risk") return 15;
  return 5;
}

function workaroundScore(value: WorkaroundAvailability): number {
  if (value === "No") return 10;
  if (value === "Partial") return 5;
  return 0;
}

export function getRiskLevel(score: number): RiskLevel {
  if (score >= 81) return "Critical";
  if (score >= 61) return "High";
  if (score >= 31) return "Medium";
  return "Low";
}

export function calculateRiskScore(input: {
  customerImpact: ImpactLevel;
  financialImpact: ImpactLevel;
  slaStatus: SLAStatus;
  systemImpact: ImpactLevel;
  complianceSensitivity: ImpactLevel;
  workaroundAvailable: WorkaroundAvailability;
}): number {
  const score =
    impactScore(input.customerImpact, 20) +
    impactScore(input.financialImpact, 20) +
    slaScore(input.slaStatus) +
    impactScore(input.systemImpact, 15) +
    impactScore(input.complianceSensitivity, 15) +
    workaroundScore(input.workaroundAvailable);

  return Math.min(score, 100);
}
