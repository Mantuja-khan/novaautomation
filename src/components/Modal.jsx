import { useEffect, useRef } from 'react'

// Yahan apna contact form, video ya link jod sakte ho
export default function Modal({ title, onClose }) {
  const ref = useRef(null)

  useEffect(() => {
    if (title) ref.current.showModal()
    else ref.current.close()
  }, [title])

  return (
    <dialog ref={ref} onClose={onClose}>
      <h3>{title}</h3>
      <p>This button is not connected yet.</p>
      <button onClick={onClose}>Close</button>
    </dialog>
  )
}
