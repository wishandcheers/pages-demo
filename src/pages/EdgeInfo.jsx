import { useState, useEffect } from 'react'

export default function EdgeInfo() {
  const [info, setInfo] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('/api/hello')
      .then(res => res.json())
      .then(setInfo)
      .catch(() => setError('Edge Function을 사용하려면 Cloudflare에 배포하거나 wrangler pages dev를 실행하세요.'))
  }, [])

  return (
    <section>
      <h1>Edge Information</h1>
      <p className="subtitle">Pages Function에서 반환하는 엣지 서버 정보</p>

      {error && (
        <div className="card" style={{ borderColor: '#f48120' }}>
          <p className="note">{error}</p>
        </div>
      )}

      {info && (
        <div className="card-grid">
          <div className="card">
            <h2>Edge Location</h2>
            <dl className="info-list">
              <dt>Colo (PoP)</dt>
              <dd>{info.edge?.colo}</dd>
              <dt>Country</dt>
              <dd>{info.edge?.country}</dd>
              <dt>City</dt>
              <dd>{info.edge?.city}</dd>
              <dt>Region</dt>
              <dd>{info.edge?.region}</dd>
              <dt>Timezone</dt>
              <dd>{info.edge?.timezone}</dd>
            </dl>
          </div>

          <div className="card">
            <h2>Connection</h2>
            <dl className="info-list">
              <dt>HTTP Protocol</dt>
              <dd>{info.edge?.httpProtocol}</dd>
              <dt>TLS Version</dt>
              <dd>{info.edge?.tlsVersion}</dd>
              <dt>Timestamp</dt>
              <dd>{info.timestamp}</dd>
            </dl>
          </div>

          <div className="card full-width">
            <h2>Raw Response</h2>
            <pre>{JSON.stringify(info, null, 2)}</pre>
          </div>
        </div>
      )}

      {!info && !error && <p>Loading edge info...</p>}
    </section>
  )
}
