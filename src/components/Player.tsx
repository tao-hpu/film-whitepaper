import { useState, useRef, useEffect, type ReactNode, type CSSProperties } from 'react'
import meta from '../clips.json'

type Props = {
  clip: string
  title: string
  marks?: [number, string][]
  children?: ReactNode
  overlay?: (n: number) => ReactNode
  subtitle?: (n: number) => string
  lead?: boolean
  videoStyle?: (n:number) => CSSProperties
}
function clock(n:number) {
  return [Math.floor(n/24),n%24].map(x=>String(x).padStart(2,'0')).join(':')
}
export function Player({clip,title,marks=[],overlay,subtitle,children,lead,videoStyle}: Props) {
  const info=meta[clip as keyof typeof meta]
  const video=useRef<HTMLVideoElement>(null)
  const stage=useRef<HTMLDivElement>(null)
  const last=useRef(clip)
  const [playing,setPlaying]=useState(false)
  const [opened,setOpened]=useState(false)
  const [f,setF]=useState(0)
  const [loop,setLoop]=useState(false)
  const [mute,setMute]=useState(false)
  const [speed,setSpeed]=useState(1)
  const [error,setError]=useState(false)
  const [cc,setCC]=useState(true)
  const [manual,setManual]=useState(false)
  const [wide,setWide]=useState(false)
  function play() {
    const v=video.current
    if(!v)return
    setOpened(true)
    if(v.ended || v.currentTime>=(info.n-0.6)/24)v.currentTime=0
    v.playbackRate=speed
    v.play().catch(e=>{ if(e.name!=='AbortError')setManual(true) })
  }
  function toggle(){
    if(video.current?.paused)play()
    else video.current?.pause()
  }
  function seek(n:number) {
    const v=video.current
    if(!v)return
    v.pause()
    setOpened(true)
    const i=Math.max(0,Math.min(n,info.n-1))
    v.currentTime=(i+0.25)/24
    setF(i)
  }
  useEffect(()=>{
    const v=video.current
    if(!v)return
    if(last.current!==clip){
      last.current=clip
      setF(0);setError(false);setManual(false)
      play()
    }
  },[clip])
  useEffect(()=>{
    const v=video.current
    if(!v)return
    let frame=0
    const report=()=>setF(Math.min(info.n-1,Math.floor(v.currentTime*24+0.003)))
    const tick=()=>{ report();frame=requestAnimationFrame(tick) }
    if(playing)tick()
    const stop=()=>{if(document.hidden)v.pause()}
    const exclusive=()=>document.querySelectorAll('video').forEach(other=>{ if(other!==v)other.pause() })
    document.addEventListener('visibilitychange',stop)
    v.addEventListener('play',exclusive)
    v.addEventListener('seeked',report)
    const obs=new IntersectionObserver(entries=>{if(!entries[0].isIntersecting)v.pause()})
    obs.observe(v)
    return ()=>{
      cancelAnimationFrame(frame);obs.disconnect()
      v.removeEventListener('seeked',report);v.removeEventListener('play',exclusive)
      document.removeEventListener('visibilitychange',stop)
    }
  },[playing,info.n,clip])
  useEffect(()=>{
    const listener=()=>setWide(document.fullscreenElement===stage.current)
    document.addEventListener('fullscreenchange',listener)
    return ()=>document.removeEventListener('fullscreenchange',listener)
  },[])
  function expand(){
    if(document.fullscreenElement){void document.exitFullscreen();return}
    if(stage.current?.requestFullscreen)void stage.current.requestFullscreen().catch(()=>setManual(true))
    else (video.current as (HTMLVideoElement & {webkitEnterFullscreen?:()=>void}))?.webkitEnterFullscreen?.()
  }
  const cap=opened&&cc&&subtitle?.(f)
  return <div className="player" ref={stage} aria-label={title} role="group">
    <div className="screen">
      <video ref={video} style={videoStyle?.(f)} src={__FILM_MEDIA__+'/clips/'+clip+'.mp4'} loop={loop} muted={mute} playsInline
        aria-label={title} preload={lead?'none':'auto'} poster={lead?__FILM_MEDIA__+'/stills/cover.jpg':undefined}
        controls={manual} onPlay={()=>{setOpened(true);setPlaying(true)}}
        onPause={()=>setPlaying(false)} onError={()=>setError(true)}
        onLoadedMetadata={e=>{e.currentTarget.playbackRate=speed}}
        onEnded={()=>{setPlaying(false);setF(info.n-1)}} />
      {!manual&&<button type="button" className={'screen-btn'+(playing?' is-playing':'')} onClick={toggle} aria-label={playing?'暂停影片':'播放影片'}>
        {!playing&&!opened&&<span className="big-play"><svg viewBox="0 0 24 24" width="25" height="25" aria-hidden><path fill="currentColor" d="M6 3L21 12 6 21Z"/></svg></span>}
      </button>}
      {overlay?.(f)}
      {cap&&<span className="captions">{cap}</span>}
      {error&&<span className="play-error">视频未能载入，<button onClick={()=>{setError(false);video.current?.load()}}>重试</button></span>}
    </div>
    <div className={'scrub'+(lead?' filmstrip':'')}
      style={lead ? {backgroundImage: 'url('+__FILM_MEDIA__+'/stills/strip.jpg)'} : undefined}>
      <div className="rail"><i style={{width:(100*f/(info.n-1))+'%'}} /></div>
      {marks.map(([n,label])=><i key={n} className="tick" style={{left:100*n/(info.n-1)+'%'}} title={label}/>)}
      <b className="needle" style={{left:100*f/(info.n-1)+'%'}}/>
      <input aria-label="逐帧定位" aria-valuetext={'第 '+f+' 帧'} type="range" min="0" max={info.n-1} value={f} onChange={e=>seek(+e.target.value)}/>
    </div>
    <div className="deck">
      <button onClick={toggle} className="transport">{playing?'暂停':f===info.n-1?'重播':'播放'}</button>
      <div className="step">
        <button onClick={()=>seek(f-1)} aria-label="上一帧" title="上一帧" disabled={f===0}>‹</button>
        <output title="秒:帧，24 帧每秒">{clock(f)} <span>/ {clock(info.n)}</span></output>
        <button onClick={()=>seek(f+1)} aria-label="下一帧" title="下一帧" disabled={f>=info.n-1}>›</button>
      </div>
      <span className="spacer"/>
      <button className="rate" onClick={()=>{const s=speed===1?0.5:speed===0.5?0.25:1;setSpeed(s);if(video.current)video.current.playbackRate=s}} aria-label="切换播放速度">{speed}×</button>
      <button aria-pressed={loop} onClick={()=>setLoop(!loop)}>循环</button>
      {info.a?<button onClick={()=>setMute(!mute)} aria-pressed={mute}>{mute?'开声':'静音'}</button>:<span className="silent">无声</span>}
      {subtitle&&<button aria-label="中文字幕" aria-pressed={cc} onClick={()=>setCC(!cc)}>CC</button>}
      <button aria-label={wide?'退出全屏':'全屏'} onClick={expand}><svg width="15" height="15" viewBox="0 0 16 16" aria-hidden><path stroke="currentColor" fill="none" strokeWidth="1.6" d="M1 6V1h5M10 1h5v5M1 10v5h5M10 15h5v-5"/></svg></button>
    </div>
    {!wide&&marks.length>0&&<div className="marks">{marks.map(([n,label])=><button key={n} onClick={()=>seek(n)}><span>{clock(n)}</span> {label}</button>)}</div>}
    {children}
  </div>
}
