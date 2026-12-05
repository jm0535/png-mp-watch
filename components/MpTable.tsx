"use client";

import { useState, useMemo } from "react";
import { Mp } from "@/data";
import { StatusBadge } from "./StatusBadge";
import Link from "next/link";

export function MpTable({ mps }: { mps: Mp[] }) {
  const [nameSearch, setNameSearch] = useState("");
  const [regionFilter, setRegionFilter] = useState("All");
  const [provinceFilter, setProvinceFilter] = useState("All");
  const [partyFilter, setPartyFilter] = useState("All");
  const [seatTypeFilter, setSeatTypeFilter] = useState("All");
  const [corrStatusFilter, setCorrStatusFilter] = useState("All");

  const regions = useMemo(() => ["All", ...Array.from(new Set(mps.map(m => m.region))).sort()], [mps]);
  const provinces = useMemo(() => ["All", ...Array.from(new Set(mps.map(m => m.province))).sort()], [mps]);
  const parties = useMemo(() => ["All", ...Array.from(new Set(mps.filter(m => !m.vacant).map(m => m.party))).sort()], [mps]);
  const seatTypes = useMemo(() => ["All", "Open", "Provincial"], []);
  const corrStatuses = useMemo(() => ["All", ...Array.from(new Set(mps.map(m => m.corrStatus))).sort()], [mps]);

  const filtered = useMemo(() => {
    return mps.filter(mp => {
      if (nameSearch && !mp.name.toLowerCase().includes(nameSearch.toLowerCase()) && 
          !mp.electorate.toLowerCase().includes(nameSearch.toLowerCase())) return false;
      if (regionFilter !== "All" && mp.region !== regionFilter) return false;
      if (provinceFilter !== "All" && mp.province !== provinceFilter) return false;
      if (partyFilter !== "All" && mp.party !== partyFilter) return false;
      if (seatTypeFilter !== "All" && mp.seatType !== seatTypeFilter) return false;
      if (corrStatusFilter !== "All" && mp.corrStatus !== corrStatusFilter) return false;
      return true;
    });
  }, [mps, nameSearch, regionFilter, provinceFilter, partyFilter, seatTypeFilter, corrStatusFilter]);

  return (
    <div className="space-y-4">
      <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold mb-4">Filter MPs</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Search Name / Electorate</label>
            <input
              type="text"
              value={nameSearch}
              onChange={(e) => setNameSearch(e.target.value)}
              placeholder="Type to search..."
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Region</label>
            <select
              value={regionFilter}
              onChange={(e) => setRegionFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700"
            >
              {regions.map(r => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Province</label>
            <select
              value={provinceFilter}
              onChange={(e) => setProvinceFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700"
            >
              {provinces.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Party</label>
            <select
              value={partyFilter}
              onChange={(e) => setPartyFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700"
            >
              {parties.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Seat Type</label>
            <select
              value={seatTypeFilter}
              onChange={(e) => setSeatTypeFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700"
            >
              {seatTypes.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Corruption Status</label>
            <select
              value={corrStatusFilter}
              onChange={(e) => setCorrStatusFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700"
            >
              {corrStatuses.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>
        <div className="mt-2 text-sm text-gray-600 dark:text-gray-400">
          Showing {filtered.length} of {mps.length} MPs
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-900">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Name
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Party
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Seat Type
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Region
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Province
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Electorate
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Corruption Status
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {filtered.map((mp) => (
                <tr key={mp.key} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-4 py-3 whitespace-nowrap">
                    <Link href={`/mp/${encodeURIComponent(mp.key)}`} className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 font-medium">
                      {mp.name}
                    </Link>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-sm">{mp.party}</td>
                  <td className="px-4 py-3 whitespace-nowrap text-sm">{mp.seatType}</td>
                  <td className="px-4 py-3 whitespace-nowrap text-sm">{mp.region}</td>
                  <td className="px-4 py-3 whitespace-nowrap text-sm">{mp.province}</td>
                  <td className="px-4 py-3 whitespace-nowrap text-sm">{mp.electorate}</td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <StatusBadge status={mp.corrStatus} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
