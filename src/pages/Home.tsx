import {Link} from 'react-router-dom'
import {live,parts,chapterPath} from '../chapters'
import {useProgress} from '../site/progress'
import {Player} from '../components/Player'

export function Home(){
  const {isVisited,reset}=useProgress()
  const count=live.filter(c=>isVisited(c.slug)).length
  const next=live.find(c=>!isVisited(c.slug))||live[0]
  return <div className="home">
    <header className="coverTitle">
      <h1>电影白皮书<span> · 从观众到导演</span></h1>
      <p>“这一刀看着不舒服，可我说不上来为什么。”</p>
    </header>
    <div className="feature">
      <Player lead clip="horizon" title="开场试映，白 T 举起饮料，旅馆变成西部小镇"/>
      <div className="filmcredit"><span>《MOTEL 419》第六章 · 第三眼</span><span>24 帧 / 秒　拖动胶片逐帧看</span></div>
    </div>
    <div className="intro">
      <p>同一场戏，换一个切点，笑话还成立吗？用《第三眼》的原剪和成片做十次实验。每次先凭直觉选，再慢下来，找出改变感受的那一帧。</p>
      <Link to={chapterPath(next)} className="start">{count&&count<live.length?'继续':'从'}第 {next.num} 课{!count||count===live.length?'开始':''}　→</Link>
    </div>
    {parts.map((part,i)=><section key={part.name} className="coursePart">
    <div className="coursehead"><h2>{part.name}</h2>{i===0&&<small>已读 {count} / {live.length}{count>0&&<button onClick={()=>{if(window.confirm('要清除本机的已读标记吗？'))reset()}}>重置</button>}</small>}</div>
    <div className="courseList">{part.chapters.filter(c=>c.status==='live').map(c=><section key={c.slug}>
      <Link className="lesson" to={chapterPath(c)}>
        <img loading="lazy" src={__FILM_MEDIA__+'/stills/'+c.num+'.jpg'} alt="" width="160" height="90"/>
        <div><h3><span>{c.num}</span> {c.title}{isVisited(c.slug)&&<small>　已读</small>}</h3><p>{c.hook}</p></div>
      </Link>
      <Link className="experiment" to={chapterPath(c)+'#tool'}>{c.tool} ↗</Link>
    </section>)}</div>
    </section>)}
    <aside className="provenance">《电影白皮书》会随着新案例继续更新。片例取自 TAO HAI 的 AI 音乐电影《MOTEL 419 · OFF THE RECORD》。原剪、成片和为课堂重排的版本会分别标明。播放器时码为片段内的秒与帧，从零计。已读记录仅保存在当前浏览器。</aside>
  </div>
}
