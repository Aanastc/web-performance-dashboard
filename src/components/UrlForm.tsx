"use client";

import { useState } from "react";

interface Props {
	onAnalyze: (url: string) => void;
}

export function UrlForm({ onAnalyze }: Props) {
	const [url, setUrl] = useState("");

	function handleSubmit(e: React.FormEvent) {
		e.preventDefault();

		if (!url) return;

		const normalizedUrl = url.startsWith("http") ? url : `https://${url}`;

		onAnalyze(normalizedUrl);
	}

	return (
		<form onSubmit={handleSubmit} className="flex gap-4">
			<input
				type="text"
				placeholder="https://exemplo.com"
				value={url}
				onChange={(e) => setUrl(e.target.value)}
				className="flex-1 rounded border border-gray-300 px-4 py-2"
			/>
			<button
				type="submit"
				className="rounded bg-blue-600 px-6 py-2 text-white hover:bg-blue-700">
				Analisar
			</button>
		</form>
	);
}
