import { attentionWeights, tokens } from './fixture'

export function AttentionMatrix() {
  return <div className="attention-matrix">
    <h2>Causal attention</h2>
    <p className="diagram-note">Keys → · queries ↓</p>
    <table className="attention" aria-label="Simulated causal attention weights">
      <thead><tr><td />{tokens.map((token, index) => <th scope="col" key={token.id}>{index + 1}</th>)}</tr></thead>
      <tbody>{tokens.map((token, query) => <tr key={token.id}>
        <th scope="row">{query + 1}</th>
        {attentionWeights(query).map((weight, key) => <td key={key} data-masked={!weight}
          style={weight ? { background: `color-mix(in srgb, var(--flow) ${20 + weight * 65}%, var(--background))` } : undefined}
          aria-label={weight ? `Simulated weight ${Math.round(weight * 100)} percent` : 'Masked future token'}>
          {weight ? <span aria-hidden="true">•</span> : <span aria-hidden="true">×</span>}
        </td>)}
      </tr>)}</tbody>
    </table>
    <p className="diagram-note">Illustrative weights · × future token</p>
  </div>
}
