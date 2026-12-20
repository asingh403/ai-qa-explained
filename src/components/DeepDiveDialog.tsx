import { useLayoutEffect, useRef } from 'react'
import { getScene } from '../presentation/registry'
import { usePresentation } from '../presentation/usePresentation'
import { AttentionMatrix } from '../scenes/transformer/AttentionMatrix'

export function DeepDiveDialog() {
  const { state, dispatch } = usePresentation()
  const dialog = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const element = dialog.current
    if (!state.overlay || !element) return
    const opener = document.activeElement
    element.showModal()
    element.querySelector('button')?.focus({ preventScroll: true })
    element.scrollTop = 0
    return () => {
      element.close()
      if (opener instanceof HTMLElement) opener.focus()
    }
  }, [state.overlay])

  return <dialog ref={dialog} aria-labelledby="deep-title" aria-describedby="deep-context" onCancel={event => {
    event.preventDefault()
    dispatch({ type: 'close' })
  }}>
    <div className="deep-heading">
      <h2 id="deep-title">Deep Dive</h2>
      <button type="button" onClick={() => dispatch({ type: 'close' })}>Close</button>
    </div>
    <p id="deep-context">{getScene(state.page).title}</p>
    {state.page === 'transformer' && <div className="transformer-deep-dive">
      <dl>
        <dt>Query, key, value (Q, K, V)</dt>
        <dd>A query scores the permitted keys. The resulting weights determine how their values are combined.</dd>
        <dt>Residual connection</dt>
        <dd>Adds the sublayer output to its input so the next computation receives both.</dd>
        <dt>Normalization</dt>
        <dd>Rescales activations. Its placement varies across Transformer designs.</dd>
      </dl>
      <p>Attention weights describe how values are combined. Explaining a prediction also requires considering the rest of the model.</p>
      <AttentionMatrix />
    </div>}
    {state.page === 'testing' && state.step < 3 && <p>Predict which answer you would accept before revealing the rule.</p>}
    {state.page === 'testing' && state.step >= 3 && <p>
      A deterministic assertion checks an expected result for a known input. Semantic or human review checks whether
      the generated test represents the intended rule and gives enough information to run it.
    </p>}
    {state.page === 'evaluation' && <dl className="transformer-deep-dive">
      <dt>Precision@K</dt><dd>Relevant retrieved cases divided by retrieved cases.</dd>
      <dt>Recall@K</dt><dd>Relevant retrieved cases divided by all relevant judged cases.</dd>
      <dt>Rule coverage</dt><dd>Required behaviors tested divided by total required behaviors.</dd>
      <dt>Reciprocal rank</dt><dd>One divided by the first relevant rank. The first fixture case is relevant, so the sample score is 1.</dd>
      <dt>Duplicate rate</dt><dd>Repeated returned cases divided by returned cases. The ranked fixture has unique case IDs.</dd>
      <dt>Latency and token cost</dt><dd>N/A. This fixture records neither elapsed service time nor token usage.</dd>
    </dl>}
    {state.page === 'ai-shield' && <dl className="transformer-deep-dive">
      <dt>Input moderation</dt><dd>Checks the request before processing. AI-Shield demonstrates this check with local synthetic examples.</dd>
      <dt>Output moderation</dt><dd>Checks generated material before it is shown to the user. This is a general moderation pattern.</dd>
      <dt>Tool-action checks</dt><dd>Evaluate a proposed tool call or action before execution. This is a general agent safeguard.</dd>
    </dl>}
    {state.page === 'live-demo' && <dl className="transformer-deep-dive">
      <dt>Typed text, voice and documents</dt><dd>The candidate source documents typed text, voice transcription and supported document uploads. This walkthrough follows typed text.</dd>
      <dt>Screenshots</dt><dd>The screenshot path uses vision generation and skips pre-generation text retrieval.</dd>
      <dt>LangChain orchestration</dt>
      <dd>The generator first looks up examples using Mistral embeddings and MongoDB Atlas. LangChain then combines the requirement, conversation history and available examples in a prompt, calls the configured language model and parses its response into test cases.</dd>
      <dt>Optional knowledge-base matching</dt><dd>Matching can compare completed cases with stored cases after generation. It is separate from retrieving context for the model.</dd>
      <dt>Source and deployment</dt><dd>The walkthrough reflects the inspected candidate branch. The deployed version and generation provider are unconfirmed.</dd>
    </dl>}
  </dialog>
}
