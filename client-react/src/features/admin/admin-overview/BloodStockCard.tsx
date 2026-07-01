export default function BloodStockCard({ group, units }: { group: string; units: number }) {
  const isLow = units < 20;
  const colors: Record<string, string> = {
    "A+": "#DC2626", "A-": "#EF4444", "B+": "#1E40AF", "B-": "#3B82F6",
    "O+": "#059669", "O-": "#10B981", "AB+": "#7C3AED", "AB-": "#8B5CF6",
  };
  const color = colors[group] || "#DC2626";

  return (
    <div className={`rounded-xl p-4 text-center border ${isLow ? "bg-red-50 border-red-200" : "bg-white border-gray-100"}`}>
      <div className="w-12 h-12 rounded-full mx-auto flex items-center justify-center mb-2" style={{ backgroundColor: color + '15' }}>
        <span className="text-lg font-bold" style={{ color }}>{group}</span>
      </div>
      <p className="text-gray-800 font-semibold">{units} <span className="text-xs text-gray-500">units</span></p>
      {isLow && <p className="text-xs text-red-600 mt-1 font-medium">Low</p>}
    </div>
  );
}
