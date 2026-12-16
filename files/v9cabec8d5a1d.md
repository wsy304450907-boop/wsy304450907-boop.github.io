---
name: minimax-h3-prompt-engineering-cn
description: 面向 MiniMax H3 的中文提示词工程 Skill。用于把自然语言需求、剧本、首尾帧、多参考图片、参考视频和参考音频，编译为符合 H3 官方结构的 T2VA、I2VA、FL2VA、L2VA 或 Ref2VA 提示词，并完成时间轴、角色、镜头、对白、音频、关键帧和连续性检查。
compatibility: 适用于能读取 Markdown Skill 的 Codex、Claude Code、Cursor、Windsurf、LangChain 等 Agent，也可作为人工编写 H3 Prompt 的生产手册。
version: 2.0.0
updated: 2026-08-31
language: zh-CN
sources:
  - https://github.com/MiniMax-AI/MiniMax-H3
  - https://github.com/MiniMax-AI/MiniMax-H3/blob/main/README.zh-CN.md
  - https://huggingface.co/MiniMaxAI/MiniMax-H3/blob/main/docs/VIDEO_PROMPT_WRITING_GUIDE_base_en.md
  - https://github.com/MiniMax-AI/MiniMax-H3/blob/main/skills/h3-prompt-writing/SKILL.md
  - https://github.com/MiniMax-AI/MiniMax-H3/blob/main/skills/h3-prompt-writing/references/ref-en.txt
---

# MiniMax H3 提示词工程技巧

> 本文以 MiniMax H3 官方仓库 README、官方 Base Prompt Guide、官方 `h3-prompt-writing` Skill 和官方 Ref2VA Guide 为依据。第 21–25 章按 2026-08-31 获取的官方文档逐节完整覆盖其有效信息；固定字段、标签、指令行、时间格式和命令保留官方写法。标为“工程建议”或“原理推导”的内容，是在官方结构之上总结出的生产经验，不代表 MiniMax 官方承诺。

## 1. Skill 的目标

本 Skill 不只是“把描述写得更华丽”，而是把用户意图编译成 H3 更容易执行的**多模态时序规格**。最终 Prompt 应同时回答以下问题：

1. 这是哪一种生成模式？
2. 哪些素材是角色参考，哪些是关键帧，哪些是运动或音色参考？
3. 视频从什么状态开始，经过什么可观察变化，最后停在什么状态？
4. 每个镜头何时开始，为什么切换？
5. 谁在说话，台词是什么语言，口型属于谁？
6. 环境声、动作声、对白、画内音乐和画外配乐分别属于哪一层？
7. 哪些外观、空间、物体状态和声音关系必须保持不变？
8. 视频时长能否容纳这些动作和台词？

高质量 H3 Prompt 的本质是：

```text
自然语言需求
→ 任务模式识别
→ 参考素材角色分配
→ 时间轴与状态机
→ 官方 Prompt 结构
→ 生成参数
→ 视听验收
```

---

## 2. 适用场景

在以下任务中启用本 Skill：

- 文生音视频：T2VA
- 首帧图生音视频：I2VA
- 首尾帧图生音视频：FL2VA
- 尾帧图生音视频：L2VA
- 多图片、多视频、多音频的全参考生成：Ref2VA
- 需要原生对白、旁白、环境声、动作音效或配乐的短片
- 需要固定角色、服装、场景、道具和镜头轴线的系列视频
- 需要把长剧本拆成多个 4–15 秒 H3 片段
- 需要设计 I2V 链式衔接、真实尾帧接力和发布前 QA

不应把本 Skill 当作：

- 精确排版、字幕制作或 Logo 设计工具
- 确定性的角色绑定系统
- 帧级视频编辑器
- 专业配音软件或声纹克隆工具
- 传统超分模型的替代品

H3 是生成模型。Prompt 能提高遵循率，但不能把概率生成变成绝对确定的渲染程序。

---

## 3. 官方能力边界速查

根据官方仓库当前说明：

| 项目 | 官方规格 |
|---|---|
| 单次输出时长 | 4–15 秒 |
| 帧率 | 24 FPS |
| 输出音频 | 32 kHz 立体声 |
| 常见画幅 | 21:9、16:9、4:3、1:1、3:4、9:16 等 |
| Base 输出 | 以 768p 为主要基准 |
| 2K | 官方完整系统通过 H3-Regenerate-2K 再生成，不等同于普通插值放大 |
| 稳定对白语言 | 中文、英语、日语、韩语、法语、德语、意大利语、西班牙语、葡萄牙语、俄语、阿拉伯语等 |
| FL2VA 条件 | 0、1 或 2 张图，分别对应 T2VA、I2VA/L2VA、FL2VA |
| Ref2VA 图片 | 最多 9 张 |
| Ref2VA 视频 | 最多 3 段，每段 2–15 秒，总时长不超过 15 秒 |
| Ref2VA 音频 | 最多 3 段，每段 2–15 秒，总时长不超过 15 秒 |
| Ref2VA 混合素材 | 所有输入文件合计最多 12 个 |

### 3.1 H3 三层系统

官方把完整系统描述为三部分：

1. **H3-Context-IR**：理解自由形式的文本、图片、视频和音频关系，把它们整理成 H3 更容易消费的上下文中间表示。
2. **H3-Base**：根据上下文联合生成视频 latent 与音频 latent，再分别解码为视频和立体声音频。
3. **H3-Regenerate-2K**：把 Base 视频与原始上下文再次交给 H3，以 in-context 方式重新生成高分辨率细节。

### 3.2 为什么 Prompt 要像“中间表示”

H3 不是只读取一串风格词。它需要同时理解时间、空间、角色、声音和参考素材之间的关系。官方 Prompt Guide 的结构化字段，本质上是在手工近似 H3-Context-IR：

- 标签解决“这是谁、来自哪个素材”；
- Shot 与时间点解决“何时发生”；
- 状态变化解决“前后如何连接”；
- 声音分层解决“哪个声音属于场景，哪个只给观众听”；
- retention 关系解决“参考素材究竟要复制什么”。

因此，Prompt 的核心不是词藻，而是**关系清晰、时间可执行、状态无矛盾**。

---

## 4. 总体工作流

### Step 1：识别输入模式

按以下决策树选择模式：

```text
没有图片、视频、音频参考？
└─ 是 → T2VA

只有一张图？
├─ 图是第 0 秒 → I2VA
└─ 图是视频结尾 → L2VA

两张图分别锁定开头和结尾？
└─ 是 → FL2VA

需要多图角色、参考视频、音色、动作、场景或编辑关系？
└─ 是 → Ref2VA
```

不要因为“有一张角色参考图”就机械地选择 I2VA。若图片只定义人物身份、并不是第 0 秒的具体画面，应使用 Ref2VA 的 `<Subject N>` 关系。

### Step 2：建立素材角色表

生成 Prompt 前，先在脑中或工作文件中建立素材台账：

| 素材 | 角色 | 允许继承 | 不应继承 |
|---|---|---|---|
| Picture 1 | 主角身份 | 脸、发型、服装、比例 | 背景文字、平台水印 |
| Picture 2 | 场景参考 | 建筑、布局、色彩 | 图片中的路人身份 |
| Video 1 | 运镜参考 | 镜头路径、剪辑节奏 | 原视频人物和品牌 |
| Audio 1 | 音色参考 | 音色、语速、情绪 | 原台词内容 |

如果一个素材同时承担多个职责，必须明确每个职责；如果职责冲突，应拆分或决定优先级。

### Step 3：先写时间轴，再写美术描述

推荐先形成最小时间轴：

```text
0.0–4.5 秒：建立人物和问题
4.5–10.0 秒：执行核心动作
10.0–15.0 秒：结果、反应和结尾锚点
```

再给每一段补充：

- 当前景别和构图
- 主体位置与朝向
- 动作起点和终点
- 摄影机运动
- 同步声音
- 台词和口型
- 需要保持的状态

### Step 4：编译为官方结构

Base 模式使用三段式；Ref2VA 使用六段式。字段名、字段顺序、标签和时间格式不要自行发明。

### Step 5：做静态检查

生成前检查：

- 所有时间点严格递增并落在总时长内；
- Shot 1 不写时间戳；
- 后续 Shot 使用 `[Shot N] At 00:SS.mmm, ...`；
- 所有说话人 ID 全程稳定；
- 台词只出现一次；
- 对白只放在 `<d>` 内；
- 环境声、动作声和配乐没有重复或冲突；
- 关键帧标签和素材数量一致；
- 动作数量符合 4–15 秒的物理承载能力。

### Step 6：生成后做视听 QA

Prompt 通过不代表结果通过。至少检查：

- 真实帧数、时长、帧率和音轨；
- 首帧/尾帧是否真正命中；
- 人脸、服装、道具数量是否漂移；
- 口型是否属于正确角色；
- 台词是否错读、重复、截断或串台；
- 是否意外生成字幕、Logo、乱码或多余人物；
- 是否有冻结帧、跳帧、黑帧、穿模或动作逆序；
- 剪辑点前后空间和声音是否连续。

---

## 5. Base 模式的官方三段式

T2VA、I2VA、FL2VA、L2VA 的正文固定由以下三部分构成：

```text
integrated_multimodal_description: [Shot 1] ...

overall_soundscape: ...

non_diegetic_music: ...
```

### 5.1 `integrated_multimodal_description`

这是主时间轴，包含：

- 视觉风格
- 初始构图
- 人物和物体
- 场景与灯光
- 动作和反应
- 镜头切换与运镜
- 说话人、对白、歌唱
- 与画面时间严格同步的画内声音

原则：这里的每个细节都应该能被观众**看见或听见**。不要把项目管理说明、模型参数、验收口号和抽象愿望混入正文。

### 5.2 `overall_soundscape`

用 1–4 句英文连续描述全片的：

- 环境底噪
- 风雨、交通、机器、室内混响
- 脚步、衣料、碰撞、开门、物体操作
- 呼吸、笑声、喘息等非语言人声

不要在这里重复完整对白、歌词或画内音乐。

### 5.3 `non_diegetic_music`

描述只给观众听、角色听不到的配乐。应具体写：

- 乐器
- 速度
- 节奏
- 强弱变化
- 进入和退出时机

不要只写 `epic`、`emotional`、`beautiful`。如果没有画外配乐，写：

```text
non_diegetic_music: N/A
```

---

## 6. 四种 Base 模式

## 6.1 T2VA：文本生成完整音视频

### 官方定义

没有关键帧输入，由文本建立完整视听时间轴。

### 推荐状态结构

```text
初始世界状态
→ 动作触发
→ 可见变化
→ 结果或反应
```

### 模板

```text
integrated_multimodal_description: [Shot 1] Live-action, cinematic, ...
[Shot 2] At 00:05.000, the camera cuts to ...

overall_soundscape: ...

non_diegetic_music: ...
```

### 适用技巧

- Shot 1 必须把人物、场景、光线和初始构图说清楚。
- 角色第一次出现时一次性建立稳定身份，后续用同一描述或固定称呼延续。
- 每个镜头应承担新信息；只有景别小变化时，优先运镜而不是切镜。
- 15 秒内不要同时要求多个地点、复杂打斗、长对白和连续变装。

## 6.2 I2VA：首帧向前发展

### 官方固定首行

```text
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.
```

这句话必须位于 Prompt 第一行，其后空一行，再写三段式正文。

### 推荐状态结构

```text
首帧锚点
→ 动作开始
→ 连续发展
→ 结果或反应
```

### Prompt 要点

1. 先承认 `<Picture 1>` 已经给出了人物、构图和场景。
2. 描述从图片之后发生的变化，而不是用新形容词重新设计图片。
3. 锁定人物身份、服装、颜色、关键道具和空间关系。
4. 首帧中不存在的内容，必须说明它如何进入画面。

### 工程建议：真实尾帧链式接力

长视频可把上一段真实最后一帧作为下一段 `<Picture 1>`：

```text
Clip N 的真实最后帧
→ Clip N+1 的 I2VA 首帧
```

优点：

- 构图和人物位置连续；
- 不需要额外重绘桥接图；
- 转场关系最直观。

风险：

- 尾帧中的模糊、字幕、闭眼、穿模也会被继承；
- 片尾动作若仍高速运动，下一段容易抖动或突变；
- 视频编码最后帧不一定是最适合作为叙事锚点的帧。

生产上可提供两种策略：

- **真实尾帧模式**：严格使用最后一帧，连续性强，但会继承瑕疵。
- **稳定尾帧模式**：在最后若干帧中选择清晰、无遮挡、动作趋稳的帧，质量更稳，但不再是绝对最后帧。

应由项目需求明确选择，不要在没有说明时混用。

## 6.3 FL2VA：首尾帧之间建立可见路径

### 官方固定首行

```text
How the reference pictures align with the target video — Picture 1 (from Shot 1) aligns with the 0.00-second mark of the target video; Picture 2 (from Shot N) aligns with the S.SS-second mark of the target video.
```

`N` 是实际最后一个镜头编号；`S.SS` 是精确到两位小数的有效时长。

### 推荐状态结构

```text
首帧状态
→ 可观察中间变化
→ 差异逐步缩小
→ 命中尾帧状态
```

### 核心原则

- 不要只把两张图分别描述一遍；重点是“中间如何发生”。
- 官方倾向单镜头插值；只有用户明确需要时才使用多镜头。
- 尾帧不是灵感参考，而是最终必须到达的状态。
- 动作路径必须物理可行，例如手从桌面移动到门把手，而不是瞬间出现在终点。

### 适合 FL2VA 的动作

- 开门、合伞、转身、坐下、递物
- 表情从平静变为惊讶
- 灯光从白天过渡到夜晚
- 产品从闭合状态变为展开状态

### 不适合一段 FL2VA 强行完成的任务

- 两张图是完全不同地点、不同人物、不同镜头轴线；
- 首尾物体拓扑差异过大；
- 中间需要多次硬切和复杂叙事；
- 需要精准文字逐字变化。

## 6.4 L2VA：从合理前态收敛到尾帧

### 官方固定首行

```text
How the reference pictures align with the target video — <Picture 1> (from [Shot N]) aligns with the S.SS-second mark of the target video.
```

### 推荐状态结构

```text
合理前态
→ 明确动作路径
→ 最后镜头逐步收敛
→ 命中尾帧
```

### 常见用途

- 片尾定格
- 产品最终展示姿态
- 角色最后站位
- 预设 Ending Card 之前的动作收束

### 关键点

- `<Picture 1>` 属于最后的 `[Shot N]`，不是天然属于 Shot 1。
- 前态必须与尾帧在物理和叙事上兼容。
- 最后几秒要减少新信息，让模型有足够时间收敛到目标画面。

---

## 7. Shot 与时间轴语法

## 7.1 Shot 1 不写时间戳

正确：

```text
[Shot 1] Live-action, cinematic, a medium shot frames ...
```

不推荐：

```text
[Shot 1] From 00:00.000 to 00:05.000 ...
```

## 7.2 后续 Shot 使用严格递增的切点

```text
[Shot 2] At 00:04.500, the camera cuts to ...
[Shot 3] At 00:10.000, the shot cuts to ...
```

时间点必须：

- 严格递增；
- 小于视频总时长；
- 与对白和动作所需时间匹配；
- 不在同一瞬间要求多个冲突事件。

## 7.3 什么情况值得切镜

切镜应带来至少一种新信息：

- 新主体
- 新空间
- 新状态
- 新视角
- 新时间阶段
- 关键反应

若只是从中景轻微变近，优先使用 `Push In` 或 `Zoom In`，不要浪费一个 Cut。

## 7.4 15 秒信息预算

以下是工程启发式，不是官方硬限制：

- 单镜头：适合产品动作、情绪表演、首尾帧过渡。
- 2 个镜头：通常最稳定，适合“建立—结果”。
- 3 个镜头：适合“建立—行动—反应”。
- 4 个以上镜头：容易出现身份漂移、空间断裂和声音拥挤。

每个镜头最好只有一个主要动作目标。多个次动作必须服务于同一目标。

---

## 8. 摄影机语言

官方把运镜拆成三个维度：

```text
运动类型 + 幅度 + 速度
```

### 8.1 官方常用运动类型

| 英文 | 中文含义 | 适用场景 |
|---|---|---|
| `Zoom In / Zoom Out` | 变焦推近/拉远，机位不动 | 强调细节、制造压缩感 |
| `Push In / Pull Out` | 摄影机物理前移/后移 | 情绪推进、揭示空间 |
| `Pan Left / Pan Right` | 固定机位水平摇镜 | 跟随横向信息 |
| `Truck Left / Truck Right` | 摄影机水平平移 | 保持距离的横向运动 |
| `Tilt Up / Tilt Down` | 固定机位垂直摇镜 | 从脚到脸、从地面到天空 |
| `Pedestal Up / Down` | 整体机位垂直移动 | 高度变化、空间揭示 |
| `Arc Shot` | 围绕主体弧线运动 | 英雄展示、关系变化 |
| `Tracking Shot` | 跟随移动主体 | 行走、奔跑、追逐 |
| `Static Shot` | 机位和镜头保持静止 | 数字人、产品、稳定对白 |
| `Shake Slightly / Strongly` | 轻微/强烈震动 | 冲击、灾难、主观紧张 |
| `POV` | 主观视角 | 代入、扫描、观察 |
| `Roll Clockwise / Counterclockwise` | 绕镜头轴旋转 | 失衡、梦境、转场 |

幅度：

```text
with small amplitude
with large amplitude
```

速度：

```text
at slow speed
at fast speed
```

### 8.2 写成自然动作句

推荐：

```text
The camera pushes in with small amplitude at slow speed toward the letter in her hands.
```

不推荐把多个标签堆在句尾：

```text
cinematic, push in, zoom, pan, orbit, handheld, fast, epic
```

### 8.3 运镜冲突

以下组合容易产生不可执行或随机结果：

- 同一时间既 `Static Shot` 又 `Tracking Shot`；
- 摄影机向左平移，同时要求主体始终固定在画面最左边，却没有补偿逻辑；
- 一秒内同时推、拉、摇、环绕和翻滚；
- 硬切后仍要求上一镜头连续的单一物理运镜。

工程原则：每个时间段只指定一个主运镜，次级手持感只作为微小风格。

---

## 9. 人物、物体和场景连续性

### 9.1 建立角色锁定卡

角色第一次出现时，优先写稳定且可观察的特征：

- 年龄段和性别表达
- 脸型、肤色、发型
- 身材比例
- 服装版型和颜色
- 固定配饰或标志
- 当前姿态和屏幕位置

示例：

```text
a 24-year-old East Asian man with fair natural skin, short carefully styled black hair, a lean build, and a dark navy open-collar shirt
```

不要频繁更换同一人物的形容词。同义词对人类相近，对模型可能意味着重新采样身份。

### 9.2 把连续性写成状态，而不是口号

弱：

```text
Keep everything consistent.
```

强：

```text
He remains on the right side of the desk, wearing the same navy shirt; the monitor stays on his left, and the warm window light continues from camera left.
```

### 9.3 对象状态机

复杂物理动作应拆成明确状态：

```text
门关闭
→ 手接近把手
→ 手掌握住把手
→ 铰链方向旋转
→ 门完全打开
→ 手松开
```

这样比“人物自然打开冰箱门”更容易避免穿模、反向开门和手穿过门板。

### 9.4 屏幕轴线

系列视频应记录：

- 人物在左还是右；
- 面朝哪个方向；
- 视线指向哪个对象；
- 主光来自哪侧；
- 门、窗、显示器和桌子的相对位置。

跨镜头若改变轴线，要写明切到反打或新视角，不要让模型猜。

---

## 10. 说话人、对白与口型

## 10.1 稳定说话人 ID

所有真实发声主体使用稳定 ID：

```text
(S1), (S2), (S3)
```

多人同时说话：

```text
(S1,S2)
```

说话人 ID 按目标视频中**第一次实际发声的顺序**分配，并在所有镜头复用。没有发声的角色不要分配 ID。

## 10.2 `<d>` 只放语言与台词

正确：

```text
The young woman with a quiet, breathy voice (S1) says: <d>[English] I get off at the next station.</d>
```

中文：

```text
The calm young man (S1) says: <d>[Chinese] 我们现在出发。</d>
```

`<d>` 外写：

- 谁说
- 音色
- 年龄感
- 语速
- 情绪
- 动作和表情

`<d>` 内只写：

- `[Language]`
- 用户要求的完整台词

不要把“轻声地、悲伤地、用低沉男声”等表演说明塞进 `<d>`。

## 10.3 旁白的官方写法

使用明确短语：

```text
says in an off-screen voiceover
```

紧接着说明画面中对应人物嘴唇保持闭合：

```text
The man (S1) says in an off-screen voiceover: <d>[Chinese] 我仍然记得那条路。</d> while his lips remain completely closed.
```

如果旁白不是画面角色，应定义为稳定的旁白声音来源，例如：

```text
A calm adult female narrator with a warm, measured Mandarin delivery (S1) says in an off-screen voiceover: ...
```

## 10.4 对白跨镜头

同一句话跨 Cut 时，使用 `<scenetrans>` 并明确声音无缝延续。不要在两个镜头各复制完整台词，否则可能读两遍。

## 10.5 结尾截断

台词被片尾故意截断时使用：

```text
<cutoff>
```

不要让长台词自然溢出视频时长，再期待模型自动处理。

## 10.6 口型稳定技巧

工程建议：

- 一段 15 秒视频中，尽量减少频繁切换说话人。
- 一个镜头内只让一个主体承担主要台词。
- 台词期间不要同时要求高速跑动、遮脸、转身和大幅运镜。
- 台词结束后明确 `closes his mouth naturally`，再写后续表情或动作。
- 旁白场景明确画面角色嘴唇闭合，防止旁白错误绑定到人物口型。
- 台词必须与可用时长匹配；宁可拆段，也不要强行加速。

---

## 11. 画面文字、字幕与 Logo

### 11.1 官方规则

真正需要出现在画面中的横幅、招牌、标签、字幕或霓虹文字，应放在英文双引号中，并保留原文和标点：

```text
A red neon sign reading "营业中" glows above the doorway.
```

### 11.2 生成文字的风险

视频生成模型对长文字、细小文字、动态文字和连续多帧一致拼写通常不如后期排版可靠。高要求文字建议：

1. 生成阶段预留干净区域；
2. 后期使用 ASS、AE、Premiere、FFmpeg 或前端图层制作；
3. 生成后逐帧 OCR 检查乱码和漂移。

### 11.3 不需要字幕时

官方 Base Guide 没有定义 `subtitle=false` 之类的硬开关。以下属于工程建议：

- 不要把台词再作为可见文字放入英文双引号；
- 不要在 `overall_soundscape` 或配乐段重复台词；
- 用官方 `<d>` 结构表达“说出来的内容”；
- 正向描述画面下方实际应该出现的视觉内容，例如桌面、地板或衣服；
- 生成后检查原始视频，因为字幕可能已经被生成进像素，不是可关闭的字幕轨；
- 若原始像素已有字幕，只能重新生成、局部修复、裁切或逐帧去字，不能通过删除字幕轨解决。

不要把 Prompt 负面句当成确定性屏蔽器。若部署工作流没有独立 negative conditioning，文字中的否定概念仍然只是普通文本条件，遵循率不受保证。

---

## 12. 声音分层

### 12.1 四类声音

| 声音 | 放置位置 | 示例 |
|---|---|---|
| 对白、歌唱 | 当前 Shot 的 `<d>` | 角色说话、旁白、歌词 |
| 同步画内声音 | 当前 Shot | 按钮点击、门铃、枪声、收音机 |
| 全片环境与物理声 | `overall_soundscape` | 雨声、风声、脚步、衣料 |
| 观众专属配乐 | `non_diegetic_music` | 钢琴、弦乐、鼓点 |

### 12.2 画内音乐与画外配乐

- 角色能听到的收音机、演奏、手机音乐，属于画内事件，写在 Shot 中。
- 只有观众听到的配乐，写在 `non_diegetic_music`。

### 12.3 避免重复

完整台词和歌词只写在 `<d>` 中一次。不要在：

- `overall_soundscape`
- `non_diegetic_music`
- 说明段
- 另一个 Shot

再次完整复制，否则容易出现重复朗读或多声音源。

### 12.4 原生音频连续性

工程建议：跨多个独立生成片段时，仅靠文本描述通常无法绝对锁定同一音色。提高一致性的优先级是：

1. Ref2VA 使用相同 `<Audio N>` 音色参考；
2. 固定说话人描述和 `(Sx)`；
3. 固定语言、性别、年龄感、音高、语速、口音和情绪基线；
4. 每段避免突然改变录音环境和混响；
5. 发布前做响度、底噪和声线一致性检查。

---

## 13. Ref2VA：全参考模式

Ref2VA 不使用 Base 三段式，而使用六段式：

```text
subject_definitions:
...

summary:
...

retention_analysis:
...

detailed_description:
...

overall_soundscape:
...

non_diegetic_music:
...
```

所有重写字段使用英文；仅对白、歌词和真正可见的文字保留原语言。

## 13.1 四类标签

### `<Subject N>`

代表可复用的可见内容：

- 人物、动物、物体
- 场景和环境
- 服装、道具、界面、特效
- 风格、动作、表情或姿势

它描述“要追踪的内容单元”，不等同于源文件。

```text
<Subject 1> is the young woman in <Picture 1>, with long dark hair, a blue cardigan, and a thin silver necklace.
```

### `<Picture N>`

只有当图片本身承担具体帧锚点、构图锚点或分镜参考时，才单独定义 `<Picture N>`。

若图片只提供人物身份，不要多建 Picture 条目；在对应 `<Subject N>` 中引用图片即可。

### `<Video N>`

用于整个视频级关系：

- 编辑原视频
- 从原视频结尾继续
- 参考运镜、切点、节奏或时间结构

视频中的人物、道具和场景仍然应抽象为 `<Subject N>`，不能让 `<Video N>` 代替主体标签。

### `<Audio N>`

用于独立音频或启用的参考视频音轨：

- 完整或部分复制音频
- 参考音乐风格
- 参考音色和演绎
- 参考台词、歌词、音效
- 参考节拍、韵律或音频连续性

图片、视频和音频的编号分别独立，不表示彼此天然配对。

## 13.2 `subject_definitions`

每个需要追踪的主体单独一行，说明：

- 它是什么；
- 来自哪个素材；
- 该素材承担什么角色；
- 哪些特征需要保留。

不要在这里写剧情时间轴。

## 13.3 `summary`

用一个短英文段落总结目标视频和参考关系，并以任务类型开头：

```text
[reference generation] ...
[video continuation + keyframe completion] ...
[video editing + audio reuse] ...
```

官方任务关系包括：

| 类型 | 含义 |
|---|---|
| `keyframe completion` | 图片是首帧、关键帧、尾帧或编辑帧锚点 |
| `reference generation` | 素材只提供角色、场景、风格、动作、镜头等指导 |
| `video editing` | 直接编辑现有视频 |
| `video continuation` | 从现有视频继续、延长或衔接 |
| `audio reuse` | 直接复用全部或部分音频信号 |
| `audio reference` | 只参考音色、节奏、风格、内容或质感，不复制原信号 |

素材存在不等于自动产生任务类型。参考视频只提供运镜时，通常属于 `reference generation`，不是 `video editing`。

## 13.4 `retention_analysis`

### 视觉关系标记

| 标记 | 含义 |
|---|---|
| `fully_preserved` | 定义的参考角色完全保留 |
| `partially_preserved` | 仍使用参考，但部分特征改变或仅部分保留 |
| `attribute_transfer` | 把参考属性转移给另一个可识别主体 |
| `weak_reference` | 只保留宽泛风格、类别、构图或气氛 |

### 音频关系标记

| 标记 | 含义 |
|---|---|
| `fully_copy` | 源音频完整成为目标最终音轨 |
| `partially_copy` | 只复制部分时间或部分声音层，或复制后发生增删改 |
| `reference` | 只参考音色、节奏、音乐风格、台词内容或声音质感 |
| `weak_reference` | 只保留宽泛类别或气氛 |

每个标签一行，不要改变其在 `subject_definitions` 中已经定义的含义。

## 13.5 `detailed_description`

这是 Ref2VA 的主时间轴。与 Base 的差异：

- Base 主字段是 `integrated_multimodal_description`；Ref2VA 是 `detailed_description`。
- Ref2VA 先用 1–2 句英文定义总体风格，再进入 `[Shot 1]`。
- 每个参考主体首次清晰出现时，说明其位置、外观和当前动作。
- 在参考关系实际生效的时间段自然引用 `<Picture N>`、`<Video N>`、`<Audio N>`。

生成类任务通常可写约 350–500 个英文单词；对白密集任务优先满足完整时间轴，不必机械凑字数。这个范围来自官方 Ref Guide，不是所有简单编辑任务的硬要求。

## 13.6 参考关系冲突处理

当多张图或视频相互冲突时，先指定职责：

```text
<Picture 1> defines face and hairstyle.
<Picture 2> defines wardrobe and body proportions.
<Video 1> provides walking motion and camera rhythm only.
```

不要写“综合所有参考”后让模型自行决定，因为模型可能平均化脸型、混合服装或复制错误背景。

---

## 14. Prompt 的底层原理

## 14.1 Prompt 是条件图，不是关键词袋

可以把 H3 Prompt 抽象为一个有向图：

```text
节点：人物、物体、场景、镜头、声音、关键帧
边：出现于、来自、保持、移动到、说出、复制、参考、结束于
时间：每条边在何时生效
```

高质量 Prompt 的关键不是节点多，而是边清晰。

例如：

```text
“参考图中的女孩在咖啡馆说话”
```

关系不清晰：参考图提供脸还是构图？咖啡馆来自哪里？谁说话？音色是否参考？

结构化后：

```text
<Subject 1>：女孩身份来自 Picture 1
<Subject 2>：咖啡馆场景来自 Picture 2
<Audio 1>：只参考女孩音色
Shot 1：Subject 1 位于 Subject 2 中并发声
```

## 14.2 时间约束比形容词更重要

视频模型必须预测连续 latent。若 Prompt 只写“史诗、震撼、电影感”，模型知道风格，却不知道变化路径。

可执行描述应包含：

```text
谁
在何处
从什么状态
通过什么动作
变成什么状态
摄影机如何观察
声音何时发生
```

## 14.3 状态守恒

每个镜头结束时都形成下一镜头的初始状态：

```text
State(N, end) ≈ State(N+1, start)
```

需要连续的项目应显式守恒：

- 人物身份
- 衣着和发型
- 道具数量
- 左右位置
- 光线方向
- 情绪发展
- 音频环境

若某项要改变，应写出触发动作，而不是让它凭空变化。

## 14.4 约束竞争

模型容量和时间有限。以下要求会竞争：

- 多角色身份
- 多地点
- 高速动作
- 长对白
- 复杂运镜
- 精准文字
- 多参考素材
- 首尾帧强约束

当结果不稳定时，优先减少同时竞争的目标，而不是继续堆更多形容词。

## 14.5 参考素材的信息污染

参考素材不仅携带你想要的内容，也携带背景、姿势、文字、光线、压缩噪声和平台水印。

Ref2VA 的职责分配就是在回答：

```text
这个素材的哪些信息应该进入目标？
哪些只属于来源，不应扩散？
```

职责越窄，控制越强；职责越模糊，素材混合越随机。

## 14.6 为什么 2K 再生成不同于普通超分

普通超分主要从现有像素推测高频细节；官方 H3-Regenerate-2K 会再次使用原始上下文，因此理论上能结合人物、文字、场景和多模态条件恢复细节。

但开源 Base 与官方完整 2K 系统并不等价。使用 FlashVSR、SeedVR2、Real-ESRGAN 等外部工具时，应称为后处理超分，不应混称为官方 H3-Regenerate-2K。

---

## 15. 生产模板

## 15.1 T2VA 模板

```text
integrated_multimodal_description: [Shot 1] [Style], [initial composition]. [Subject identity, position, environment, lighting]. [Primary action]. [Speaker description] (S1) says: <d>[Language] Exact dialogue.</d> [Reaction and state change].
[Shot 2] At 00:SS.mmm, the camera cuts to [new information]. [Action, camera, synchronized sound, result].

overall_soundscape: [Ambient baseline]. [Physical and non-verbal sounds across the video].

non_diegetic_music: [Instrumentation, tempo, rhythm, dynamic development] / N/A
```

## 15.2 I2VA 模板

```text
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] [Style], the subject shown in <Picture 1> remains in the same opening composition, preserving [identity, clothing, pose, objects, spatial layout]. [Observable motion begins]. [Continuous development]. [Result or reaction].

overall_soundscape: ...

non_diegetic_music: ...
```

## 15.3 FL2VA 模板

```text
How the reference pictures align with the target video — Picture 1 (from Shot 1) aligns with the 0.00-second mark of the target video; Picture 2 (from Shot N) aligns with the SS.SS-second mark of the target video.

integrated_multimodal_description: [Shot 1] [Style], the shot begins in the exact state and composition established by Picture 1. [Step-by-step physical path]. [Intermediate visible changes]. The motion gradually settles into the pose, object state, lighting, spacing, and final composition established by Picture 2.

overall_soundscape: ...

non_diegetic_music: ...
```

## 15.4 L2VA 模板

```text
How the reference pictures align with the target video — <Picture 1> (from [Shot N]) aligns with the SS.SS-second mark of the target video.

integrated_multimodal_description: [Shot 1] [Style], [plausible earlier state compatible with Picture 1]. [Action path]. [Shot N] At 00:SS.mmm, [final convergence]. The subject and scene settle into the exact final pose, geometry, lighting, and composition established by <Picture 1>.

overall_soundscape: ...

non_diegetic_music: ...
```

## 15.5 Ref2VA 骨架

```text
subject_definitions:
<Subject 1> is ... from <Picture 1>, providing ...
<Subject 2> is ... from <Video 1>, providing ...
<Audio 1> is the voice-timbre reference for <Subject 1> (S1).

summary:
[reference generation + audio reference] The target video ...

retention_analysis:
<Subject 1> (appears in [Shot 1], [Shot 2]): fully_preserved - ...
<Subject 2> (appears in [Shot 1]): weak_reference - ...
<Audio 1>: reference - ...

detailed_description:
The target video uses ...
[Shot 1] ...
[Shot 2] At 00:SS.mmm, ...

overall_soundscape:
...

non_diegetic_music:
...
```

## 15.6 中文对白示例

```text
A calm adult Mandarin narrator with a warm, measured delivery (S1) says in an off-screen voiceover: <d>[Chinese] 今天，我们从这里出发。</d> while the on-screen character's lips remain completely closed.
```

---

## 16. 常见失败与修正

| 问题 | 常见原因 | 修正方向 |
|---|---|---|
| 人脸漂移 | 多个参考职责重叠；角色描述变化；镜头过多 | 缩窄参考职责；固定角色卡；减少切镜 |
| 服装变化 | 同一角色使用不同颜色或同义描述 | 保留同一服装短语；写清状态变化触发 |
| 首帧不像输入 | 未使用官方 I2VA 首行；重新设计了参考图 | 使用 `<Picture 1>` 固定首行；从图后动作写起 |
| 尾帧未命中 | 中间动作过多；最后才突然要求收敛 | 提前进入收敛阶段；减少末尾新动作 |
| 视频之间卡顿 | 片尾仍高速运动；编码拼接参数不一致；音频相位突变 | 片尾动作收束；统一 fps/编码；做音频淡化或连续参考 |
| 一帧一帧跳 | 镜头约束冲突；运镜过多；参考帧差异过大 | 每段一个主运镜；减少相互矛盾的构图要求 |
| 台词重复 | 同一句在多个区块或镜头重复 | 台词只在一个 `<d>` 中出现；跨切使用 `<scenetrans>` |
| 台词错语言 | 缺少 `[Language]`；文字在 `<d>` 外 | 使用标准 `<d>[Chinese] ...</d>` |
| 旁白绑定口型 | 没有使用官方 voiceover 句式 | 使用 `says in an off-screen voiceover` 并写嘴唇闭合 |
| 对白过快 | 台词量超过时长；同时动作过多 | 拆成多个片段；减少词数；给停顿时间 |
| 自动字幕 | 台词被当成可见文字；模型随机生成 | 不把台词写成可见文字；按官方结构重写；生成后 QA |
| 乱码招牌 | 让模型生成长而小的文字 | 文字后期完成；生成阶段预留安全区 |
| 手穿过物体 | 动作缺少接触与铰链路径 | 把动作拆为接近、接触、施力、运动、停止 |
| 多出人物/动物 | 群体描述模糊；参考图背景有额外主体 | 明确可见主体数量和进入路径；裁净参考素材 |
| 环境声混乱 | 声音在多个层重复；画内外音乐未区分 | 按 Shot、soundscape、music 三层重新分配 |
| 多图效果变差 | 每张图职责不清；身份、场景、动作互相竞争 | 建立素材角色表；一图一主职责；移除低价值参考 |

---

## 17. 生成前审计清单

### 模式

- [ ] 已明确 T2VA / I2VA / FL2VA / L2VA / Ref2VA
- [ ] 关键帧与普通身份参考没有混淆
- [ ] 没有把 Ref2VA 的六段式与 Base 三段式混用

### 结构

- [ ] 字段名和顺序符合官方格式
- [ ] I2VA/FL2VA/L2VA 固定首行正确
- [ ] 固定首行后有一个空行
- [ ] Shot 1 没有时间戳
- [ ] 后续 Shot 时间严格递增

### 时间

- [ ] 所有动作可在 4–15 秒完成
- [ ] 台词长度符合可用时间
- [ ] 末尾留有动作或情绪收束时间
- [ ] 尾帧任务给了足够的收敛时间

### 主体

- [ ] 角色身份、服装、发型和体型固定
- [ ] 主体数量明确
- [ ] 道具数量与状态明确
- [ ] 左右位置、视线和光线方向没有冲突

### 对白

- [ ] 每个真实发声源都有稳定 `(Sx)`
- [ ] ID 按首次实际发声顺序分配
- [ ] `<d>` 内只有语言标签和原台词
- [ ] 旁白使用官方句式
- [ ] 跨镜头台词使用 `<scenetrans>` 或明确连续关系
- [ ] 台词没有在 soundscape/music 中重复

### 音频

- [ ] 同步动作声写在对应 Shot
- [ ] 全局环境声写在 `overall_soundscape`
- [ ] 画外配乐写在 `non_diegetic_music`
- [ ] 没有配乐时使用 `N/A`

### 参考素材

- [ ] 每个参考素材职责明确且狭窄
- [ ] `<Subject N>` / `<Picture N>` / `<Video N>` / `<Audio N>` 含义稳定
- [ ] Ref2VA 每个标签都有 retention 关系
- [ ] 没有意外继承水印、字幕、背景人或错误文字

---

## 18. 生成后验收清单

### 文件层

- [ ] 文件可正常解码
- [ ] 时长符合请求
- [ ] 24 FPS 或项目指定帧率一致
- [ ] 分辨率和画幅正确
- [ ] 音轨存在且无明显爆音、静音或截断

### 画面层

- [ ] 首帧和尾帧锚点正确
- [ ] 角色脸、服装和身材未漂移
- [ ] 道具数量未变化
- [ ] 动作没有穿模、逆序或瞬移
- [ ] 没有冻结、黑帧和异常闪烁
- [ ] 没有多余字幕、乱码、Logo 或水印

### 音频层

- [ ] 说话人正确
- [ ] 台词完整且只读一次
- [ ] 语言、语速和情绪正确
- [ ] 口型与声音大致同步
- [ ] 环境声和配乐没有盖住对白
- [ ] 跨片段响度和底噪接近

### 连续性层

- [ ] 上一段结尾与下一段开头构图相容
- [ ] 镜头轴线没有无缘无故反转
- [ ] 动作状态能自然接续
- [ ] 情绪曲线连续
- [ ] 声音没有硬断或重复起句

---

## 19. Agent 执行规范

当本 Skill 被调用时，Agent 应按以下顺序工作：

1. 读取用户脚本和所有参考素材说明。
2. 判断生成模式；只有关键事实缺失且无法安全推断时才提问。
3. 建立素材角色表和说话人表。
4. 检查内容是否能放入 4–15 秒；必要时主动拆段。
5. 先写镜头时间轴，再编译成官方格式。
6. 保留用户对白原文，不擅自翻译、润色或补台词。
7. 输出字段正文使用英文；对白、歌词和可见文字保留原语言。
8. 不发明不存在的参考标签。
9. 不把环境声、对白和画外配乐混在同一区块。
10. 输出前执行审计清单。

### 默认输出格式

除非用户只要求 Prompt，否则按以下结构输出：

````text
推荐模式：I2VA
时长：15 秒
画幅：16:9
参考关系：Picture 1 = 首帧与人物/场景锚点

最终 H3 Prompt：
```text
...
```

检查结果：
- 时间轴通过
- 说话人 ID 通过
- 音频分层通过
- 关键帧标签通过
````

---

## 20. 最重要的十条原则

1. **先选模式，再写 Prompt。**
2. **先写时间轴，再写风格词。**
3. **Base 模式只用官方三段式。**
4. **Ref2VA 使用官方六段式和稳定标签。**
5. **Shot 1 无时间戳，后续 Cut 严格递增。**
6. **对白只在 `<d>[Language] ...</d>` 中出现一次。**
7. **旁白使用官方 off-screen voiceover 句式并锁住嘴唇。**
8. **关键帧要描述变化路径，而不是重复描述两张图片。**
9. **一个参考素材最好只有一个主要职责。**
10. **Prompt 是生成规格，最终质量必须靠生成后 QA 验证。**

## 21. 官方文档完整覆盖说明

本章到第 25 章用于保证本手册不只提炼“常用规则”，而是覆盖下列四份官方文档在 **2026-08-31** 版本中的全部有效信息：

| 官方文件 | 本文对应位置 | 覆盖内容 |
|---|---|---|
| `README.zh-CN.md` | 第 22 章 | 安装、在线入口、系统规格、模型架构、部署、768p 验证、2K 工作流、许可证与联系方式 |
| `skills/h3-prompt-writing/SKILL.md` | 第 23 章 | 官方 Skill 的工作流、模式路由、输出规则和效果建议 |
| `references/base-en.txt` / Hugging Face Base Guide | 第 24 章 | T2VA、I2VA、FL2VA、L2VA 的完整结构、规则、相机、对白、音频和四个案例 |
| `references/ref-en.txt` | 第 25 章 | Ref2VA 六段式、四类标签、任务类型、保留关系、说话人与音频规则和完整案例 |

### 21.1 “完整覆盖”的含义

- 所有官方章节、规则、限制、固定字符串、参数规格、部署命令和示例所表达的信息均写入本文。
- 固定字段、标签、时间格式、特殊 token、命令行参数和关键句式保留英文原形，避免中文翻译破坏可执行性。
- 官方长案例既给出可直接使用的英文结构，也给出中文解释。
- README 中纯装饰性的页眉 GIF、徽章和结果视频缩略图不复制进正文，但其指向的产品、仓库、脚本与结果资源均以链接或表格记录。
- 第 1–20 章包含生产经验；第 21–25 章是官方资料的中文化完整覆盖。两者冲突时，以第 21–25 章记录的官方固定格式为准。

### 21.2 官方内容索引

```text
官方 README
├── 提示词编写技能
├── 在线 API / 在线应用
├── 系统概览与输入输出规格
├── H3-Context-IR
├── H3-Base
│   ├── H3-Encoder
│   ├── H3-VisualVAE / H3-AudioVAE
│   └── H3-Omni-Transformer
├── H3-Regenerate-2K
├── H3-Base 本地部署
├── SGLang 部署
├── 可复现 768p 示例
├── 完整 2K 工作流
└── 许可证 / 联系方式

官方 Prompt Skill
├── 模式识别
├── Base Guide 路由
├── Ref Guide 路由
├── 输出规则
└── 效果建议

官方 Base Guide
├── 四种任务
├── 固定首行与三段式
├── 关键帧路径
├── 镜头、运镜、对白、文字与声音
└── 四个完整案例

官方 Ref Guide
├── 六段式
├── Subject / Picture / Video / Audio
├── summary 任务类型
├── retention_analysis
├── detailed_description
├── 音频与说话人
└── 完整案例
```

---

## 22. 官方仓库 README 完整中文覆盖

## 22.1 官方提示词 Skill 的安装与兼容性

官方仓库一共内置九个 Skill。通用的 H3 提示词 Skill 安装命令为：

```bash
npx skills add https://github.com/MiniMax-AI/MiniMax-H3 --skill h3-prompt-writing
```

该 Skill 在 `skills/h3-prompt-writing/references/` 中提供：

- `base-en.txt`：文本与关键帧模式，即 T2VA、I2VA、FL2VA、L2VA。
- `ref-en.txt`：全参考 Ref2VA 模式。

`h3-prompt-writing` 是纯 Markdown 与本地参考文件，不调用外部 API，因而可移植到 Claude Code、Claude Agent SDK、Cursor、Windsurf、OpenAI/Codex 类 Agent、LangChain，以及任何能读取 `SKILL.md` 和本地文件的环境。`agents/openai.yaml` 只提供可选的 ChatGPT/Codex UI 元数据，不会把 Skill 限定在 OpenAI 环境。

其余八个 Skill 面向 MiniMax Hub 画布中的 `hub_generate_video`、`hub_generate_image`、画布节点和选择卡片等专有工作流，官方明确说明它们不能直接移植到通用 Agent：

1. `minimalist-product-ad-generator`
2. `3d-animation-short-generator`
3. `papercraft-stop-motion-explainer`
4. `brand-promo-video-generator`
5. `music-video-subtitle-generator`
6. `co-op-game-intro-generator`
7. `paper-collage-explainer-generator`
8. `handdrawn-live-video-generator`

## 22.2 官方在线入口

### API

- Global：[MiniMax Global Video Generation V2 API](https://platform.minimax.io/docs/api-reference/video-generation-v2-create)
- 中国区：[MiniMax CN Video Generation V2 API](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create)

### 应用

- Web Global：[hailuoai.video](https://hailuoai.video/tools/minimax-h3)
- Web 中国区：[hailuoai.com](https://hailuoai.com/)
- Desktop / Hub Global：[hub.minimax.io](https://hub.minimax.io/)
- Desktop / Hub 中国区：[hub.minimaxi.com](https://hub.minimaxi.com/)

### 官方站点与社区

- MiniMax 官网：<https://www.minimax.io>
- GitHub：<https://github.com/MiniMax-AI/MiniMax-H3>
- Hugging Face：<https://huggingface.co/MiniMaxAI/MiniMax-H3>
- ModelScope：<https://modelscope.cn/organization/minimax>
- 中国区联系入口：<https://platform.minimaxi.com/docs/faq/contact-us>
- Discord：<https://discord.com/invite/dbMxutw7tP>

官方 README 同时提供英文、简体中文、韩文、日文版本；本文以官方简体中文 README 与两份英文 Prompt Guide 为覆盖基准。

## 22.3 系统概览与官方规格

MiniMax H3 是通用全模态生成系统：统一理解由文本、图像、视频和音频组成的上下文，并生成带原生立体声音频的视频。官方系统最高可到 2K、最长 15 秒，重点是复杂多模态指令遵循与任务泛化。

| 类别 | 官方规格 |
|---|---|
| 输出时长 | 4–15 秒 |
| 宽高比 | 支持多种比例，包括但不限于 21:9、16:9、4:3、1:1、3:4、9:16 |
| 分辨率 | 多种尺寸；默认短边 768 像素；经 H3-Regenerate-2K 可生成 2K |
| 帧率 | 24 FPS |
| 音频 | 32 kHz 立体声 |
| 稳定对白语言 | 阿拉伯语、中文、英语、法语、德语、意大利语、日语、韩语、葡萄牙语、俄语、西班牙语，共 11 种；其他语言也有不同程度支持 |

### 两个模型变体

| 变体 | 输入模式 | 官方输入限制 |
|---|---|---|
| `H3-Base-FL2VA` | T2VA / I2VA / FL2VA / L2VA | 0 张图=T2VA；1 张图=首帧或尾帧；2 张图=首尾帧 |
| `H3-Base-Ref2VA` | 全参考 Ref2VA | 图片 ≤9；视频 ≤3，每段 2–15 秒且总时长 ≤15 秒；音频 ≤3，每段 2–15 秒且总时长 ≤15 秒；音频不能作为唯一输入，必须和图片或视频一起使用；混合输入总文件数 ≤12 |

### 完整 H3 系统的三层结构

1. **H3-Context-IR**：理解、关联和细化自由形式的多模态输入，转换为 H3-Base 容易执行的上下文中间表示。
2. **H3-Base**：根据 Context-IR 输出联合生成 768p 视频与音频。
3. **H3-Regenerate-2K**：把 768p 结果连同原始上下文再次送入 H3，以 in-context 方式重新生成 2K。

官方特别强调：H3-Context-IR 对最终质量非常重要。生产流水线应接入该模块，或依据官方提示词指南自行构建具有相同职责的上下文处理系统。

## 22.4 H3-Context-IR

H3-Context-IR 是托管式预处理与编排系统，面向自由形式的多模态输入。它负责：

- 解析文本、图像、音频、参考视频之间的关系。
- 解析这些素材与目标结果之间的关系。
- 执行指令解析、跨模态关联、时间理解和复杂逻辑推理。
- 把理解结果序列化为 H3-Base 可接受的结构化表示。
- 在不偏离用户原意的前提下，适度补全缺失或描述不足的语义细节。

因为 Context-IR 依赖多阶段工作流与多个托管模型/服务，初始开源版本不包含它。MiniMax 提供 API 复现官方工作流，并提供 Prompt Guide 供开发者自行实现上下文处理。

### 官方安全防护说明

用户提交的文本、图像、视频以及增强后的 Prompt 会经过自动审核；涉嫌违法、色情或侵犯第三方权利的内容可能被拦截。官方说明过滤无法完全消除误判与漏判，且不会替代被许可方在 MiniMax H3 Community License 下承担的合法使用义务。

## 22.5 H3-Base 架构

### 22.5.1 总体数据流

```text
文本 ───────────────→ H3-Encoder ──────────────┐
图像/视频 ─→ H3-Encoder + H3-VisualVAE ───────┤
音频 ───────────────→ H3-AudioVAE ─────────────┤
                                                ↓
                                  统一打包多模态序列 + RoPE
                                                ↓
                                    H3-Omni-Transformer
                                                ↓
                              联合预测视频 latent + 音频 latent
                                                ↓
                                  视频解码 + 32kHz 立体声音频
```

- 文本由 H3-Encoder 编码。
- 视觉输入同时由 H3-Encoder 和 H3-VisualVAE 编码。
- 音频只由 H3-AudioVAE 编码。
- 编码后的不同模态被打包成统一序列，并用 RoPE 表示必要的时空关系。
- H3-Omni-Transformer 联合预测视频和音频 latent，随后分别解码。
- H3 原生支持稀疏注意力训练与推理；初始开源版本只提供全注意力推理，官方计划后续发布稀疏注意力实现。

### 22.5.2 H3-Encoder

- 使用 **Qwen3-VL-32B 的完整预训练权重**。
- 将第 **50 层 hidden states** 提供给 H3-Omni-Transformer。
- tokenizer 中加入了包括 `<d>` 在内的特殊 token。
- 推理时必须使用 H3 仓库提供的 tokenizer 与相关配置，不能随意换成同源模型的普通 tokenizer。

### 22.5.3 H3-VisualVAE

- 时间因果视频自编码器。
- 空间压缩因子 16×。
- 时间压缩因子 4×。
- latent 通道数 24。
- 官方记法：`f16t4d24`。
- Transformer 前，visual latent 在 `(time, height, width)` 上按 `1 × 2 × 2` 继续 patchify。
- 因此进入 Transformer 的视觉 token 有效空间下采样为 32×，时间下采样仍为 4×。
- latent 空间同时为重建质量与生成学习便利性优化。
- 编码器训练后，官方额外训练了 ViT-based decoder，用于降低解码成本并提高重建质量。

### 22.5.4 H3-AudioVAE

- 左右声道使用相同编码器和解码器，但两个声道独立处理。
- 解码后再重新合并为立体声。
- 每个声道把 32 kHz 音频压缩为时间率 40 Hz 的 latent token 序列。
- latent 空间参考 VA-VAE 的思想，在音频重建质量与生成学习便利性之间优化。

### 22.5.5 H3-Omni-Transformer

- 33B 参数、稠密、单流 Transformer。
- 约 13B 参数位于 AdaLN 相关分支。
- AdaLN 调制输出可以预计算并缓存，因此纯推理部署无需加载这部分参数；官方仍发布完整权重以支持微调等二次开发。
- Attention 和 FFN 都没有模态特定结构。
- 模态特定参数仅位于输入/输出层与 AdaLN 分支。
- 模态特定 AdaLN 以较低训练与推理开销提升生成质量。
- 使用三维多模态旋转位置编码 `MM-RoPE`，表达 `(t, h, w)` 三个维度。
- 训练末期引入原生稀疏注意力；初始开源版本暂不包含实现。

## 22.6 H3-Regenerate-2K 的官方定义

H3 的 2K 不是传统“单独训练一个超分模型，对 768p 像素做放大”。官方做法是：让 H3 Base 在原始多模态上下文和低分辨率结果的共同条件下，进行 **in-context 重新生成**。

官方列出的优势：

1. 最大限度复用 H3 Base 自身的生成能力。
2. 重新利用原始上下文，恢复传统超分只能猜测的信息，例如小文字和精细细节。
3. 这是 H3 任务泛化能力的一种体现。

该模块因系统复杂度尚未开源；官方提供 API 验证完整结果，并表示准备就绪后再发布。

## 22.7 推荐工作流

官方给出两种验证路径：

### 路径 A：本地 768p

```text
符合 Guide 的 Prompt
→ 本地 H3-Base
→ 768p 原生音视频
```

### 路径 B：完整 2K

```text
原始多模态输入
→ 官方 H3-Context-IR API
→ 本地 H3-Base
→ 官方 H3-Regenerate-2K API
→ 2K 原生音视频
```

第二条路径把托管 API 和本地 Base 结合起来，用于复现官方直接 API 的 2K 质量。

## 22.8 本地 checkpoint 与目录结构

官方发布两个任务专用 BF16 checkpoint。每个 checkpoint 都包含专用 Omni Transformer，以及 processor、tokenizer、text encoder、Visual VAE、Audio VAE。

| Checkpoint | 支持任务 | 条件 | 输出 | 精度 |
|---|---|---|---|---|
| MiniMax-H3 Base FL2VA | `t2va`、`fl2va`，包含首帧/尾帧/首尾帧 | 文本；可选首帧、尾帧或两者 | 视频+音频 | BF16 |
| MiniMax-H3 Base Ref2VA | `ref2va` | 文本和参考图像/视频/音频 | 视频+音频 | BF16 |

官方发布的是经过 **CFG distillation** 的 Omni Transformer 权重。

每个任务仓库是自包含 Hugging Face 风格目录：

```text
<TASK>/
├── model_index.json
├── processor/
├── tokenizer/
├── text_encoder/
├── transformer/
├── visual_vae/
└── audio_vae/
```

仓库同时托管原始 checkpoint 与 diffusers 格式。仓库级公开入口为根目录 `model_index.json`；任务族索引仍在 `FL2VA/model_index.json` 与 `Ref2VA/model_index.json`。

```bash
# 原始 checkpoint：下载两个任务族，供 SGLang / vLLM 等使用
hf download MiniMaxAI/MiniMax-H3 \
  --include "model_index.json" "FL2VA/*" "Ref2VA/*" \
  --local-dir MiniMax-H3

# 只下载 FL2VA 任务族
hf download MiniMaxAI/MiniMax-H3 \
  --include "model_index.json" "FL2VA/*" \
  --local-dir MiniMax-H3
```

Diffusers 用户不必手工下载全部文件：

```python
ModularPipeline.from_pretrained("MiniMaxAI/MiniMax-H3")
```

它会按需拉取组件。

官方推荐推理框架：

- [SGLang Cookbook](https://docs.sglang.io/cookbook/diffusion/MiniMax/MiniMax-H3)
- [vLLM Recipes](https://recipes.vllm.ai/MiniMaxAI/MiniMax-H3)
- [Diffusers MiniMax H3 文档](https://github.com/huggingface/diffusers/blob/minimax-h3/docs/source/en/api/pipelines/minimax_h3.md)
- [ComfyUI 教程](https://docs.comfy.org/tutorials/video/minimax/minimax-h3)
- [ComfyUI R2V 模板](https://github.com/Comfy-Org/workflow_templates/blob/main/templates/video_minimax_h3_r2v.json)
- [ComfyUI T2V 模板](https://github.com/Comfy-Org/workflow_templates/blob/main/templates/video_minimax_h3_t2v.json)

## 22.9 官方 SGLang 启动命令

### FL2VA

```bash
sglang serve \
  --model-path MiniMaxAI/MiniMax-H3 \
  --num-gpus 4 \
  --ulysses-degree 4 \
  --performance-mode speed \
  --host 0.0.0.0 \
  --port 30010 \
  --model-variant fl2va
```

### Ref2VA

```bash
sglang serve \
  --model-path MiniMaxAI/MiniMax-H3 \
  --num-gpus 4 \
  --ulysses-degree 4 \
  --performance-mode speed \
  --host 0.0.0.0 \
  --port 30011 \
  --model-variant ref2va
```

## 22.10 可复现的 768p 官方案例

官方仓库提供三个请求脚本与结果：

| 用例 | 请求脚本 | 官方结果 |
|---|---|---|
| T2VA | [`reproducible-768p-t2va-request.sh`](https://github.com/MiniMax-AI/MiniMax-H3/blob/main/scripts/readme/reproducible-768p-t2va-request.sh) | [`t2va.mp4`](https://github.com/MiniMax-AI/MiniMax-H3/blob/main/assets/t2va.mp4) |
| FL2VA | [`reproducible-768p-fl2va-request.sh`](https://github.com/MiniMax-AI/MiniMax-H3/blob/main/scripts/readme/reproducible-768p-fl2va-request.sh) | [`fl2va.mp4`](https://github.com/MiniMax-AI/MiniMax-H3/blob/main/assets/fl2va.mp4) |
| Ref2VA | [`reproducible-768p-ref2va-request.sh`](https://github.com/MiniMax-AI/MiniMax-H3/blob/main/scripts/readme/reproducible-768p-ref2va-request.sh) | [`ref2va.mp4`](https://github.com/MiniMax-AI/MiniMax-H3/blob/main/assets/ref2va.mp4) |

## 22.11 完整 2K 工作流

先设置本地 SGLang 服务地址、API 区域和 Token：

```bash
SGLANG_DEPLOYMENT_URL="<sglang-deployment-url>"

# 中国区
MINIMAX_API_BASE="https://api.minimaxi.com"

# Global（二选一）
# MINIMAX_API_BASE="https://api.minimax.io"

TOKEN="<token>"
```

涉及三个官方 API：

1. 创建 H3-2K：`/video-generation-v2-create`
2. Context-IR：`/video-generation-v2-h3-context-ir`
3. Regenerate-2K：`/video-generation-v2-regeneration`

README 示例为了演示，会把本地 H3-Base 输出编码成 Base64 Data URL；官方建议生产环境将 base video 上传到可公开访问的 URL，再把 URL 作为 `base_video` 传入，避免巨大 Base64 请求。

### 官方 2K 请求脚本与结果文件

#### T2VA

| 阶段 | 请求脚本 | 结果 |
|---|---|---|
| H3-Context-IR | [`full-2k-t2va-h3-context-ir.sh`](https://github.com/MiniMax-AI/MiniMax-H3/blob/main/scripts/readme/full-2k-t2va-h3-context-ir.sh) | 返回结构化 Prompt JSON |
| H3-Base | [`full-2k-t2va-h3-base.sh`](https://github.com/MiniMax-AI/MiniMax-H3/blob/main/scripts/readme/full-2k-t2va-h3-base.sh) | [`t2va.mp4`](https://github.com/MiniMax-AI/MiniMax-H3/blob/main/assets/t2va.mp4) |
| H3-Regenerate-2K | [`full-2k-t2va-h3-regenerate-2k.sh`](https://github.com/MiniMax-AI/MiniMax-H3/blob/main/scripts/readme/full-2k-t2va-h3-regenerate-2k.sh) | [`t2va_2k.mp4`](https://github.com/MiniMax-AI/MiniMax-H3/blob/main/assets/t2va_2k.mp4) |
| 开放平台直接 2K | [`full-2k-t2va-reference-2k-result-by-directly-calling-open-platform-api.sh`](https://github.com/MiniMax-AI/MiniMax-H3/blob/main/scripts/readme/full-2k-t2va-reference-2k-result-by-directly-calling-open-platform-api.sh) | [`h3_direct_2k.mp4`](https://github.com/MiniMax-AI/MiniMax-H3/blob/main/assets/h3_direct_2k.mp4) |
| 开放平台直接 768p | [`full-2k-t2va-reference-768p-result-by-directly-calling-open-platform-api.sh`](https://github.com/MiniMax-AI/MiniMax-H3/blob/main/scripts/readme/full-2k-t2va-reference-768p-result-by-directly-calling-open-platform-api.sh) | [`h3_direct_768p.mp4`](https://github.com/MiniMax-AI/MiniMax-H3/blob/main/assets/h3_direct_768p.mp4) |

#### I2VA

| 阶段 | 请求脚本 | 结果 |
|---|---|---|
| H3-Context-IR | [`full-2k-i2va-h3-context-ir.sh`](https://github.com/MiniMax-AI/MiniMax-H3/blob/main/scripts/readme/full-2k-i2va-h3-context-ir.sh) | 返回结构化 Prompt JSON |
| H3-Base | [`full-2k-i2va-h3-base.sh`](https://github.com/MiniMax-AI/MiniMax-H3/blob/main/scripts/readme/full-2k-i2va-h3-base.sh) | [`i2va.mp4`](https://github.com/MiniMax-AI/MiniMax-H3/blob/main/assets/i2va.mp4) |
| H3-Regenerate-2K | [`full-2k-i2va-h3-regenerate-2k.sh`](https://github.com/MiniMax-AI/MiniMax-H3/blob/main/scripts/readme/full-2k-i2va-h3-regenerate-2k.sh) | [`i2va_2k.mp4`](https://github.com/MiniMax-AI/MiniMax-H3/blob/main/assets/i2va_2k.mp4) |
| 开放平台直接 2K | [`full-2k-i2va-reference-2k-result-by-directly-calling-open-platform-api.sh`](https://github.com/MiniMax-AI/MiniMax-H3/blob/main/scripts/readme/full-2k-i2va-reference-2k-result-by-directly-calling-open-platform-api.sh) | [`i2va_direct_2k.mp4`](https://github.com/MiniMax-AI/MiniMax-H3/blob/main/assets/i2va_direct_2k.mp4) |
| 开放平台直接 768p | [`full-2k-i2va-reference-768p-result-by-directly-calling-open-platform-api.sh`](https://github.com/MiniMax-AI/MiniMax-H3/blob/main/scripts/readme/full-2k-i2va-reference-768p-result-by-directly-calling-open-platform-api.sh) | [`i2va_direct_768p.mp4`](https://github.com/MiniMax-AI/MiniMax-H3/blob/main/assets/i2va_direct_768p.mp4) |

#### Ref2VA

| 阶段 | 请求脚本 | 结果 |
|---|---|---|
| H3-Context-IR | [`full-2k-ref2va-h3-context-ir.sh`](https://github.com/MiniMax-AI/MiniMax-H3/blob/main/scripts/readme/full-2k-ref2va-h3-context-ir.sh) | 返回结构化 Prompt JSON |
| H3-Base | [`full-2k-ref2va-h3-base.sh`](https://github.com/MiniMax-AI/MiniMax-H3/blob/main/scripts/readme/full-2k-ref2va-h3-base.sh) | [`r2va.mp4`](https://github.com/MiniMax-AI/MiniMax-H3/blob/main/assets/r2va.mp4) |
| 开放平台直接 2K 参考结果 | [`full-2k-ref2va-reference-2k-result-by-directly-calling-open-platform-api.sh`](https://github.com/MiniMax-AI/MiniMax-H3/blob/main/scripts/readme/full-2k-ref2va-reference-2k-result-by-directly-calling-open-platform-api.sh) | [`r2va_2k.mp4`](https://github.com/MiniMax-AI/MiniMax-H3/blob/main/assets/r2va_2k.mp4) |
| 开放平台 H3 API 2K | [`full-2k-ref2va-h3-api-2k-in-open-platform-for-reference.sh`](https://github.com/MiniMax-AI/MiniMax-H3/blob/main/scripts/readme/full-2k-ref2va-h3-api-2k-in-open-platform-for-reference.sh) | [`r2va_direct_2k.mp4`](https://github.com/MiniMax-AI/MiniMax-H3/blob/main/assets/r2va_direct_2k.mp4) |
| 开放平台直接 768p | [`full-2k-ref2va-reference-768p-result-by-directly-calling-open-platform-api.sh`](https://github.com/MiniMax-AI/MiniMax-H3/blob/main/scripts/readme/full-2k-ref2va-reference-768p-result-by-directly-calling-open-platform-api.sh) | [`r2va_direct_768p.mp4`](https://github.com/MiniMax-AI/MiniMax-H3/blob/main/assets/r2va_direct_768p.mp4) |

### 2K 案例总表

| 用例 | 类型 | 时长 | 比例 | Context-IR 示例语义 | 示例 usage |
|---|---|---:|---|---|---|
| T2VA | 文生音视频 | 10 秒 | 16:9 | 星舰舰桥、女舰长、舰队跃迁；两镜头；环境机械声与太空歌剧配乐 | total 8565 / prompt 5650 / completion 2915 |
| I2VA | 首帧图生音视频 | 8 秒 | 自适应（示例返回 16:9） | 日式家庭餐桌，前景拉面；静态机位完成从拉面到家人的平滑 rack focus | total 22822 / prompt 12800 / completion 10022 |
| Ref2VA | 视频+音频全参考 | 5 秒 | 自适应（示例返回 16:9） | 粉色西装男子抱黑色小羊；保留原视频与 BGM，参考另一音频的男声音色生成新对白 | total 39299 / prompt 33323 / completion 5976 |

每个案例都包含 Context-IR 请求、本地 Base、Regenerate-2K，以及直接开放平台 2K/768p 参考结果；Ref2VA 还给出开放平台 H3 API 的 2K 参考结果。官方脚本目录：

- [T2VA 完整 2K 脚本](https://github.com/MiniMax-AI/MiniMax-H3/tree/main/scripts/readme)
- [I2VA 完整 2K 脚本](https://github.com/MiniMax-AI/MiniMax-H3/tree/main/scripts/readme)
- [Ref2VA 完整 2K 脚本](https://github.com/MiniMax-AI/MiniMax-H3/tree/main/scripts/readme)

### 三个 Context-IR 案例的关键信息

- **T2VA 星舰案例**：`Shot 1` 从舰桥中景缓慢推进，女舰长背对镜头观察暗灰舰队；推进器蓝光增强。`Shot 2` 在 `00:04.500` 切脸部特写并强烈震动，跃迁白光、舰体应力声、舰长踉跄与最后闭眼形成完整状态变化。
- **I2VA 拉面案例**：固定机位 8 秒，不靠移动摄影，而是用焦点转移制造叙事。开始拉面、叉烧、葱、海苔、筷子、茶杯清晰，七人家庭虚化；随后焦点平滑转到家人，蒸汽持续作为前景动态层。
- **Ref2VA 羊群案例**：使用 `subject_definitions → summary → retention_analysis → detailed_description → overall_soundscape → non_diegetic_music`。人物、原视频、同步 BGM、声音音色分别定义；对白结束时明确嘴唇闭合，并继续抚摸小羊。

## 22.12 官方许可证与联系方式

官方 README 的“提示词指导”说明：为了保持 GitHub README 的 Markdown 布局简洁，Hugging Face 发布中的完整提示词指南没有重复嵌入 README；本手册第 24、25 章已经把对应 Base 与 Ref Guide 纳入同一份中文文档。

- 许可证：[MiniMax H3 Community License Agreement](https://huggingface.co/MiniMaxAI/MiniMax-H3/blob/main/LICENSE)
- 联系邮箱：[model@minimax.io](mailto:model@minimax.io)

---

## 23. 官方 `h3-prompt-writing` Skill 完整中文覆盖

官方 Skill 本身是一个路由与约束层，完整工作流如下：

1. 判断输入模式：T2VA、I2VA、FL2VA、L2VA 或 Ref2VA。
2. Base 文本/关键帧模式必须读取 `references/base-en.txt`，遵循其最终 Prompt 结构。
3. 全参考模式必须读取 `references/ref-en.txt`，遵循六段式。
4. 所选 Guide 中的字段名、章节顺序、标签和时间标记必须保持原样。

### 23.1 Base 模式职责

- T2VA：仅从文本构建完整视听时间线。
- I2VA：从首帧出发，向后连续发展。
- FL2VA：写清首帧与尾帧之间的连续可见路径。
- L2VA：推断合理的前置状态，并收敛到给定尾帧。

三个字段顺序固定：

```text
integrated_multimodal_description
→ overall_soundscape
→ non_diegetic_music
```

### 23.2 Ref2VA 职责

六个字段顺序固定：

```text
subject_definitions
→ summary
→ retention_analysis
→ detailed_description
→ overall_soundscape
→ non_diegetic_music
```

所有 Reference Label 必须跨六段保持一致。

### 23.3 官方输出规则

- Rewrite section 使用英文；只在 `<d>` 中的对白/歌词以及画面内可见文字保留原语言。
- 每个 shot 应描述构图、主体、环境、动作、相机、声音，以及参考内容实际出现或生效的准确位置。
- 避免只写剧情摘要。
- 避免未解析或前后不一致的 Reference Label。
- 时间必须与用户要求的 4–15 秒匹配。

### 23.4 官方效果建议

- 描述总时长必须与目标时长一致。
- `<Picture 1>`、`<Video 1>`、`<Audio 1>` 等标签必须在所有段落中保持一致。
- 比起抽象词 `cinematic`、`beautiful`，优先写具体可视、可听事实。
- I2VA / FL2VA / L2VA 必须明确首帧和/或尾帧如何连接到时间线。

---

## 24. 官方 Base Prompt Guide 完整中文覆盖

## 24.1 四种任务

| 模式 | 官方任务定义 |
|---|---|
| T2VA | 从文本构建完整音视频时间线 |
| I2VA | T2VA 主体 + 首帧固定指令 + 从首帧向前发展的视觉路径 |
| FL2VA | T2VA 主体 + 首尾帧固定指令 + 从首帧连续过渡到尾帧的路径 |
| L2VA | T2VA 主体 + 尾帧固定指令 + 从合理前态收敛到尾帧的路径 |

## 24.2 最终 Prompt 结构

### T2VA

不写图像对齐指令，直接以三个核心字段开头。

### I2VA 固定首行

```text
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.
```

### FL2VA 固定首行

```text
How the reference pictures align with the target video — Picture 1 (from Shot 1) aligns with the 0.00-second mark of the target video; Picture 2 (from Shot N) aligns with the S.SS-second mark of the target video.
```

### L2VA 固定首行

```text
How the reference pictures align with the target video — <Picture 1> (from [Shot N]) aligns with the S.SS-second mark of the target video.
```

其中：

- `N` 是实际最后一个 shot 的编号。
- `S.SS` 是有效视频时长，严格保留两位小数。
- 指令必须位于最终 Prompt 第一行。
- 固定指令后空一行，再写核心字段。

### 三个核心字段

```text
integrated_multimodal_description: [Shot 1] ...

overall_soundscape: ...

non_diegetic_music: ...
```

- `integrated_multimodal_description`：按时间写视觉、动作、镜头、说话人、对白、歌唱和画内音频。
- `overall_soundscape`：总结环境、物理动作和非语言人声。
- `non_diegetic_music`：描述角色听不到、只有观众听到的配乐。

## 24.3 关键帧融入方式

### I2VA

`<Picture 1>` 是目标视频 0.00 秒真实首帧，属于 `[Shot 1]`。先建立图中的风格、主体、构图、场景锚点，再向后描述动作。人物身份、服装、颜色、关键物体、空间关系应保持一致。

```text
首帧锚点 → 动作启动 → 连续发展 → 结果或反应
```

### FL2VA

Picture 1 是开头，Picture 2 是结尾。重点写：主体怎么移动、姿势怎么变化、物体如何被操作、构图如何演化、场景或光线如何过渡。

官方通常更偏好单镜头插值；只有用户明确要求时才使用多镜头。结尾必须在视频末尾由最后 `[Shot N]` 到达。

```text
首帧状态 → 可观察的中间变化 → 差异逐渐缩小 → 尾帧状态
```

### L2VA

`<Picture 1>` 是目标视频最后一帧，属于最后 `[Shot N]`，并不天然属于 Shot 1。根据用户意图与尾帧推断前态，再让人物、物体、相机和场景逐步接近参考图。

```text
合理前态 → 明确动作/过渡路径 → 最后 Shot 中逐渐收敛 → 准确落到尾帧
```

## 24.4 主描述必须沿时间线展开

每个细节都应对应可见或可听事实：

- 视觉风格。
- 起始构图。
- 主体外观与位置。
- 场景和关键道具。
- 动作与反应。
- 镜头变化。
- 语言与对白。
- 同步画内声。

`[Shot 1]` 开始处应说明整体风格和初始构图。官方列举的风格包括：`Cinematic`、`live-action`、`2D-animated`、`3D CG`、`claymation`、`watercolor`、`vintage film`。关键帧任务从参考图推断风格；T2VA 从用户文本选择。

```text
[Shot 1] Live-action, cinematic, a medium-wide shot frames...
```

## 24.5 Shot 与 Cut

- Shot 1 不加时间戳。
- 后续 shot 编号连续。
- 每个后续 shot 必须用严格递增且位于视频时长内的切点开始。

```text
[Shot 2] At 00:03.500, the camera cuts to...
```

普通切镜可以使用：

- `the camera cuts to`
- `the shot cuts to`
- `the shot transitions to`
- `the shot changes to`
- `the shot switches to`

只有用户明确要求时才使用 cross-dissolve、fade 或 wipe。切镜应带来主体、空间、状态、视角或时间的新信息；如果只是轻微角度或景别变化，优先使用相机运动而不是切镜。

## 24.6 运镜词表：类型 + 幅度 + 速度

| 维度 | 官方表达 | 含义 |
|---|---|---|
| 类型 | `Zoom In / Zoom Out` | 机位不动，改变焦距 |
| 类型 | `Push In / Pull Out` | 相机前移 / 后移 |
| 类型 | `Pan Left / Pan Right` | 机位不动，镜头水平转动 |
| 类型 | `Truck Left / Truck Right` | 相机横向平移 |
| 类型 | `Tilt Up / Tilt Down` | 机位不动，镜头垂直转动 |
| 类型 | `Pedestal Up / Pedestal Down` | 整台相机上移 / 下移 |
| 类型 | `Arc Shot` | 围绕主体做弧线运动 |
| 类型 | `Tracking Shot` | 跟随移动主体 |
| 类型 | `Static Shot` | 机位与镜头保持静止 |
| 类型 | `Shake Slightly / Shake Strongly` | 轻微 / 强烈震动 |
| 类型 | `POV` | 主体主观视角 |
| 类型 | `Roll Clockwise / Roll Counterclockwise` | 围绕镜头轴顺 / 逆时针滚转 |
| 幅度 | `with small amplitude` | 小范围构图变化 |
| 幅度 | `with large amplitude` | 大范围构图变化 |
| 速度 | `at slow speed` | 慢速 |
| 速度 | `at fast speed` | 快速 |

中等幅度和正常速度通常省略。运镜要写成 shot 内自然英文动作，不要在句尾堆标签：

```text
The camera pushes in with small amplitude at slow speed toward the folded letter in her hands.
The camera pans right with large amplitude at fast speed, revealing the open doorway.
The camera holds a static shot as the runner exits the frame.
```

## 24.7 说话人、对白与歌唱

- 发声的人物、歌者或画外人声使用稳定 `(S1)`、`(S2)`。
- 多名已编号说话人同时发声使用 `(S1,S2)`。
- 同一发声者跨 shot 保持相同 ID。
- 从不发声的人不分配 speaker ID。
- 首次出现要用人物类型、年龄、性别、是否在画面、音高、音色、语速或口音等信息建立身份。
- 说话人身份、ID、动作、语气写在 `<d>` 外。
- `<d>` 内只放语言标签和用户原始台词。
- 用户原词与标点必须逐字保留，不翻译、不改写。

```text
The young woman with a quiet, breathy voice (S1) says: <d>[English] I get off at the next station.</d>
The two children (S1,S2) shout together, <d>[English] Wait for us!</d>
```

### 画外旁白固定写法

必须使用短语 `says in an off-screen voiceover`。每个旁白 `<d>` 后立刻说明对应画面人物嘴唇完全闭合：

```text
The man (S1) says in an off-screen voiceover: <d>[English] I still remember that road.</d> while his lips remain completely closed.
```

### 跨切镜对白

同一句对白或歌词跨 cut 时：

1. 两部分连接点都用 `<scenetrans>`。
2. 明确音频跨切镜连续。
3. 可用 `continues seamlessly across the cut`、`continues uninterrupted into the next shot`、`carries over from the previous shot`、`remains audible across the transition`。
4. 视频结束前台词被截断时用 `<cutoff>`。

## 24.8 画面文字

Banner、sign、label、subtitle、neon text 等实际可见文字必须放入英文双引号，原文和标点逐字保留，不翻译：

```text
A red neon sign reading "营业中" glows above the doorway.
```

## 24.9 `overall_soundscape`

- 1–4 个英文句子。
- 单段连续文字。
- 总结全片环境声、物理动作声和非语言人声，例如风雨、交通、脚步、衣物、碰撞、呼吸、笑声、喘息。
- 对白、歌唱、画内音乐已经属于主描述，不在这里重复。
- 只有用户明确要求全片完全静音时才写 `N/A`。

```text
overall_soundscape: Steady rain taps against the café windows while low room ambience continues underneath. The entrance bell rings once, followed by wet footsteps and the soft scrape of a chair.
```

## 24.10 `non_diegetic_music`

- 1–3 个英文句子。
- 只写角色听不到、观众听到的画外配乐。
- 聚焦乐器、速度、节奏与动态变化。
- 不用抽象 mood words，也不解释配乐的情绪功能。
- 角色能听到的歌唱、演奏、收音机、电视或手机音乐属于 diegetic event，应写进主描述。
- 没有画外配乐时写 `N/A`。

```text
non_diegetic_music: Sparse piano notes at a slow tempo, joined by sustained low strings that gradually increase in volume before fading out.
```

## 24.11 官方四个完整案例

以下保留官方 Prompt 的英文可执行形式。

### Case 1：T2VA 面包店

```text
integrated_multimodal_description: [Shot 1] Live-action, cinematic, a medium-wide shot frames a baker opening the shutters of a small street bakery before sunrise. The camera pushes in with small amplitude at slow speed as the middle-aged baker with a calm, slightly raspy voice (S1) places a fresh loaf on the wooden counter and says: <d>[English] First batch of the morning.</d> [Shot 2] At 00:05.000, the camera cuts to a close-up of steam rising from the sliced bread while the baker's final words carry over from the previous shot.

overall_soundscape: Wooden shutters scrape open over a quiet street as trays clink softly inside the bakery. The doorbell rings once, followed by light footsteps and the crisp sound of bread being sliced.

non_diegetic_music: A soft acoustic-guitar pattern at a moderate tempo, joined by sparse upright-bass notes and a gentle fade at the end.
```

### Case 2：I2VA 雨夜列车

```text
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] Live-action, cinematic, the young woman shown in <Picture 1> remains beside the rain-covered train window, preserving her appearance, clothing, seat position, and the carriage layout. The camera trucks right with small amplitude at slow speed as she lifts her gaze from the folded letter toward the passing city lights. Her reflection moves across the glass while the quiet, breathy young woman (S1) says: <d>[English] I get off at the next station.</d> She folds the letter along its existing crease.

overall_soundscape: The train wheels produce a steady metallic rhythm beneath a low ventilation hum. Rain ticks against the window while paper rustles softly in her hands.

non_diegetic_music: Sustained cello notes at a slow tempo with widely spaced piano tones, gradually decreasing in volume.
```

### Case 3：FL2VA 雨中自行车与雨伞

```text
How the reference pictures align with the target video — Picture 1 (from Shot 1) aligns with the 0.00-second mark of the target video; Picture 2 (from Shot 1) aligns with the 8.00-second mark of the target video.

integrated_multimodal_description: [Shot 1] Live-action, cinematic, a rain-soaked cyclist begins in the position and framing established by Picture 1, holding a closed black umbrella beside a silver bicycle. The camera pulls out with small amplitude at slow speed as she releases the bicycle handle, raises the umbrella above her shoulder, and presses the runner upward until the canopy opens. Water rolls from the expanding fabric while she steps beneath it, rotates the handle into the final angle, and settles into the pose, spacing, and composition established by Picture 2 at the end of the shot.

overall_soundscape: Rain falls steadily on the pavement, followed by the metallic click of the umbrella runner and the soft snap of the canopy opening. Water drips from the bicycle frame as distant traffic passes.

non_diegetic_music: N/A
```

### Case 4：L2VA 玻璃杯破碎并落到尾帧

```text
How the reference pictures align with the target video — <Picture 1> (from [Shot 1]) aligns with the 6.00-second mark of the target video.

integrated_multimodal_description: [Shot 1] Live-action, cinematic, a close shot begins with an intact drinking glass near the edge of a dark wooden table, while the same hand and sleeve visible in <Picture 1> approach from the right. The camera pushes in with small amplitude at slow speed as the fingertips strike the rim. The glass tips, falls, and hits the floor with a sharp impact; cracks spread through it as fragments slide outward. Toward the end, the moving pieces lose momentum and settle into the exact broken arrangement, hand position, camera angle, lighting, and final composition established by <Picture 1>.

overall_soundscape: Fingertips tap the glass before it scrapes across the tabletop, falls, and breaks with a sharp crash. Small fragments scatter and gradually stop sliding across the floor.

non_diegetic_music: A low electronic pulse at a slow tempo, ending immediately after the glass breaks.
```

---

## 25. 官方 Ref2VA Guide 完整中文覆盖

## 25.1 总则

- 六个 rewrite section 全部使用英文。
- 只有 `<d>` 内的对白、歌词以及场景中真实可见文字保留原语言。
- `detailed_description` 要尽可能具体；每个 shot 明确当前构图、主体外观与位置、环境与光线、动作与状态变化、相机运动、当前声音，以及参考内容真正出现或生效的时点。
- 不要把主描述压缩成剧情梗概或参考关系列表。
- Shot、运镜、speaker、dialogue 与 ordinary sound 的基础格式沿用 Base Guide；Ref Guide 重点规定引用标签、分析段与全参考差异。

## 25.2 六段式及固定顺序

| 顺序 | 字段 | 作用 |
|---:|---|---|
| 1 | `subject_definitions` | 定义参考内容及标签 |
| 2 | `summary` | 概述任务类型、目标视频和主要参考关系 |
| 3 | `retention_analysis` | 说明参考内容如何被保留、迁移或复用 |
| 4 | `detailed_description` | 按播放顺序写视觉、动作、镜头、声音和对白 |
| 5 | `overall_soundscape` | 总结环境与物理声音 |
| 6 | `non_diegetic_music` | 描述只有观众听到的配乐 |

## 25.3 四类 Reference Label

| 标签 | 官方含义 |
|---|---|
| `<Subject N>` | 从参考素材抽象出的、可在目标视频复用或修改的可见内容 |
| `<Picture N>` | 作为具体目标帧或镜头规划锚点的参考图 |
| `<Video N>` | 提供直接编辑源、续写起点或全视频时间结构的参考视频 |
| `<Audio N>` | 被复制或被参考的音频信号 |

标签一旦分配，跨六段必须保持相同含义。

`subject_definitions` 中每个需要单独追踪的参考内容各写一行，说明：标签指代什么、承担什么参考职责、哪些主要特征必须遵循，以及必要时的来源素材。如果某个 Picture/Video 只用来定义另一个 Subject，后续不会单独分析或使用，就只在 Subject 定义中引用来源，不单列 Picture/Video。

### 25.3.1 `<Subject N>`

可用于：

- 人、动物、物体。
- 场景、背景、环境。
- 服装、道具、界面、视觉特效。
- 风格、动作、表情、姿势。

它表示目标视频实际使用的“内容单元”，而不是文件本身。一个 Subject 可由多个素材共同定义，一个素材也可提供多个 Subject。

```text
<Subject 1> is the young woman in <Picture 1>, with long dark hair, a blue cardigan, and a thin silver necklace.
```

多源定义时要写清每个来源提供什么：

```text
<Subject 1> is the woman whose appearance comes from <Picture 1> and whose walking motion comes from <Video 1>.
```

### 25.3.2 `<Picture N>`

只有当图片本身承担以下职责时才单列：

- 首帧。
- 关键帧。
- 尾帧。
- 被编辑的关键帧。
- 构图锚点。

```text
<Picture 2> is the first frame of [Shot 1], showing a woman seated beside a café window.
```

若图片只定义角色、场景、服装或风格，不单列 Picture，而是在 Subject 中注明来源。

若图片充当 storyboard / shot-planning reference，要写明映射哪些 shot，以及提供了视角、主体位置、镜头顺序中的哪些信息：

```text
<Picture 3> is a storyboard reference for [Shot 1] and [Shot 2], defining their viewpoint, subject placement, and shot order.
```

### 25.3.3 `<Video N>`

只保留给整段视频关系：

- 直接编辑原视频。
- 从原视频末尾续写。
- 参考原视频的运镜、切镜、节奏或时间结构。

```text
<Video 1> is the source video for the target video edit.
```

从视频中复用的人、物、场景、动作或效果仍应定义为 Subject。Video 只表示素材/结构来源，不能代替 Subject。

### 25.3.4 `<Audio N>`

表示独立音频或从参考视频中启用的同步音轨，常见职责：

- 完整或部分复制音频信号。
- 参考 BGM 风格。
- 参考说话人音色与表达。
- 使用原音频对白、歌词或音效。
- 参考节拍、韵律或音频连续性。

若 Audio 明确对应目标 speaker，沿用目标视频的全局 speaker ID：对应已定义主体时写 `<Subject N> (Sx)`；否则写稳定声音描述再接 `(Sx)`。Audio 定义不独立分配新编号。

```text
<Audio 1> is the voice-timbre reference for <Subject 1> (S1).
```

一个音频承担多个职责时，在同一句自然语言里写清，不创建额外子段。

### 25.3.5 同一参考视频的视觉轨与音轨

- `<Video N>` 与 `<Audio N>` 独立编号。
- 索引只代表各自类别中的出现顺序，不编码配对。
- 因而同一个源文件完全可以是 `<Video 1>` 与 `<Audio 2>`。
- 普通参考视频即使文件带声音，也不会自动产生 `<Audio N>`；只有启用其音轨作为参考或复用时才定义 Audio。
- Audio 定义主要说明音频职责，不必总写来自哪个 Video；只有存在来源歧义时才说明。

```text
<Video 1> is the source video for the target video edit.
<Audio 2> is the synchronized audio track of <Video 1> and is reused in the target video.
```

## 25.4 `summary`

使用一个简短英文段落，并以方括号任务类型开头：

```text
[reference generation] ...
[video editing + reference generation + audio reuse] ...
```

### 六种任务类型

| 类型 | 使用条件 |
|---|---|
| `keyframe completion` | 图片是目标视频首帧、关键帧、尾帧、被编辑帧或其他具体帧锚点 |
| `reference generation` | 图片/视频/音频只提供角色、场景、风格、动作、运镜、storyboard 等生成指导，不是具体帧，也不是被编辑/续写源视频 |
| `video editing` | 直接修改已有源视频；编辑图片或静态关键帧之间生成不属于此类 |
| `video continuation` | 从现有源视频继续、扩展、恢复或过渡 |
| `audio reuse` | 完整或部分复用同一音频信号 |
| `audio reference` | 不直接复制信号，只参考音乐风格、音色、对白/歌词内容、音效质感、节拍或连续性 |

多种关系用 ` + ` 合并，不能重复：

```text
[video continuation + keyframe completion]
[video editing + audio reuse]
```

重要边界：

- 有视频/音频输入不等于自动产生对应 task type。
- 视频若只提供运镜、切镜或节奏，一般属于 `reference generation`。
- 只有直接修改或续写源视频，才用 `video editing` / `video continuation`。
- 编辑源视频且原声仍可听见时，同时写 `audio reuse`。
- 续写视频但不直接复制音频信号，仅延续其听觉特征时，用 `audio reference`。
- Summary 只能使用前面已经定义的标签，不得引入新标签。
- 视频编辑任务在前缀后固定以这句开头：

```text
The target video is an edited version of <Video 1>.
```

## 25.5 `retention_analysis`

每个 reference label 一行，说明它在目标视频中如何被保留、迁移、复制或参考。不得改变 `subject_definitions` 中已经确立的职责。

### 可见内容的固定关系值

| Marker | 含义 |
|---|---|
| `fully_preserved` | 所定义职责全部保留 |
| `partially_preserved` | 内容仍被使用，但部分特征改变或只保留一部分 |
| `attribute_transfer` | 把参考特征迁移到另一个可识别目标主体 |
| `weak_reference` | 只保留大类风格、类别、构图或氛围相似性 |

```text
<Subject 1> (appears in [Shot 1], [Shot 3]): fully_preserved - ...
<Picture 2> ([Shot 1] first frame): fully_preserved - ...
<Video 1> (cut and pacing structure): weak_reference - ...
```

### 音频的固定关系值

| Marker | 含义 |
|---|---|
| `fully_copy` | 完整源音频成为目标视频完整最终音轨 |
| `partially_copy` | 只复制部分时间/层，或复制后增删替换其他声音 |
| `reference` | 不复制信号，只参考音色、节奏、音乐风格、对白内容或声音质感 |
| `weak_reference` | 只保留宽泛类别或氛围相似性 |

```text
<Audio 1>: fully_copy - <Audio 1> is reused 1:1 as the target video's complete final audio track.
<Audio 2>: reference - the target speaker follows <Audio 2>'s voice timbre and measured delivery without copying the original signal.
```

Marker 只能在该标签已定义的职责内选择。目标视频新增动作、背景或剧情，并不自动意味着参考保真损失。

## 25.6 `detailed_description`

### 基础格式

- 正文英文，对白/歌词/可见文字保留原语言。
- `[Shot 1]` 无时间戳。
- 后续格式为 `[Shot N] At MM:SS.mmm, ...`。
- 相机运动写成自然英文；需要时包含类型、幅度、速度。
- 发声源使用稳定 `(S1)`、`(S2)`。
- 对白/歌词使用 `<d>[Language] ...</d>`。
- 跨 cut、结尾截断、连续音频使用 `<scenetrans>`、`<cutoff>` 及明确连续性描述。

### 与 T2VA 的差异

| 维度 | T2VA | Ref2VA |
|---|---|---|
| 主字段 | `integrated_multimodal_description` | `detailed_description` |
| 风格开头 | 写在 `[Shot 1]` 后 | 在 `[Shot 1]` 前用 1–2 句英文建立 |
| Reference Label | 不使用全参考标签 | 在首次出现及职责生效处插入 Subject/Picture/Video/Audio |
| 音频关系 | 写目标视频自身声音 | 在对应 shot 或音频阶段说明 Audio 被复制还是参考 |

```text
The target video is in a cinematic, literary music-video style with soft lighting and a slightly desaturated color palette.
[Shot 1] The scene opens in a crowded urban street...
[Shot 2] At 00:09.000, the shot cuts to an extreme close-up...
```

全参考生成任务的 `detailed_description` 通常为 **350–500 个英文单词**。对白密集任务优先保证完整口播时间线，不机械追字数；视频编辑描述按源视频复杂度伸缩。单镜头不等于描述可以很短，应按信息负载分配细节。

## 25.7 在 Shot 中使用 Reference Label

重要 Subject 第一次清晰出现时，要结合实际可见内容写：参考特征、画面位置和当前动作。后续继续使用同一标签，不重新定义。

具体关键帧锚点使用自然固定短语：

```text
the shot begins from <Picture 1>
the shot's keyframe corresponds to <Picture 2>
the shot ends on <Picture 3>
```

编辑或续写原视频时，在源状态、结构或续写关系真正生效处自然引用 `<Video N>`。Audio 在对应 shot 或语义阶段真正起作用时引用。

## 25.8 Speaker、Audio Source 与 Dialogue

参考主体物理发声时，必须同时保留 Subject 和 speaker ID：

```text
<Subject 2> (S1) turns toward the woman and says, <d>[English] Last summer, I went to my grandfather's house. He talked about you.</d>
```

- `<Subject N>` 识别参考主体。
- `(Sx)` 识别实际说话人。
- 同一主体画外发声仍保持相同形式，并标记 `off-screen`。
- 没有对应 Subject 的 speaker 使用稳定声音描述 + `(Sx)`。

### BGM 内歌词不一定是新 Speaker

若语言内容只是直接复用 BGM 或完整 soundtrack 中的 cue，并没有独立人物/旁白真正发声，则用 `<Audio N>` 作为声音来源，不虚构 `(Sx)`：

```text
When <Audio 1> reaches the phrase <d>[English] I'm lonely lonely lonely lonely lonely I'm lonely</d>, <Subject 1> performs the corresponding hand gesture without becoming a separate speaker source.
```

若由具体人物、角色、旁白或其他独立声音源产生，则必须分配并复用 `(Sx)`。

### 复用参考音频中的对白、旁白或歌词

- 直接复用，或用户明确要求重新表演时，保留源音频原词和原语言。
- 听不清处写 `[unclear]`，不得猜测。
- 标点标准化为表达句意所需的 `, . ? !`。
- 删除重复波浪线、emoji、项目符号和装饰性重复标点。
- 完整陈述句、疑问句、感叹句在 `</d>` 前分别以 `. ? !` 结束。
- 若只参考音色、节奏、情绪或 delivery，不要把参考音频原台词带入目标视频。

### Speaker ID 分配规则

- 按目标视频中“实际首次发声事件”的先后，只分配一次。
- `detailed_description` 中每次真实发声都复用同一 ID。
- `subject_definitions` 中绑定目标 speaker 的 Audio 复用同一 ID，但不能独立创造新 ID。
- `retention_analysis` 不写 `(Sx)`。
- 仅存在于复用 BGM/完整 soundtrack 中的语言 cue 使用 `<Audio N>`；由具体独立声音源产生的声音使用 `(Sx)`。

## 25.9 Ref2VA 的两个声音段

`overall_soundscape` 与 `non_diegetic_music` 定义仍与 Base Guide 相同。

- 环境与物理声音写 `overall_soundscape`。
- 对白、歌唱和与具体 shot 同步的声音事件留在 `detailed_description`。
- 观众可听、角色不可听的配乐写 `non_diegetic_music`。
- 引用 Audio 时，只在与听觉层匹配的 section 说明 copy/reference 关系。
- 同一 Audio 同时提供环境/音效和画外配乐时，在两个对应 section 分别说明。
- 完整对白与歌词只写在 `detailed_description` 的 `<d>` 中，不在两个声音段重复。

```text
overall_soundscape: The copied ambience layer from <Audio 1> continues throughout the target video.
non_diegetic_music: <Audio 2> is directly reused as the complete audience-only score.
```

## 25.10 官方完整 Ref2VA 案例

该案例包含：咖啡店环境、白色萨摩耶、金发女子、灰色连帽衫男子，以及女子音色参考。以下保留官方六段式英文结构。

```text
subject_definitions:
<Subject 1> is the coffee-shop environment in <Picture 1>, featuring an exposed brick wall, an orange tufted sofa with patterned pillows, a neon sign, and a wooden coffee table.
<Subject 2> is the fluffy white Samoyed in <Picture 2>, <Picture 3>, and <Picture 4>, with thick white fur, pointed ears, a dark nose, and a curved tail.
<Subject 3> is the young blonde woman in <Video 1>, with long blonde hair and a light-pink button-down shirt with rolled-up sleeves.
<Subject 4> is the young man in <Video 2>, with short wavy brown hair and a dark-grey hoodie with drawstrings.
<Audio 1> is the voice-timbre reference for <Subject 3> (S1), containing a spoken English vocal layer.

summary:
[reference generation + audio reference] The target video shows <Subject 3> eating a cookie in <Subject 1>. <Subject 4> enters with <Subject 2>, which lunges toward the cookie. The three-shot exchange uses <Audio 1> as the voice-timbre reference for <Subject 3> and ends with a canned audience laugh.

retention_analysis:
<Subject 1> (appears in [Shot 1], [Shot 2], [Shot 3]): fully_preserved - the exposed brick wall, orange tufted sofa, patterned pillows, neon sign, and wooden coffee table are retained.
<Subject 2> (appears in [Shot 1], [Shot 2]): fully_preserved - the Samoyed's thick white fur, pointed ears, dark nose, and curved tail are retained.
<Subject 3> (appears in [Shot 1], [Shot 2], [Shot 3]): fully_preserved - the blonde woman's identity, long hair, and light-pink shirt are retained.
<Subject 4> (appears in [Shot 1], [Shot 2]): fully_preserved - the young man's short wavy brown hair and dark-grey hoodie are retained.
<Audio 1>: reference - its vocal timbre guides the dialogue delivery of <Subject 3> without copying the original signal.

detailed_description:
The target video uses a realistic multi-camera sitcom style with warm indoor lighting.
[Shot 1] A medium shot establishes <Subject 1>, the coffee shop with its exposed brick wall, orange tufted sofa, patterned pillows, neon sign, and wooden coffee table. <Subject 3> (S1), the young woman with long blonde hair and a light-pink button-down shirt with rolled-up sleeves, sits on the sofa holding a chocolate-chip cookie. From the left, <Subject 4>, the young man with short wavy brown hair and a dark-grey hoodie with drawstrings, enters holding the leash of <Subject 2>, the thick-furred white Samoyed with pointed ears, a dark nose, and a curved tail. The dog lunges toward the cookie and pulls the leash taut. <Subject 3> (S1) jerks her hand back and, using the clear youthful voice timbre referenced from <Audio 1>, exclaims with light annoyance, <d>[English] Hey! Watch your dog!</d> She closes her lips and guards the cookie while <Subject 4> pulls the dog back.
[Shot 2] At 00:03.000, the shot cuts to a close-up of <Subject 4> (S2), the young man in the dark-grey hoodie from Shot 1, sitting beside <Subject 3> on the sofa and holding <Subject 2> securely in his arms. <Subject 4> (S2) says in a casual young male voice with a playful tone and an easy conversational pace, <d>[English] He just likes cookies more than me.</d> He closes his mouth into an apologetic smile and strokes the dog's thick white fur.
[Shot 3] At 00:05.000, the shot cuts to a close-up of <Subject 3> (S1), the blonde woman in the light-pink shirt from Shot 1. Her annoyance softens as she looks toward the Samoyed. <Subject 3> (S1) replies in the same clear youthful voice referenced from <Audio 1> with an amused cadence, <d>[English] Well, he has good taste at least.</d> She smiles and raises the cookie in a small toast-like gesture. A classic canned audience laugh begins immediately after the line and continues through the final frame.

overall_soundscape:
Soft indoor coffee-shop room tone continues throughout the scene.

non_diegetic_music:
N/A
```

---

## 26. 官方参考资料与版本快照

- MiniMax H3 官方仓库：<https://github.com/MiniMax-AI/MiniMax-H3>
- 官方中文 README：<https://github.com/MiniMax-AI/MiniMax-H3/blob/main/README.zh-CN.md>
- 官方 Base Prompt Guide：<https://huggingface.co/MiniMaxAI/MiniMax-H3/blob/main/docs/VIDEO_PROMPT_WRITING_GUIDE_base_en.md>
- 官方 H3 Prompt Writing Skill：<https://github.com/MiniMax-AI/MiniMax-H3/blob/main/skills/h3-prompt-writing/SKILL.md>
- 官方 Base Guide 源文件：<https://github.com/MiniMax-AI/MiniMax-H3/blob/main/skills/h3-prompt-writing/references/base-en.txt>
- 官方 Ref2VA Guide：<https://github.com/MiniMax-AI/MiniMax-H3/blob/main/skills/h3-prompt-writing/references/ref-en.txt>
- 官方 Skills 目录：<https://github.com/MiniMax-AI/MiniMax-H3/tree/main/skills>
- Hugging Face 模型页：<https://huggingface.co/MiniMaxAI/MiniMax-H3>
- ModelScope MiniMax 组织页：<https://modelscope.cn/organization/minimax>

### 26.1 维护规则

1. 本文官方覆盖快照日期为 `2026-08-31`。
2. 官方字段、标签、模式、模型输入限制、API 或部署方式更新时，以最新官方仓库与模型页为准。
3. 更新时先比较 README、`SKILL.md`、`base-en.txt`、`ref-en.txt` 四份文件，再同步修订第 21–25 章。
4. 固定语法变更必须同时更新第 1–20 章中的生产模板，避免“官方附录”和“工程模板”不一致。
