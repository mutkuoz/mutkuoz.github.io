// papers that cite my work. the utku index on the homepage prints the count and, on hover,
// the list. add an entry here and both update.
export type Citation = { title: string; venue: string; doi: string };

export const citations: Citation[] = [
	{
		title: 'Deep-Learning-Based Named Entity Recognition for Turkish Industrial Property Law: Dataset Creation and Parameter Optimization',
		venue: 'Appl. Sci.',
		doi: '10.3390/app16199942'
	},
	{
		title: 'Leveraging Task-Adaptive Continual Pre-Training to Enhance the Classification Ability of Language Models',
		venue: 'IEEE Access',
		doi: '10.1109/ACCESS.2026.3715915'
	},
	{
		title: 'A Short Survey of Viewing Large Language Models in Legal Aspect',
		venue: 'arXiv',
		doi: '10.48550/arXiv.2303.09136'
	},
	{
		title: 'Zero-Shot vs. Few-Shot Question Extraction from Turkish Tax Rulings: A Comparison of Open-Weight LLM Families',
		venue: 'IEEE ASYU 2026',
		doi: '10.1109/ASYU71790.2026.11772186'
	},
	{
		title: 'A Comparative Benchmark for Structured Legal Reference Extraction from Turkish Tax Rulings',
		venue: 'IEEE ASYU 2026',
		doi: '10.1109/ASYU71790.2026.11772258'
	},
	{
		title: 'Verify What Can Be Checked: Count-Reconciled Exhaustive Retrieval and Index Integrity for Legal RAG over 11 Million Turkish Court Decisions',
		venue: 'Information',
		doi: '10.3390/info17121200'
	},
	{
		title: 'From general benchmarks to domain-specific retrieval: evaluating Bilge-embedding-1B and competing models on Turkish financial legislation',
		venue: 'arXiv',
		doi: '10.48550/arXiv.2612.25729'
	}
];
