import { buildMps } from "@/data";
import { StatsPanel } from "@/components/StatsPanel";
import { MpTable } from "@/components/MpTable";

export default function Home() {
  const mps = buildMps();
  const lastUpdated = "December 2026";

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            PNG 11th Parliament MP Watchdog
          </h1>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Public transparency watchdog tracking Papua New Guinea's 11th Parliament members.
            All data is compiled from open public records only.
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="bg-blue-50 dark:bg-blue-900 border border-blue-200 dark:border-blue-700 rounded-lg p-4">
          <h2 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-2">About This Data</h2>
          <div className="text-sm text-blue-800 dark:text-blue-200 space-y-2">
            <p>
              This watchdog site compiles publicly available records from Parliament of Papua New Guinea, 
              the Ombudsman Commission, the Independent Commission Against Corruption (ICAC), Leadership Tribunals, 
              PacLII court records, PNGi, The National, and Post-Courier.
            </p>
            <p>
              <strong>Important:</strong> An allegation or referral is not the same as a proven finding. 
              We distinguish clearly between allegations under investigation, Leadership Tribunal findings, 
              cleared cases, and convictions. Status labels reflect the actual outcome of each case as reported 
              in public records.
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4">
          <h2 className="text-xl font-semibold mb-4">Status Legend</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-semibold">None on public record:</span> No corruption or misconduct allegations 
              found in the public sources used for this build.
            </div>
            <div>
              <span className="font-semibold">Alleged / under investigation:</span> Allegations or referrals made; 
              case pending or under investigation. Not a proven finding.
            </div>
            <div>
              <span className="font-semibold">Leadership Tribunal finding:</span> A Leadership Tribunal found 
              misconduct and recommended action (such as dismissal or fine).
            </div>
            <div>
              <span className="font-semibold">Cleared / dismissed:</span> Allegations made but cleared by authorities, 
              charges dismissed, or prosecution declined.
            </div>
            <div>
              <span className="font-semibold">Convicted:</span> Criminal conviction (distinct from tribunal findings).
            </div>
            <div>
              <span className="font-semibold">Vacant:</span> Seat currently vacant due to death, election voided, 
              or other reason; check prior MP record where applicable.
            </div>
          </div>
        </div>

        <section>
          <h2 className="text-2xl font-bold mb-4">Statistics and Overview</h2>
          <StatsPanel mps={mps} />
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">Full MP Roster (118 Seats)</h2>
          <MpTable mps={mps} />
        </section>
      </main>

      <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
            <p>
              <strong>Data Sources:</strong> Parliament of PNG, Ombudsman Commission, ICAC, PacLII, PNGi, 
              The National, Post-Courier, and other publicly available records.
            </p>
            <p>
              <strong>Last Updated:</strong> {lastUpdated}
            </p>
            <p>
              This site is maintained for public transparency. All information is from open public records. 
              For corrections or updates, please submit documented public sources.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
