import { useState } from "react"
import { type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { findChapter, neighbors, live } from '../chapters'

function ShareLesson() {
  const [label, change] = useState('分享本课实验')
  const [link, fallback] = useState('')
  async function copy() {
    const url = location.origin + location.pathname + '#tool'
    try {
      await navigator.clipboard.writeText(url)
      change('链接已复制')
      setTimeout(() => change('分享本课实验'), 2200)
    } catch {
      fallback(url)
    }
  }
  return <div className="lesson-share">
    <button type="button" onClick={copy} aria-live="polite">{label} ↗</button>
    {link && <input type="text" readOnly aria-label="本课实验链接" value={link} onFocus={e=>e.target.select()}/>}
  </div>
}

export function ChapterShell({ slug, part, lede, children }: {
  slug: string
  part: string
  lede?: ReactNode
  children: ReactNode
}) {
  const me = findChapter(slug)
  if (!me) return <div className="page">未找到章节：{slug}</div>
  const { prev, next } = neighbors(slug)
  const label = /^\d+$/.test(me.num) ? `第 ${me.num} 节` : `附录 ${me.num}`
  const linkTo = (s: typeof prev) => (s && s.status === 'live' ? `/ch/${s.slug}` : '/')

  return (
    <article className="page">
      <header className="masthead">
        <div className="crumb"><Link to="/">大纲</Link> · {part}</div>
        <div className="kicker">{label}</div>
        <h1>{me.title}<span className="zh-sub">{me.hook}</span></h1>
        {lede ? <p className="lede">{lede}</p> : null}
      </header>

      {children}
      <ShareLesson/>

      <nav className="pager">
        {prev
          ? <Link className="pager-link prev" to={linkTo(prev)}>
              <span className="pager-dir">← 上一节</span>
              <span className="pager-title">{prev.num} {prev.title}{prev.status !== 'live' && ' · 规划中'}</span>
            </Link>
          : <span />}
        {next
          ? <Link className="pager-link next" to={linkTo(next)}>
              <span className="pager-dir">下一节 →</span>
              <span className="pager-title">{next.num} {next.title}{next.status !== 'live' && ' · 规划中'}</span>
            </Link>
          : <Link to="/" className="pager-link next">回到大纲</Link>}
      </nav>

      <p className="page-foot">已开放 {live.length} 节 · 你在{label}</p>
    </article>
  )
}
