import { useState, useEffect } from 'react'

export default function Features() {
  const [counter, setCounter] = useState(null)
  const [loading, setLoading] = useState(false)

  const fetchCount = async () => {
    try {
      const res = await fetch('/api/counter')
      const data = await res.json()
      setCounter(data)
    } catch {
      setCounter({ count: 0, note: 'Functions not available locally' })
    }
  }

  const incrementCount = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/counter', { method: 'POST' })
      const data = await res.json()
      setCounter(data)
    } catch {
      // ignore
    }
    setLoading(false)
  }

  useEffect(() => {
    fetchCount()
  }, [])

  return (
    <section>
      <h1>Pages Features</h1>
      <p className="subtitle">Cloudflare Pages가 제공하는 주요 기능들</p>

      <div className="card-grid">
        <div className="card">
          <h2>Pages Functions</h2>
          <p>
            <code>/functions</code> 디렉토리에 파일을 놓으면 자동으로
            엣지 서버리스 함수가 됩니다. API 라우트처럼 사용 가능.
          </p>
          <a href="/api/hello" target="_blank" rel="noopener" className="btn">
            /api/hello 호출
          </a>
        </div>

        <div className="card">
          <h2>KV Binding</h2>
          <p>Workers KV에 바인딩하여 글로벌 키-값 저장소를 사용할 수 있습니다.</p>
          <div className="counter-demo">
            <span className="counter-value">
              {counter ? counter.count : '...'}
            </span>
            <button
              className="btn"
              onClick={incrementCount}
              disabled={loading}
            >
              {loading ? 'Updating...' : '+1'}
            </button>
          </div>
          {counter?.note && <p className="note">{counter.note}</p>}
        </div>

        <div className="card">
          <h2>Environment Variables</h2>
          <p>
            <code>VITE_</code> 접두사로 빌드 타임 환경변수를 주입할 수 있습니다.
          </p>
          <pre className="env-display">
{`VITE_APP_NAME = ${import.meta.env.VITE_APP_NAME || '(not set)'}
VITE_API_URL  = ${import.meta.env.VITE_API_URL || '(not set)'}
MODE          = ${import.meta.env.MODE}
PROD          = ${import.meta.env.PROD}`}
          </pre>
        </div>

        <div className="card">
          <h2>Custom Headers & Redirects</h2>
          <p>
            <code>_headers</code>와 <code>_redirects</code> 파일로
            HTTP 헤더와 리다이렉트 규칙을 선언적으로 설정합니다.
          </p>
        </div>

        <div className="card">
          <h2>Preview Deployments</h2>
          <p>
            PR마다 고유한 프리뷰 URL이 자동 생성됩니다.
            브랜치별로 독립된 환경에서 테스트 가능.
          </p>
        </div>

        <div className="card">
          <h2>Build Caching</h2>
          <p>
            빌드 캐시로 <code>node_modules</code>와 빌드 아티팩트를
            캐싱하여 재배포 속도를 높입니다.
          </p>
        </div>
      </div>
    </section>
  )
}
