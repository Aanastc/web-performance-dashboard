"use client";

import { useState } from "react";
import { UrlForm } from "@/components/UrlForm";
import { MetricsCard } from "@/components/MetricsCard";
import { Recommendations } from "@/components/Recommendations";
import { Loading } from "@/components/Loading";
import { AnalysisResponse } from "@/types/metrics";
import { analyzeUrl } from "./services/lighthouse.service";

export default function Home() {
	const [data, setData] = useState<AnalysisResponse | null>(null);
	const [loading, setLoading] = useState(false);

	async function handleAnalyze(url: string) {
		setLoading(true);
		setData(null);

		try {
			const result = await analyzeUrl(url);
			setData(result);
		} finally {
			setLoading(false);
		}
	}

	return (
		<main className="mx-auto max-w-4xl p-6">
			<h1 className="mb-6 text-2xl font-bold">Web Performance Dashboard</h1>

			<UrlForm onAnalyze={handleAnalyze} />

			{loading && <Loading />}

			{data && (
				<>
					<div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
						<MetricsCard
							label="LCP"
							value={data.metrics.lcp}
							metric="lcp"
							unit="s"
						/>
						<MetricsCard
							label="CLS"
							value={data.metrics.cls}
							metric="cls"
							unit=""
						/>
						<MetricsCard
							label="FID"
							value={data.metrics.fid}
							metric="fid"
							unit="ms"
						/>
					</div>

					<Recommendations items={data.recommendations} />
				</>
			)}
		</main>
	);
}
