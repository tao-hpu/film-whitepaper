import {useState} from 'react'
import {live} from '../chapters'

export function Note({slug}:{slug:string}) {
  const key='film:note:'+slug
  const [note,setNote]=useState(()=>{try{return localStorage.getItem(key)||''}catch{return ''}})
  const [hint,setHint]=useState('')
  const [share,setShare]=useState('')
  const [fallback,setFallback]=useState(false)
  function download(){
    const notes=live.map(c=>{
      let s=''
      try{s=localStorage.getItem('film:note:'+c.slug)||''}catch{/* current page still works */}
      return '## '+c.num+' '+c.title+'\n\n'+(slug===c.slug?note:s)+'\n'
    })
    const url=URL.createObjectURL(new Blob(['# 电影白皮书 · 读片笔记\n\n'+notes.join('\n')],{type:'text/markdown;charset=utf-8'}))
    const a=document.createElement('a');a.href=url;a.download='电影白皮书-读片笔记.md';a.click()
    setTimeout(()=>URL.revokeObjectURL(url),3000)
  }
  return <aside className="notepad">
    <label htmlFor="note">我的读片笔记</label>
    <textarea id="note" value={note} rows={3} placeholder="哪一帧改变了我的感受？如果自己剪，我会……" onChange={e=>{
      setNote(e.target.value)
      try{localStorage.setItem(key,e.target.value);setHint('已存在本机')}catch{setHint('无法保存到本机，请导出')}
    }}/>
    <div><small role="status">{hint||'仅当前浏览器可见'}</small>
      <button onClick={download}>导出全书笔记</button>
      <button onClick={async()=>{
        const url=location.origin+location.pathname+'#tool'
        try{await navigator.clipboard.writeText(url);setShare('已复制实验链接');setTimeout(()=>setShare(''),2200)}
        catch{setFallback(true)}
      }}>{share||'分享本课实验'}</button>
    </div>
    {fallback&&<input aria-label="实验链接" readOnly value={location.origin+location.pathname+'#tool'} onFocus={e=>e.target.select()}/>}
  </aside>
}
