import { getMetricStatus } from "@/app/utils/formatMetrics";

interface Props {
	label: string;
	value: number;
	metric: "lcp" | "cls" | "fid";
	unit: string;
}

export function MetricsCard({ label, value, metric, unit }: Props) {
	const status = getMetricStatus(metric, value);

	const statusColor = {
		good: "text-green-600",
		"needs-improvement": "text-yellow-600",
		bad: "text-red-600",
	}[status || "good"];

	return (
		<div className="rounded-lg border p-4 shadow-sm">
			<h3 className="text-sm text-gray-500">{label}</h3>
			<p className={`mt-2 text-2xl font-bold ${statusColor}`}>
				{value} {unit}
			</p>
		</div>
	);
}
