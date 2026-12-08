import {
  ClipboardList,
  FileSpreadsheet,
  Hash,
  Home,
  Info,
  ListOrdered,
  Scale,
  ArrowUpRight,
} from 'lucide-react'
import {
  JUDGING_SHEET_URL,
  PHOTO_CONTEST_HASHTAG,
  PHOTO_CONTEST_X_SEARCH_URL,
} from '../config'

const FLOW_STEPS = [
  {
    title: '応募投稿の収集',
    body: `Xでハッシュタグ「${PHOTO_CONTEST_HASHTAG}」を検索し、応募投稿を集めます。`,
  },
  {
    title: '審査シートへの登録',
    body: '集めた投稿のURLを審査シートに登録します。重複登録を防ぐため、投稿IDで重複を除きます。',
  },
  {
    title: '審査員による採点',
    body: '審査員2名が、それぞれ審査基準に沿って採点を行います。',
  },
  {
    title: '集計と結果の確認',
    body: '集計シートで合計・平均と上位の投稿を確認し、結果を確定します。',
  },
] as const

const CRITERIA = [
  { name: 'テーマ適合', note: 'フォトコンテストのテーマに沿った内容であるか' },
  { name: '魅力・かわいさ', note: '被写体の魅力やかわいさが伝わるか' },
  { name: '構図・撮影', note: '構図、明るさ、撮影の工夫が見られるか' },
  { name: '独創性', note: '独自の視点や表現の工夫が見られるか' },
] as const

export default function StaffPage() {
  return (
    <div className="staff">
      <header className="staff-top">
        <span className="brand">
          <span className="dot" aria-hidden="true" />
          レピちゃん集会
        </span>
        <span className="staff-top-label">STAFF ONLY</span>
      </header>

      <main className="wrap staff-main">
        <div className="staff-head">
          <p className="sec-label">
            <b>STAFF</b> PHOTO CONTEST — JUDGING
          </p>
          <h1>スタッフ専用ページ</h1>
          <p className="staff-sub">
            レピちゃんフォトコンの審査に使用するページです。審査の流れ、審査基準、関係リンクをまとめています。
          </p>
          <p className="staff-sub">
            開催期間および賞品は未定のため、確定次第、別途案内いたします（準備中）。
          </p>
        </div>

        <section className="staff-sec" aria-labelledby="staff-flow">
          <p className="sec-label">
            <b>01</b> FLOW
          </p>
          <h2 id="staff-flow" className="sec-h staff-h">
            <ListOrdered className="icon" aria-hidden="true" /> 審査の流れ
          </h2>
          <ol className="flow-list">
            {FLOW_STEPS.map((step, i) => (
              <li key={step.title} className="flow-row">
                <span className="flow-idx">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <p className="flow-title">{step.title}</p>
                  <p className="flow-body">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="staff-sec credit" aria-labelledby="staff-criteria">
          <p className="sec-label">
            <b>02</b> CRITERIA
          </p>
          <h2 id="staff-criteria" className="sec-h staff-h">
            <Scale className="icon" aria-hidden="true" /> 審査基準
          </h2>
          <table>
            <thead>
              <tr>
                <th scope="col">項目</th>
                <th scope="col">確認内容</th>
                <th scope="col">配点</th>
              </tr>
            </thead>
            <tbody>
              {CRITERIA.map((c) => (
                <tr key={c.name}>
                  <td>
                    <b>{c.name}</b>
                  </td>
                  <td>{c.note}</td>
                  <td className="mono">1〜5点</td>
                </tr>
              ))}
              <tr>
                <td>
                  <b>コメント</b>
                </td>
                <td>各投稿への所感を審査シートのコメント欄に記入します。</td>
                <td className="mono">—</td>
              </tr>
            </tbody>
          </table>
          <p className="rule-note" style={{ marginTop: '1rem' }}>
            審査は審査員2名が個別に行い、合計・平均は集計シートで自動計算されます。
          </p>
        </section>

        <section className="staff-sec link-sec" aria-labelledby="staff-links">
          <p className="sec-label">
            <b>03</b> LINKS
          </p>
          <h2 id="staff-links" className="sec-h staff-h">
            <ClipboardList className="icon" aria-hidden="true" /> リンク集
          </h2>
          <div className="link-list">
            {JUDGING_SHEET_URL ? (
              <a className="link-row" href={JUDGING_SHEET_URL} target="_blank" rel="noreferrer">
                <span className="ic">
                  <FileSpreadsheet className="icon" aria-hidden="true" />
                </span>
                <span>
                  審査シート
                  <span className="sub">GOOGLE SHEETS — JUDGING SHEET</span>
                </span>
                <span className="status open">OPEN</span>
                <span className="arr">
                  <ArrowUpRight className="icon" aria-hidden="true" />
                </span>
              </a>
            ) : (
              <div className="link-row" aria-disabled="true">
                <span className="ic">
                  <FileSpreadsheet className="icon" aria-hidden="true" />
                </span>
                <span>
                  審査シート
                  <span className="sub">GOOGLE SHEETS — JUDGING SHEET</span>
                </span>
                <span className="status">IN PREPARATION</span>
                <span className="arr" />
              </div>
            )}
            <a className="link-row" href={PHOTO_CONTEST_X_SEARCH_URL} target="_blank" rel="noreferrer">
              <span className="ic">
                <Hash className="icon" aria-hidden="true" />
              </span>
              <span>
                X ハッシュタグ検索（{PHOTO_CONTEST_HASHTAG}）
                <span className="sub">X — HASHTAG SEARCH</span>
              </span>
              <span className="status open">OPEN</span>
              <span className="arr">
                <ArrowUpRight className="icon" aria-hidden="true" />
              </span>
            </a>
            <a className="link-row" href="../">
              <span className="ic">
                <Home className="icon" aria-hidden="true" />
              </span>
              <span>
                集会サイト本体
                <span className="sub">REPI GATHERING — TOP</span>
              </span>
              <span className="status open">OPEN</span>
              <span className="arr">
                <ArrowUpRight className="icon" aria-hidden="true" />
              </span>
            </a>
          </div>
        </section>

        <aside className="staff-note">
          <p className="staff-note-title">
            <Info className="icon" aria-hidden="true" /> 本ページの位置づけ
          </p>
          <p>
            審査データ（応募投稿、採点、集計結果）自体は共有の審査シートで管理します。
            本ページは、審査の流れと基準、関係リンクを案内するための拠点です。
          </p>
        </aside>
      </main>

      <footer>
        <div className="f-grid">
          <p className="note">
            本ページはレピちゃん集会のスタッフ専用ページです。表側のサイトからはリンクしていません。
          </p>
          <p className="copy">
            <b>レピちゃん集会</b>
            <br />
            STAFF ONLY — PHOTO CONTEST JUDGING
          </p>
        </div>
      </footer>
    </div>
  )
}
