import { Button, Stack, TextField } from "@mui/material";
import { useState } from "react";
import { useAppContext } from "@/contexts";
import { useLoadingState } from "@/hooks";

export interface VectorQuerySectionProps {
	vectorDbId?: string;
	modelId?: string;
}

/**
 * Renders the vector query section
 *
 * @component
 */
export const VectorQuerySection = ({
	vectorDbId,
	modelId,
}: VectorQuerySectionProps) => {
	/**
	 * Library hooks
	 */
	const [isLoading, setIsLoading] = useLoadingState(false);
	const { runPixel } = useAppContext();

	/**
	 * State
	 */
	const [result, setResult] = useState<string>("");
	const [error, setError] = useState<boolean>(null);

	/**
	 * Functions
	 */
	const summarize = async () => {
		const loadingKey = setIsLoading(true);

		try {
			/**
			 * TODO #6: Fetch key points from the selected vector database
			 * 
			 * INSTRUCTIONS: 
			 * 	- Delete placeholder line
			 * 	- Implement VectorDatabaseQuery
				const chunks = await runPixel<{ Content: string }[]>(
					`VectorDatabaseQuery(engine="${vectorDbId}", command="What are the key points of this document?", limit=3)`,
				);
			*/
			const chunks = []; // PLACEHOLDER - DELETE THIS LINE
			const contentToSummarize = chunks
				.map((c) => c.Content)
				.join("\n\n");

			/**
			 * TODO #7: prompt LLM to generate an exectutive summary based on chunks from the document
			 * 
			 * INSTRUCTIONS: 
			 * 	- Delete placeholder line
			 *  - Implement:
				const responseObject = await runPixel<{ response: string }>(
					`LLM(engine="${modelId}", command=${JSON.stringify(
						`You are an assistant tasked with summarizing a document. Given the following chunks of text from the document, provide a detailed summary:\n\n${contentToSummarize}`,
					)});`,
				);
			 */
			const responseObject = { response: `Retrieved ${chunks.length} chunks.`}; // PLACEHOLDER - DELETE THIS LINE
			setIsLoading(false, loadingKey, () => {
				setResult(responseObject.response);
				setError(false);
			});
		} catch {
			setIsLoading(false, loadingKey, () => {
				setResult("Error during summarization");
				setError(true);
			});
		}
	};

	return (
		<Stack spacing={2}>
			<Button
				variant="contained"
				disabled={!vectorDbId || !modelId}
				onClick={summarize}
				loading={isLoading}
			>
				Summarize
			</Button>
			<TextField
				value={result}
				disabled={!result || isLoading || error}
				multiline
				minRows={4}
			/>
		</Stack>
	);
};
