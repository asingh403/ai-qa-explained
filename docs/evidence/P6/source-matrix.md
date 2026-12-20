# P6 source matrix

Reviewed read-only through GitHub. The presentation describes the inspected source and makes no claims about which revision is deployed.

- Generator candidate: `asingh403/langchain-testcase-generator-multimodal-rag`, branch `agent/moderation-layer`, revision `f0cdb81e3290c9df41419e7bd3d31d7f705045d7`.
- Standalone AI-Shield: `asingh403/moderation-layer`, branch `main`, revision `54c78bedd30b1f8a29c463879991e634d8217406`.

| Claim | Pinned source |
|---|---|
| Typed requirement enters the shared generation chain. Preparation precedes retrieval and invocation. | [testCaseChain.ts, preparation and invocation](https://github.com/asingh403/langchain-testcase-generator-multimodal-rag/blob/f0cdb81e3290c9df41419e7bd3d31d7f705045d7/backend/src/chains/testCaseChain.ts#L230-L268) |
| With moderation enabled, the generator checks input before generation. The standalone service mounts moderation routes under its versioned API. | [moderationGate.ts](https://github.com/asingh403/langchain-testcase-generator-multimodal-rag/blob/f0cdb81e3290c9df41419e7bd3d31d7f705045d7/backend/src/moderation/moderationGate.ts#L210-L232), [AI-Shield app routes](https://github.com/asingh403/moderation-layer/blob/54c78bedd30b1f8a29c463879991e634d8217406/src/app.js#L14-L22) |
| Typed retrieval uses Mistral embeddings and MongoDB Atlas vector search. | [vectorSearchTool.ts](https://github.com/asingh403/langchain-testcase-generator-multimodal-rag/blob/f0cdb81e3290c9df41419e7bd3d31d7f705045d7/backend/src/tools/vectorSearchTool.ts#L26-L54) |
| The generation model is configurable independently of the embedding model. | [modelFactory.ts](https://github.com/asingh403/langchain-testcase-generator-multimodal-rag/blob/f0cdb81e3290c9df41419e7bd3d31d7f705045d7/backend/src/factories/modelFactory.ts#L19-L48) |
| Users can inspect cases and export an Excel workbook from the generator UI. QA review is a human action. | [Result viewer](https://github.com/asingh403/langchain-testcase-generator-multimodal-rag/blob/f0cdb81e3290c9df41419e7bd3d31d7f705045d7/frontend/src/components/TestCaseResultViewer.tsx#L118-L180), [Excel exporter](https://github.com/asingh403/langchain-testcase-generator-multimodal-rag/blob/f0cdb81e3290c9df41419e7bd3d31d7f705045d7/frontend/src/utils/exportTestCasesToExcel.ts#L57-L125) |
| Voice, documents and screenshots are documented alternate inputs. Screenshots skip pre-generation text retrieval. Optional matching runs after generation. | [Generator README](https://github.com/asingh403/langchain-testcase-generator-multimodal-rag/blob/f0cdb81e3290c9df41419e7bd3d31d7f705045d7/README.md), [image branch and matching](https://github.com/asingh403/langchain-testcase-generator-multimodal-rag/blob/f0cdb81e3290c9df41419e7bd3d31d7f705045d7/backend/src/chains/testCaseChain.ts#L242-L289) |

The public demo URL, actual deployed revision, provider and optional production flags are unconfirmed. Reranking and autonomous actions are outside the walkthrough. The actual external application was not launched and no secret configuration was inspected.
