import { useState } from 'react'

export default function Home() {
  const [count, setCount] = useState(0)

  return (
    <section className="hero">
      <h1>Cloudflare Pages Demo</h1>
      <p className="subtitle">
        Vite + React SPA with Pages Functions at the edge
      </p>

      <div className="card-grid">
        <div className="card">
          <h2>SPA Routing</h2>
          <p>React Router로 클라이언트 사이드 라우팅. Cloudflare Pages가 SPA fallback을 자동 처리합니다.</p>
        </div>

        <div className="card">
          <h2>Build Pipeline</h2>
          <p>
            <code>pnpm install && pnpm build</code> → <code>dist/</code> 출력.
            Cloudflare가 빌드 후 엣지에 배포합니다.
          </p>
        </div>

        <div className="card">
          <h2>Interactive State</h2>
          <p>React의 상태 관리가 정상 동작하는지 확인:</p>
          <button className="btn" onClick={() => setCount(c => c + 1)}>
            Count: {count}
          </button>
        </div>
      </div>

      <div className="build-info">
        <h3>Build Configuration</h3>
        <table>
          <tbody>
            <tr><td>Build Command</td><td><code>pnpm install && pnpm build</code></td></tr>
            <tr><td>Output Directory</td><td><code>dist</code></td></tr>
            <tr><td>Node Version</td><td><code>20</code></td></tr>
            <tr><td>Framework</td><td>Vite + React 19</td></tr>
          </tbody>
        </table>
      </div>
    </section>
  )
}
