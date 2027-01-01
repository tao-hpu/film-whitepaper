# 电影白皮书 · 从观众到导演

[在线阅读](https://film.fim.ai/)　·　[直接试剪 14 帧](https://film.fim.ai/ch/timing#tool)

从一次真实的审片意见出发，在同一组表演里试不同的切法。每课先看短片，再动手改一个变量。支持逐帧定位、循环、变速和分享实验链接。已读进度保存在当前浏览器。

| 课 | 看片时遇到的问题 | 实验 |
| --- | --- | --- |
| [01 跳切与景别](https://film.fim.ai/ch/jump-cut) | 为什么跳了一下 | 原剪、裁近、反应镜头和机位角度 |
| [02 轴线与正反打](https://film.fim.ai/ch/screen-direction) | 他们在看彼此吗 | 模拟越轴 |
| [03 动作匹配](https://film.fim.ai/ch/match-on-action) | 手碰帽檐时怎么切 | 重复和省略 6 帧 |
| [04 反应、切出与插入](https://film.fim.ai/ch/reaction) | 一杯饮料能交代什么 | 交杯特写与帽檐下的第一视角 |
| [05 声音先走，画面留下](https://film.fim.ai/ch/split-edit) | 说话时应该看谁 | 调整 J 剪和 L 剪 |
| [06 节奏与停顿](https://film.fim.ai/ch/timing) | 四帧能改变什么 | 反应镜头留头或留尾 |
| [07 蒙太奇与时间](https://film.fim.ai/ch/montage) | 谁先看见了谁 | 三段表演六种排列 |
| [08 默奇的剪辑六法则](https://film.fim.ai/ch/rule-of-six) | 怎么在情绪与接戏间取舍 | 预判下一眼的落点 |
| [09 焦距与透视](https://film.fim.ai/ch/lens) | 远处的人怎么变大了 | 取景裁切与双人透视模拟 |
| [10 摄影机运动](https://film.fim.ai/ch/movement) | 为什么整条街在转 | 锁定躯干与拉镜头对照 |

片例取自 TAO HAI 的 AI 音乐电影《MOTEL 419》第六章《OFF THE RECORD · 第三眼》，含原剪、成片及课堂重剪。教学版可能裁切、静音、镜像或重排，相关实验内有说明。

## 本地运行

教学短片和剧照由 film.fim.ai 提供。克隆后可联网预览，仓库不含影片文件。

使用 Node.js 22 与 pnpm。依次执行 `pnpm install --frozen-lockfile` 和 `pnpm dev`，本地预览端口为 5197。执行 `pnpm build` 检查课程与片例索引，编译 TypeScript 并生成静态站点。

React、Vite、Markdown、章节独立链接，沿用[雅思白皮书](https://ielts.fim.ai/)与[体重白皮书](https://body.fim.ai/)的阅读框架。
