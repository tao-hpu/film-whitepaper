export interface Chapter {
  slug: string
  num: string
  title: string
  hook: string
  bridge: string
  status: 'live' | 'planned'
  core?: boolean
  tool: string
  file: string
  keywords: string
}

export const parts: {name: string, chapters: Chapter[]}[] = [
  { name: '剪辑基础', chapters: [
    { slug: 'jump-cut', num: '01', title: '跳切与景别', hook: '为什么两张差不多的画面，接起来反而跳了一下？', bridge: '找出跳切的原因', status: 'live', tool: '同一刀的三种剪法', file: '01.md', keywords: '机位 角度 30 度 视角 轴向切换 景别 画面抽动 jump cut' },
    { slug: 'screen-direction', num: '02', title: '轴线与正反打', hook: '两个人分开拍，怎么让观众相信他们在对视？', bridge: '建立空间关系', status: 'live', tool: '把机位搬到对面', file: '02.md', keywords: '180 越轴 过肩 视线 站位 OTS reverse shot' },
    { slug: 'match-on-action', num: '03', title: '动作匹配', hook: '手刚碰到帽檐，在哪一帧换景别？', bridge: '找到动作切点', status: 'live', tool: '让动作重复或消失', file: '03.md', keywords: '接戏 动接动 静接静 运动 动作重复 余量 match on action' },
    { slug: 'reaction', num: '04', title: '反应、切出与插入', hook: '一双拖鞋和两杯饮料，为什么都值得单独给一镜？', bridge: '让细节讲故事', status: 'live', tool: '拿掉交杯特写', file: '04.md', keywords: '空镜 道具 反应 过渡 潜台词 POV 第一人称 主观镜头 切出 cutaway insert reaction' },
    { slug: 'split-edit', num: '05', title: '声音先走，画面留下', hook: '一边听人说话，一边看另一个人，故事会偏向谁？', bridge: '听懂声音桥', status: 'live', tool: '错开对白与画面', file: '05.md', keywords: '声画 J-Cut L-Cut J剪 L剪 环境声 拟音 画外音 音乐 音效 声音桥 房间底声 主观声音' },
    { slug: 'timing', num: '06', title: '节奏与停顿', hook: '同样剪短四帧，剪掉开头和剪掉结尾有什么区别？', bridge: '读懂表演的节拍', status: 'live', tool: '14 帧的玩笑', file: '06.md', keywords: '悬念 节奏 喜剧 包袱 节拍 音乐 MV 卡点 timing 14帧 眨眼' },
    { slug: 'montage', num: '07', title: '蒙太奇与时间', hook: '三个人都没说话，谁先发现了谁？', bridge: '用顺序改变意义', status: 'live', tool: '重排三个镜头', file: '07.md', keywords: '库里肖夫 平行 交叉 蒙太奇 省略 形状匹配 转场 graphic match cut montage' },
    { slug: 'rule-of-six', num: '08', title: '默奇的剪辑六法则', hook: '情绪对了，杯子却移位了。该留哪一条？', bridge: '做一次剪辑取舍', status: 'live', tool: '跟踪视线，做出取舍', file: '08.md', keywords: '沃尔特 Walter Murch 眨眼之间 视觉焦点 视线 视觉重心 情绪 六法则 审片 51% eye trace' },
  ] },
  { name: '摄影与导演', chapters: [
    { slug: 'lens', num: '09', title: '焦距与透视', hook: '人一样大，身后的街道为什么忽然近了？', bridge: '分清视角与透视', status: 'live', tool: '换焦距，挪机位', file: '09.md', keywords: '焦段 长焦 广角 视场角 压缩感 畸变 变焦 裁切 机位 距离 透视 dolly zoom' },
    { slug: 'movement', num: '10', title: '摄影机运动', hook: '人向后倒，能让整条街替他转过去吗？', bridge: '选择运动的参照物', status: 'live', tool: '把画面锁在人物身上', file: '10.md', keywords: '运动镜头 推 拉 摇 移 跟 升降 翻滚 滚转 运镜 第一视角 主观 POV 升级 身体锁定 参照物 tracking roll' },
  ] },
]
export const allChapters=parts.flatMap(p=>p.chapters)
export const live=allChapters.filter(c=>c.status==='live')
export const chapterPath=(c:Chapter)=>'/ch/'+c.slug
export const findChapter=(slug:string)=>live.find(c=>c.slug===slug)
export function neighbors(slug:string) {
  const i=live.findIndex(c=>c.slug===slug)
  return {prev:live[i-1],next:live[i+1]}
}
export const WIKI_SLUG:Record<string,string> = Object.fromEntries(live.map(c=>[c.title,c.slug]))
