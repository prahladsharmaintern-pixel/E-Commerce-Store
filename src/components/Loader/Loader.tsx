type LoaderProps = {
  message?: string
  detail?: string
}

export default function Loader({ message = 'Loading…', detail }: LoaderProps) {
  return (
    <div className="page-loader">
      <div className="status-card">
        <div className="status-icon" aria-hidden="true">🌀</div>
        <h2>{message}</h2>
        {detail ? <p>{detail}</p> : null}
      </div>
    </div>
  )
}

