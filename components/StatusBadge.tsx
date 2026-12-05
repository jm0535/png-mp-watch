import { corrTone } from "@/data";

export function StatusBadge({ status }: { status: string }) {
  const tone = corrTone(status);
  
  const colors = {
    success: "bg-green-100 text-green-800 border-green-200",
    warning: "bg-yellow-100 text-yellow-800 border-yellow-200",
    danger: "bg-red-100 text-red-800 border-red-200",
    neutral: "bg-gray-100 text-gray-700 border-gray-200",
  };

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${colors[tone]}`}>
      {status}
    </span>
  );
}
