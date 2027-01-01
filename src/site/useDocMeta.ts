import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { findChapter } from '../chapters'

const SITE = '电影白皮书'
const DEFAULT_DESC = '用《第三眼》的真实剪辑片段做八次实验。从一次跳切开始，学会看片、选镜头和下刀。'

function setMeta(name: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute('name', name)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setProperty(property: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[property="${property}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute('property', property)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

export function useDocMeta() {
  const { pathname } = useLocation()
  useEffect(() => {
    const slug = pathname.startsWith('/ch/') ? pathname.slice('/ch/'.length) : ''
    const c = slug ? findChapter(slug) : undefined

    const title = c ? `${c.num} ${c.title} · ${SITE}` : `${SITE} · 从观众到导演`
    const desc = c ? c.hook : DEFAULT_DESC

    document.title = title
    document.querySelector('link[rel="canonical"]')?.setAttribute('href','https://film.fim.ai'+(c?'/ch/'+slug:'/'))
    setProperty('og:image', 'https://film.fim.ai/stills/'+ (c?.num || 'cover')+'.jpg')
    setMeta('description', desc)
    setProperty('og:title', title)
    setProperty('og:description', desc)
    setProperty('og:type', 'website')
    setProperty('og:url', `https://film.fim.ai${c ? `/ch/${slug}` : ''}`)
    setMeta('twitter:title', title)
    setMeta('twitter:description', desc)
  }, [pathname])
}
