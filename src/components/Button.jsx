import Icon from './Icon.jsx'

export default function Button({ children, onClick, variant = 'dark' }) {
  const light = variant === 'light'
  return (
    <button className={`btn btn--${variant}`} onClick={onClick}>
      {light && <Icon name="play" />}
      {children}
      {!light && <Icon name="arrow" />}
    </button>
  )
}
