import { AlertTriangle, BarChart3, Clock, ShieldCheck } from "lucide-react";
import { mockIncidents } from "@/data/mockIncidents";

export default function Home() {
  const openIncidents = mockIncidents.filter(
    (incident) => incident.status !== "Resolved" && incident.status !== "Closed"
  );

  const highRiskIncidents = mockIncidents.filter(
    (incident) =>
      incident.risk_level === "High" || incident.risk_level === "Critical"
  );

  const slaRiskIncidents = mockIncidents.filter(
    (incident) =>
      incident.sla_status === "At risk" ||
      incident.sla_status === "Breached" ||
      incident.sla_status === "Escalation required"
  );

  const averageRiskScore = Math.round(
    mockIncidents.reduce((sum, incident) => sum + incident.risk_score, 0) /
      mockIncidents.length
  );

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <section className="border-b border-slate-800 bg-slate-900/70">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-8">
          <div>
            <p className="mb-2 text-sm font-medium uppercase tracking-wide text-cyan-300">
              FinTech Operational Resilience
            </p>
            <h1 className="max-w-4xl text-3xl font-bold tracking-tight md:text-5xl">
              FinTech Incident Intelligence Platform
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-7 text-slate-300">
              Instant first-pass triage with AI-enhanced incident
              classification, SLA/risk scoring and stakeholder-ready summaries
              for FinTech operations teams.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 text-sm text-slate-300">
            <span className="rounded-full border border-slate-700 px-4 py-2">
              Detect faster
            </span>
            <span className="rounded-full border border-slate-700 px-4 py-2">
              Prioritise better
            </span>
            <span className="rounded-full border border-slate-700 px-4 py-2">
              Resolve smarter
            </span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-8">
        <div className="grid gap-4 md:grid-cols-4">
          <DashboardCard
            title="Open incidents"
            value={openIncidents.length.toString()}
            description="Active operational issues"
            icon={<BarChart3 className="h-5 w-5" />}
          />
          <DashboardCard
            title="High risk"
            value={highRiskIncidents.length.toString()}
            description="High or critical risk level"
            icon={<AlertTriangle className="h-5 w-5" />}
          />
          <DashboardCard
            title="SLA attention"
            value={slaRiskIncidents.length.toString()}
            description="At risk, breached or escalation required"
            icon={<Clock className="h-5 w-5" />}
          />
          <DashboardCard
            title="Avg risk score"
            value={averageRiskScore.toString()}
            description="Across current incident set"
            icon={<ShieldCheck className="h-5 w-5" />}
          />
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[2fr_1fr]">
          <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-lg">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold">Incident tracker</h2>
                <p className="mt-1 text-sm text-slate-400">
                  Demo incidents classified by category, risk and SLA status.
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-slate-800">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="bg-slate-800 text-slate-300">
                  <tr>
                    <th className="px-4 py-3 font-medium">Incident</th>
                    <th className="px-4 py-3 font-medium">Category</th>
                    <th className="px-4 py-3 font-medium">Priority</th>
                    <th className="px-4 py-3 font-medium">Risk</th>
                    <th className="px-4 py-3 font-medium">SLA</th>
                  </tr>
                </thead>
                <tbody>
                  {mockIncidents.map((incident) => (
                    <tr
                      key={incident.id}
                      className="border-t border-slate-800 text-slate-200"
                    >
                      <td className="px-4 py-4">
                        <p className="font-medium">{incident.title}</p>
                        <p className="mt-1 text-xs text-slate-400">
                          {incident.system_module} · {incident.country_region}
                        </p>
                      </td>
                      <td className="px-4 py-4 text-slate-300">
                        {incident.incident_type}
                      </td>
                      <td className="px-4 py-4">
                        <Badge label={incident.priority} />
                      </td>
                      <td className="px-4 py-4">
                        <span className="font-semibold">
                          {incident.risk_score}
                        </span>
                        <span className="ml-1 text-xs text-slate-400">
                          /100
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <Badge label={incident.sla_status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-lg">
            <h2 className="text-xl font-semibold">AI daily summary</h2>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              Current operational health shows multiple payment and
              reconciliation-related incidents requiring attention. The highest
              concern is the payment provider API timeout due to customer impact,
              financial risk and escalation requirement.
            </p>

            <div className="mt-6 space-y-4">
              <SummaryItem label="Most urgent" value="Payment provider API timeout" />
              <SummaryItem label="Suggested owner" value="Payments Engineering" />
              <SummaryItem label="Focus area" value="Payments and settlement flows" />
              <SummaryItem label="Management action" value="Track SLA and escalation updates" />
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}

function DashboardCard({
  title,
  value,
  description,
  icon,
}: {
  title: string;
  value: string;
  description: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-lg">
      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-slate-800 text-cyan-300">
        {icon}
      </div>
      <p className="text-sm text-slate-400">{title}</p>
      <p className="mt-2 text-3xl font-bold">{value}</p>
      <p className="mt-2 text-sm text-slate-400">{description}</p>
    </div>
  );
}

function Badge({ label }: { label: string }) {
  return (
    <span className="inline-flex rounded-full border border-slate-700 px-3 py-1 text-xs font-medium text-slate-200">
      {label}
    </span>
  );
}

function SummaryItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-950 p-4">
      <p className="text-xs uppercase tracking-wide text-slate-500">{label}</p>
      <p className="mt-1 text-sm font-medium text-slate-200">{value}</p>
    </div>
  );
}

