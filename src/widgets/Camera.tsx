import {useState} from 'react'
import {Player} from '../components/Player'

function Choices({labels,value,onPick}:{labels:string[];value:number;onPick:(v:number)=>void}){
  return <div className="picks">{labels.map((label,i)=>
    <button type="button" key={label} onClick={()=>onPick(i)} aria-pressed={i===value}>{label}</button>
  )}</div>
}

function Silhouette({x,height,color}:{x:number;height:number;color:string}){
  return <g transform={'translate('+x+' 78) scale('+(height/100)+')'} fill={color}>
    <circle cy="-43" r="7"/>
    <path d="M-3 -38L3 -38L4 -35Q13 -34 13 -30L16 -3L12 -2L8 -23L9 7L8 46L11 50H3L0 10L-3 50H-11L-8 46L-9 7L-8 -23L-12 -2L-16 -3L-13 -30Q-13 -34 -4 -35Z"/>
  </g>
}

// 36 × 20.25 mm image area, rectilinear projection. Equal heights, 6 m apart in depth.
function Perspective(){
  const [mm,setMm]=useState(50)
  const [move,pick]=useState(1)
  const near=move?mm*.15:7.5
  const ratio=near/(near+6)
  const h=156*1.70*mm/(20.25*near)
  const x=mm/near*278/36
  const angle=2*Math.atan(18/mm)*180/Math.PI
  return <section className="optics" aria-label="双人透视模拟">
    <Choices labels={['固定机位','保持近人等大']} value={move} onPick={pick}/>
    <div className="projection">
      <svg viewBox="0 0 278 156" aria-label="两位等高人物的针孔成像示意" role="img">
        <rect width="278" height="156" fill="#f3dec2"/>
        <path d="M0 78H278V156H0Z" fill="#e3c4a1"/>
        <circle cx="139" cy="62" r="22" fill="#e49054"/>
        <path stroke="#745540" opacity=".38" d="M0 78H278M0 155L139 78L278 155M74 155L139 78L203 155"/>
        <Silhouette x={139+.94*x*ratio} height={h*ratio} color="#235664"/>
        <Silhouette x={139-.94*x} height={h} color="#812741"/>
        <g stroke="#812741" strokeWidth="1.25">
          <path d={'M17 '+(78-h/2)+'h6m-3 0v'+h+'m-3 0h6'}/>
          <path stroke="#235664" d={'M255 '+(78-h*ratio/2)+'h6m-3 0v'+h*ratio+'m-3 0h6'}/>
        </g>
      </svg>
      <dl>
        <div><dt>相机到近人</dt><dd>{near.toFixed(2)} 米</dd></div>
        <div><dt>水平视角</dt><dd>{angle.toFixed(1)}°</dd></div>
        <div><dt>远人像高 ÷ 近人像高</dt><dd>{(100*ratio).toFixed(1)}%</dd></div>
      </dl>
    </div>
    <label className="adjust">焦距 <b>{mm} mm</b>
      <input type="range" aria-label="模拟焦距" min="24" max="85" value={mm} onChange={e=>setMm(+e.target.value)}/>
    </label>
    <div className="picks">{[24,35,50,85].map(f=><button key={f} aria-pressed={f===mm} onClick={()=>setMm(f)}>{f} mm</button>)}</div>
    <div className="hint">{move?'焦距越长，相机退得越远。红色人物一样高，蓝色人物逐渐追上来。':'相机在原地。两人一起放大或缩小，像高比固定在 55.6%。'} 两人身高均为 1.70 米，前后相隔 6 米。图中数字为演示设定。</div>
  </section>
}

export function Lens(){
  const [shot,change]=useState(0)
  const [crop,set]=useState(1)
  return <section className="lab camera" aria-label="焦距与透视">
    <div className="labtitle">只裁画面，能让两个人靠近吗？</div>
    <Player title="街道两端的对峙" clip={shot?'sunset':'street'}
      marks={shot?[[0,'前景肩膀'],[30,'肩膀出画'],[72,'面部近景']]:[[0,'两人入画'],[30,'手指张开'],[61,'街道尽头']]}
      videoStyle={()=>({transform:'scale('+crop+')',transformOrigin:shot?'42% 42%':'41% 50%'})}/>
    <Choices labels={['街道远景','落日反打']} value={shot} onPick={i=>{change(i);set(1)}}/>
    <label className="adjust">画面裁切 <b>{crop.toFixed(1)}×</b>
      <input type="range" aria-label="实片裁切倍率" min="1" max="2.5" step=".1" value={crop} onChange={e=>set(+e.target.value)}/>
    </label>
    <div className="hint">{shot?'回到 1×。看右边的肩膀什么时候离开，再看白衬衫的眼睛。这个反打本身就有运动。':'暂停在手指张开的位置，拖动倍率。比较手指的长度和街对面那个人的身高。'} 滑块只裁切现有画面。</div>
    <h3>换到同一组等高人物，试两种拍法</h3>
    <Perspective/>
  </section>
}

// Frame, belt centre, base of neck. Manually sampled on a 256 × 144 copy.
// Interpolate positions, then compute roll. No pixels are invented outside the frame.
const anchors=[
  [0,130,74,127,30],[3,130,74,127,30],[6,129,75,128,31],[9,127,77,134,33],
  [12,125,79,144,39],[15,124,80,153,47],[18,123,81,158,52],[21,123,82,160,55],
  [24,123,82,161,56],[32,121,82,161,56],[40,120,82,161,56],[48,119,82,161,56],
  [56,118,81,161,57],[64,118,81,162,58],[72,117,80,162,59],[80,116,79,163,60],
  [88,115,78,163,62],[95,114,77,163,63]
]
function pose(frame:number){
  const j=anchors.findIndex(p=>p[0]>=frame)
  const b=anchors[j<0?anchors.length-1:j],a=anchors[Math.max(0,j-1)]
  const t=(frame-a[0])/(b[0]-a[0]||1)
  const [,x,y,u,v]=a.map((val,i)=>val+(b[i]-val)*t)
  return {x,y,u,v,roll:Math.atan2(u-x,y-v)}
}
export function Motion(){
  const [weight,set]=useState(0)
  const [line,show]=useState(false)
  const k=weight/100
  function lock(n:number){
    const {x,y,roll}=pose(n)
    return {transformOrigin:x/256*100+'% '+y/144*100+'%',
      transform:'translate('+(128-x)*k/256*100+'%,'+(81-y)*k/144*100+'%) rotate('+(-k*roll)+'rad)'}
  }
  function guide(n:number){
    const {x,y,u,v,roll}=pose(n)
    const dx=x+(128-x)*k,dy=y+(81-y)*k
    return <svg aria-hidden="true" className="roll-guide" viewBox="0 0 256 144">
      {line&&<>
        <path stroke="#fff" strokeDasharray="2 2" opacity=".85" d={'M'+dx+' 0V144'}/>
        <g transform={'translate('+dx+' '+dy+') rotate('+(-k*roll*180/Math.PI)+')'}>
          <path stroke="#74f6f2" strokeWidth="1.3" d={'M0 0L'+(u-x)+' '+(v-y)}/>
          <circle r="2.1" fill="#74f6f2"/><circle cx={u-x} cy={v-y} r="2.1" fill="#74f6f2"/>
        </g>
      </>}
      {weight>0&&<g><rect x="5" y="5" rx="2" width="47" height="13" fill="#10151dcc"/>
        <text x="9" y="14" fontSize="7.5" fill="white">旋转 {Math.round(-k*roll*180/Math.PI)}°</text></g>}
    </svg>
  }
  return <section className="lab camera" aria-label="人物运动参照">
    <div className="labtitle">同一次闪避，谁在转？</div>
    <Player title="白衬衫后仰闪避" clip="dodge" videoStyle={lock} overlay={guide}
      marks={[[0,'直立'],[9,'开始后仰'],[24,'躲开'],[88,'身体放平']]}/>
    <div className="picks">{[0,50,100].map((v,i)=><button key={v} aria-pressed={weight===v} onClick={()=>set(v)}>{['原片','跟一半','锁住躯干'][i]}</button>)}
      <button aria-pressed={line} onClick={()=>show(!line)}>显示参照线</button>
    </div>
    <label className="adjust">跟随幅度 <b>{weight}%</b>
      <input aria-label="躯干跟随幅度" type="range" value={weight} min="0" max="100" onChange={e=>set(+e.target.value)}/>
    </label>
    <div className="hint">{weight===0?'先看腰和肩，再看右边的门框。试试暂停在「躲开」，换成「锁住躯干」。':weight===100?'腰部靠近画面中央，躯干维持竖直。看看太阳和街道转去了哪里。':'画面跟随了部分后仰，人物和街道分担了倾斜。'} {line?'青线连腰和颈，虚线指向画面竖直方向。':''} 深色边角是原画边界。</div>
  </section>
}

export function Reveal(){
  const [tight,set]=useState(0)
  return <section className="lab camera" aria-label="拉开后透露的信息">
    <div className="labtitle">最晚什么时候该让观众看见桌面？</div>
    <Player clip="reveal" title="泳池旁的双人镜头" marks={[[0,'双手靠近'],[48,'两人分开'],[92,'桌面入画']]}
      videoStyle={n=>({transform:'scale('+(tight?1+.8*Math.min(1,n/92):1)+')', transformOrigin:'48% 28%'})}/>
    <Choices labels={['成片拉开','逐渐裁近']} value={tight} onPick={set}/>
    <div className="hint">{tight?'随时间逐渐放大，留意桌面和饮料少了多少。教学裁切只改变取景范围。':'看完两只手，再看画面下边缘。桌上的杯子和两人的距离何时变得重要？'}</div>
  </section>
}
