import { buildMps } from "@/data";
import { StatusBadge } from "@/components/StatusBadge";
import Link from "next/link";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  const mps = buildMps();
  return mps.map((mp) => ({
    key: encodeURIComponent(mp.key),
  }));
}

export default async function MpDetailPage({ params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  const mps = buildMps();
  const mp = mps.find((m) => m.key === decodeURIComponent(key));

  if (!mp) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Link href="/" className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 text-sm mb-2 inline-block">
            ← Back to Full Roster
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            {mp.name}
          </h1>
          <p className="mt-1 text-lg text-gray-600 dark:text-gray-400">
            {mp.electorate} {mp.seatType} Seat, {mp.province}
          </p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {mp.vacant && (
          <div className="bg-orange-50 dark:bg-orange-900 border border-orange-200 dark:border-orange-700 rounded-lg p-4">
            <h2 className="text-lg font-semibold text-orange-900 dark:text-orange-100 mb-1">Seat Vacant</h2>
            <p className="text-sm text-orange-800 dark:text-orange-200">
              This seat is currently vacant. {mp.note || "By-election pending."}
            </p>
          </div>
        )}

        <section className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Basic Information</h2>
          <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Party</dt>
              <dd className="mt-1 text-sm text-gray-900 dark:text-gray-100">{mp.party}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Seat Type</dt>
              <dd className="mt-1 text-sm text-gray-900 dark:text-gray-100">{mp.seatType}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Region</dt>
              <dd className="mt-1 text-sm text-gray-900 dark:text-gray-100">{mp.region}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Province</dt>
              <dd className="mt-1 text-sm text-gray-900 dark:text-gray-100">{mp.province}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Electorate</dt>
              <dd className="mt-1 text-sm text-gray-900 dark:text-gray-100">{mp.electorate}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Corruption Status</dt>
              <dd className="mt-1"><StatusBadge status={mp.corrStatus} /></dd>
            </div>
          </dl>
        </section>

        <section className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Parliamentary History and Experience</h2>
          <p className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-line">{mp.experience}</p>
        </section>

        {mp.corruption.length > 0 && (
          <section className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Corruption and Misconduct Records</h2>
            <div className="space-y-6">
              {mp.corruption.map((corr, idx) => (
                <div key={idx} className="border-l-4 border-blue-500 pl-4">
                  <div className="mb-2">
                    <StatusBadge status={corr.status} />
                    <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">{corr.date}</span>
                  </div>
                  <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">{corr.summary}</p>
                  <div>
                    <h4 className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase mb-1">Sources</h4>
                    <ul className="list-disc list-inside space-y-1">
                      {corr.sources.map((source, sidx) => (
                        <li key={sidx}>
                          <a
                            href={source}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 break-all"
                          >
                            {source}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Local-Level Governments</h2>
          <p className="text-sm text-gray-700 dark:text-gray-300">{mp.llgs}</p>
        </section>

        {mp.note && (
          <section className="bg-yellow-50 dark:bg-yellow-900 border border-yellow-200 dark:border-yellow-700 rounded-lg p-6">
            <h2 className="text-lg font-semibold text-yellow-900 dark:text-yellow-100 mb-2">Additional Notes</h2>
            <p className="text-sm text-yellow-800 dark:text-yellow-200">{mp.note}</p>
          </section>
        )}
      </main>

      <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 mt-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            <Link href="/" className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300">
              ← Return to Full Roster
            </Link>
          </p>
        </div>
      </footer>
    </div>
  );
}
