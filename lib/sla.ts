import { Priority, SLAStatus } from "@/types/incident";

export const slaPolicy: Record<
  Priority,
  { responseMinutes: number; resolutionHours: number }
> = {
  Critical: {
    responseMinutes: 15,
    resolutionHours: 4,
  },
  High: {
    responseMinutes: 30,
    resolutionHours: 8,
  },
  Medium: {
    responseMinutes: 120,
    resolutionHours: 24,
  },
  Low: {
    responseMinutes: 1440,
    resolutionHours: 72,
  },
};

export function calculateSlaDueAt(
  createdAt: string,
  priority: Priority
): string {
  const createdDate = new Date(createdAt);
  const policy = slaPolicy[priority];

  createdDate.setHours(createdDate.getHours() + policy.resolutionHours);

  return createdDate.toISOString();
}

export function calculateSlaStatus(
  createdAt: string,
  priority: Priority,
  now = new Date()
): SLAStatus {
  const createdDate = new Date(createdAt);
  const dueDate = new Date(calculateSlaDueAt(createdAt, priority));

  const totalWindow = dueDate.getTime() - createdDate.getTime();
  const remainingTime = dueDate.getTime() - now.getTime();

  if (remainingTime <= 0 && priority === "Critical") {
    return "Escalation required";
  }

  if (remainingTime <= 0) {
    return "Breached";
  }

  const remainingPercentage = remainingTime / totalWindow;

  if (remainingPercentage <= 0.25) {
    return "At risk";
  }

  return "On track";
}
