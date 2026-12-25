// Array ki har line ko alag line par dikhata hai
export default function Lines({ items }) {
  return items.map((line) => (
    <span className="line" key={line}>
      {line}{' '}
    </span>
  ))
}
