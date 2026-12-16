/** Mantém palavras com hífen, como "Back-end", na mesma linha. */
export function SemQuebra({ texto }: { texto: string }) {
  return texto.split(/(\S*-\S*)/).map((parte, i) =>
    parte.includes('-') ? (
      <span key={i} style={{ whiteSpace: 'nowrap' }}>
        {parte}
      </span>
    ) : (
      parte
    ),
  )
}
