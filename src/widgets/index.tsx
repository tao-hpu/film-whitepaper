import {useState, type ReactNode, type ComponentType} from 'react'
import {Lens,Motion,Reveal} from './Camera'
import {Player} from '../components/Player'

function Lab({title,children}:{title:string;children:ReactNode}){
  return <section className="lab" aria-label={title}><div className="labtitle">{title}</div>{children}</section>
}
function Switch({names,index,onChange}:{names:string[],index:number,onChange:(n:number)=>void}){
  return <div className="picks">{names.map((s,i)=><button key={s} aria-pressed={index===i} onClick={()=>onChange(i)}>{s}</button>)}</div>
}
function Hint({children}:{children:ReactNode}){
  return <div className="hint" aria-live="polite">{children}</div>
}
function look(n:number){
  return n>=5&&n<39?'我就试试椅子。':n>=55&&n<79?'是是是。':''
}
function before(n:number) {
  return n>=48&&n<92?'好了，这下看着有胆子了。':n>=148&&n<174?'帽子不错。':n>=180&&n<216?'呃……你也是。':''
}
function Jump(){
  const [idx,set]=useState(0)
  const [angle,change]=useState(15)
  const rad=angle*Math.PI/180
  const x=97+66*Math.sin(rad), y=34+66*Math.cos(rad)
  return <Lab title="同一刀的三种剪法">
    <Player clip={['look-0','punch','look-14'][idx]} title="试椅子与拿饮料" marks={idx===2?[[41,'切出'],[54,'眼神'],[55,'切回']]:[[47,'前一帧'],[48,'后一帧']]} subtitle={look}/>
    <Switch index={idx} names={['原剪','只推近','切去看她']} onChange={set}/>
    <Hint>{['先看一遍。再点「前一帧」和「后一帧」，轮流看窗框、红肩膀和拿杯子的手。','后半镜做了数字裁切。人物变大，背景变化更好理解了，伸手的过程依然缺失。','换入她低头再抬眼的 14 帧。声音和总长都没变。你还在追那只手吗？'][idx]}</Hint>
    <div className="diagram">
      <svg viewBox="0 0 211 124" role="img" aria-label="俯视机位夹角">
        <line x1="97" y1="34" x2="97" y2="100" stroke="currentColor" strokeDasharray="3 3"/>
        <circle cx="97" cy="34" r="6" fill="currentColor"/><text x="97" y="17">演员</text>
        <path d={'M97 74 A40 40 0 0 0 '+(97+40*Math.sin(rad))+' '+(34+40*Math.cos(rad))} stroke="var(--green)" fill="none"/>
        <path d={'M97 34 L'+x+' '+y} stroke="var(--green)" strokeWidth="2"/>
        <circle cx="97" cy="100" r="5" fill="currentColor"/><text x="82" y="107">A</text>
        <circle cx={x} cy={y} r="6" fill="var(--green)"/><text x={x+16} y={y+5}>B</text>
      </svg>
      <div><label>俯视机位夹角　<b>{angle}°</b>
        <input type="range" min="0" max="90" step="5" value={angle} onChange={e=>change(+e.target.value)}/></label>
        <small>{angle<30?'同景别时，先检查小幅换位有没有让人物弹一下。':'视角差异变大了，还要核对动作和轴线。'} 此图只演示几何关系。</small></div>
    </div>
  </Lab>
}
function Axis(){
  const [cross,set]=useState(0)
  return <Lab title="把机位搬到对面">
    <Player clip={'axis-'+cross} title="白衬衫和红帽的对视" marks={[[39,'看向右边'],[40,'反打']]}/>
    <Switch names={['同侧拍摄','模拟越轴']} index={cross} onChange={set}/>
    <div className="diagram">
      <svg viewBox="0 0 220 114" role="img" aria-label={cross?'两个机位分处轴线两侧':'两个机位位于轴线同侧'}>
        <path d="M4 56H216" stroke="currentColor" strokeDasharray="4 3"/>
        <path d="M158 94L49 56" stroke="currentColor"/><path d={'M62 '+(cross?18:94)+'L171 56'} stroke="var(--green)" strokeWidth="2"/>
        <circle cx="49" cy="56" r="7" fill="currentColor"/><circle cx="171" cy="56" r="7" fill="var(--green)"/>
        <text x="42" y="43">白衬衫</text><text x="178" y="43">红帽</text>
        <text x="163" y="105">机位 A</text><text x="55" y={cross?14:105}>机位 B</text>
      </svg>
      <strong>白衬衫 →　{cross?'红帽 →':'← 红帽'}</strong>
    </div>
    <Hint>{cross?'只镜像第二镜来模拟视线同向。仔细看，闺蜜的位置也换了。真实越轴还会改变背景和透视。':'先看白衬衫的眼睛，再看红帽的眼睛。两人的视线在画框之间接上了。'}</Hint>
  </Lab>
}
function Action(){
  const [idx,set]=useState(1)
  return <Lab title="同一只手，三种接法">
    <Player clip={'hat-'+idx*6} title="白 T 拉帽檐" marks={[[17,'换景前'],[18,'换景后']]}/>
    <Switch names={['重复 6 帧','连续动作','跳过 6 帧']} index={idx} onChange={set}/>
    <Hint>{['后镜往前取了四分之一秒。手已经碰到帽子，又回头去碰了一次。','手指和帽檐继续沿原方向运动。后镜用同一条素材裁近，方便隔离时间的影响。','手直接往下跳了一段。试试 0.25×，专看指尖与帽檐的距离。'][idx]}</Hint>
  </Lab>
}
function Detail(){
  const [i,set]=useState(0)
  return <Lab title="这杯饮料去了哪里？">
    <Player clip={i?'nocup':'cup'} title="把饮料交给朋友" marks={i?[[36,'直接接笑容']]:[[36,'杯子落下'],[83,'她的反应'],[118,'空手离开']]}/>
    <Switch index={i} names={['保留交杯特写','去掉交杯特写']} onChange={set}/>
    <Hint>{i?'她面前多了一杯。留意你是何时才推断出他把杯子交给了她。':'从一杯到两杯，再到他空手走开。让动作解释他做了什么决定。'}</Hint>
  </Lab>
}
function Pov(){
  return <Lab title="红帽檐下的第一视角">
    <Player clip="pov" title="闺蜜扣帽、帽檐下看鞋和三人同框" marks={[[49,'旁观'],[50,'借他的眼睛看'],[128,'回到三人']]} subtitle={n=>before(n+36)}/>
    <Hint>先看画面上缘那条红色的弧。少了前面扣帽的动作，你还认得出它吗？</Hint>
  </Lab>
}
function Sound(){
  const [i,set]=useState(0)
  const [j,setJ]=useState(12)
  const [l,setL]=useState(18)
  const delta=i?l:j
  const audio=i?56:18, pic=i?audio-l:audio+j, len=i?86:84
  const track=(label:string,n:number,a:string,b:string)=><div className="track">
    <span>{label}</span><div><i style={{width:n/len*100+'%'}}>{a}</i><i>{b}</i></div></div>
  return <Lab title="固定对白，移动画面切点">
    <Switch index={i} names={['J 剪 · 先听到人声','L 剪 · 让尾音留下']} onChange={set}/>
    <Player clip={(i?'l-':'j-')+delta} title="声画错开的对白实验" marks={!delta?[[audio,'声音与画面同步']]:[[Math.min(pic,audio),i?'画面先走':'人声先进'],[Math.max(pic,audio),i?'尾音结束':'切到说话者']]} subtitle={n=>i?before(n+36):n>=18&&n<52?'我没戴帽子。':n>=59&&n<82?'对。':''}/>
    <div className="tracks">
      {track('画面',pic,i?'两人':'红帽',i?'帽檐下':'白衬衫')}
      {track('声音',audio,i?'她说话':'底声',i?'底声':'他开口')}
    </div>
    <label className="adjust">{i?'让尾音跨过切点':'推迟切到说话人'}<b>{delta} 帧 · {(delta/24).toFixed(2)} 秒</b>
      <input aria-label="声画间隔" type="range" value={delta} min={i?6:0} max={i?24:18} step={6} onChange={e=>(i?setL:setJ)(+e.target.value)}/>
    </label>
    <Hint>{i?'她的尾音还在，视野已被红帽遮住。选 6 帧看接近成片的时机，再拉到 24 帧。':'声音起点固定在第 18 帧。听见“我没戴帽子”时，你想看回答的人，还是说错话的人？'} 两条色带标出这一次交接，后面的接话保留。</Hint>
  </Lab>
}
function Timing(){
  const [n,set]=useState(14),[i,flip]=useState(0)
  const start=48-Math.ceil(n/2)
  return <Lab title="14 帧的玩笑">
    <Player clip={'look-'+n+(i&&n&&n!==14?'t':'')} title="低头憋笑，抬眼看他" marks={n?[[start,'反应开始'],[start+n,'切回']]:[[48,'原切点']]} subtitle={look}/>
    <label className="adjust">反应镜头长度 <b>{n} 帧 · {(n/24).toFixed(3)} 秒</b>
      <input aria-label="反应镜头长度" type="range" min="0" max="14" value={n} onChange={e=>set(+e.target.value)}/>
    </label>
    <div className="beats">{Array.from({length:14},(_,k)=>
      <span className={(i?k>=14-n:k<n)?'lit':''} key={k}>{k+1}</span>)}</div>
    <Switch names={['从头留 · 低头','从尾留 · 抬眼']} index={i} onChange={v=>{flip(v);if(n===0||n===14)set(10)}}/>
    <div className="picks presets">{[0,6,10,14].map(a=><button key={a} aria-pressed={a===n} onClick={()=>set(a)}>{a} 帧</button>)}</div>
    <Hint>{n===14?'14 帧覆盖原剪点前后各 7 帧。点上面的取法会先切换到 10 帧，方便比较。':!n?'原剪。没有反应镜头，试着盯住手和饮料。':i?'保留抬眼的结尾。她还有时间酝酿这一下吗？':'保留低头的开头。你看到她的眼神落到他身上了吗？'} 全段固定 84 帧，声音不动。</Hint>
  </Lab>
}
const names=['他举杯','白衬衫回望','她比了个二']
const questions:Record<string,string>={abc:'两人对视之后她才出现。这个手势像是在替谁记数？',acb:'她被夹在两个男人中间。你会把她当作提醒者吗？',bac:'从白衬衫开始。现在是谁在主动观察？',bca:'她的手势放在回望之后。举杯更像掩饰还是回应？',cab:'先看见数字，再看见两道目光。这个数字有了什么含义？',cba:'以举杯收尾。他是在回答谁？'}
function Montage(){
  const [order,set]=useState([0,1,2])
  const seq=order.map(k=>'abc'[k]).join('')
  function swap(i:number){
    const next=[...order]; [next[i],next[i+1]]=[next[i+1],next[i]]; set(next)
  }
  return <Lab title="三段无声画面，六种排列">
    <Player clip={'order-'+seq} title="饭桌边的三道目光" marks={order.map((k,i)=>[36*i,names[k]])}/>
    <div className="splice">{order.map((n,i)=><span key={i}><b>{'ABC'[n]}</b>{names[n]}{i<2&&<button aria-label={'交换第 '+(i+1)+' 和 '+(i+2)+' 镜'} onClick={()=>swap(i)}>⇄</button>}</span>)}</div>
    <div className="picks presets">{Object.keys(questions).map(q=><button key={q} aria-pressed={seq===q} onClick={()=>set([...q].map(x=>'abc'.indexOf(x)))}>{q.toUpperCase()}</button>)}</div>
    <Hint>{questions[seq]} 每镜均为 36 帧，素材起止不变。</Hint>
  </Lab>
}
function Eye(){
  const [idx,set]=useState(0)
  const overlay=(n:number)=>{
    if(!idx)return null
    const [x,y]=n<54?[43,30]:n<116?[68,31]:[42,32]
    return <span className="focus" style={{left:x+'%',top:y+'%'}}/>
  }
  return <Lab title="下一眼会落在哪里？">
    <Player title="杯沿上的视线和窗前的回应" clip="glance" marks={[[53,'看向右侧'],[54,'他回望'],[116,'切回']]} overlay={overlay}/>
    <Switch names={['先自己看','标出眼睛的位置']} index={idx} onChange={set}/>
    <Hint>在切点前停住，用手指预判下一张脸的位置，再前进一帧。圈出的是人物眼睛的大致区域，观众可能先看杯子。这里没有采集眼动数据。</Hint>
  </Lab>
}
export const widgets:Record<string,ComponentType>={jump:Jump,axis:Axis,action:Action,detail:Detail,pov:Pov,sound:Sound,timing:Timing,montage:Montage,eye:Eye,lens:Lens,motion:Motion,reveal:Reveal}
