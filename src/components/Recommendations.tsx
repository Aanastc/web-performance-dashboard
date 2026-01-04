interface Props {
	items: string[];
}

export function Recommendations({ items }: Props) {
	return (
		<div className="mt-8">
			<h2 className="mb-4 text-lg font-semibold">Recomendações Técnicas</h2>

			<ul className="list-disc space-y-2 pl-6 text-gray-700">
				{items.map((item, index) => (
					<li key={index}>{item}</li>
				))}
			</ul>
		</div>
	);
}
