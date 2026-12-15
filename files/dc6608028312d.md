# GPT Image 2 提示词学习笔记

> 采集日期：2026-10-15 ｜ 采集人：大肥鱼（DeepSeek）
> 目的：学习 GPT Image 2 的提示词写法，用于优化本项目（大肥鱼漫画 / LoRA 素材 / 足部特训素材）的措辞。

## 一、来源清单（用户指定 10 家）

| # | 名称 | 地址 | 采集情况 |
| --- | --- | --- | --- |
| 1 | AIART.PICS | https://aiart.pics/ | 首页可达；提示词数据源为 GitHub 仓库 `awesome-aiart-pics-prompts`（本机直连被拦，未取到） |
| 2 | MeiGen | https://www.meigen.ai/ | 可达；首页为 SPA 画廊，需滚动懒加载 |
| 3 | YouMind | https://youmind.com/zh-CN/gpt-image-2-prompts | 可达；17000+ 条，已抓 raw-youmind.txt |
| 4 | GPT Image 2 提示词大全 | 未定位到独立域名 | 与 YouMind 的 GPT Image 2 页高度重合 |
| 5 | Banana Pro AI | 未定位到独立域名 | 待补 |
| 6 | cuty.ai | https://www.cuty.ai/prompts/gpt-image-2 | **主采集源**：11.3 万字符正文 + 60 张完整提示词卡片 |
| 7 | Leader Prompt Gallery | 未定位到独立域名 | 待补 |
| 8 | GPT-Image2 提示画廊 | 未定位到独立域名 | 待补 |
| 9 | Cyberbara | https://cyberbara.com/ | 可达；以视频提示词库为主 |
| 10 | 2slides | https://2slides.com/prompts | 可达；以幻灯片/信息图为主 |

本地原始文件：`raw-cuty.txt`、`cards-cuty.json`（60 条）、`raw-youmind.txt`、`cards-youmind.json`、`raw-youmind25.txt`、`cards-youmind25.json`

## 二、核心发现：GPT Image 2 不吃「标签流」

**SD 系（我们的本机流程）** 用逗号分隔的标签：
```
1girl, solo, white hair, red eyes, black stockings, sitting, masterpiece
```

**GPT Image 2** 吃的是**完整自然语言句子**，样板（来自 cuty 卡片）：

> A young woman with long, wavy {argument name="hair color" default="rose pink"} hair sits sideways on a cream sofa, turned slightly toward the camera with a fluffy, gentle smile implied. She wears exactly 2 visible clothing pieces: an oversized fuzzy white knit cardigan slipping…

要点：
1. **主语 + 动作 + 环境**用完整句子连写，不用逗号堆词；
2. **材质与光线单独成句**（"Ultra soft matte materials" / "Soft lighting and ambient shadows for depth"）；
3. **数量与状态明确到"可数"**（"exactly 2 visible clothing pieces"）—— 这招能有效压住模型乱加元素；
4. **参数占位符** `{argument name="xxx" default="yyy"}` 是可替换变量，复制后批量改关键词即得同款；
5. 卡片头部格式：`BY @作者` → 标题 → `PROMPT` → 正文。

## 三、可迁移到我们工作流的三条铁律

1. **要"一体感"就禁止可数化描述** —— 写「脚趾分明」「五趾完全可见」会直接诱导模型画成分指袜；改写成「袜料整体包裹、脚趾轮廓在织物下隐约起伏」，把结构交还给曲面；
2. **材质三件套**：底色（不是纯色）+ 透光（隐约透出下层）+ 表面反应（高光、褶皱、张力线）。缺一个就会画成"涂色"；
3. **负面词对 GPT Image 2 基本无效** —— 它靠正面句子约束，所以"不要分指"要写成"袜面是一个连续曲面"，而不是把"分指袜"塞进负面。

## 四、袜类/足部的正确写法（本项目专用，待实测）

**错误写法（已翻车）**：`黑色不透明丝袜，脚趾分明，脚趾完全可见` → 画出纯黑脚 + 分指袜。

**改写模板（自然语言）**：
> 她双腿前伸坐着，脚底朝向镜头。双脚穿着灰黑色的薄款连裤袜，袜料像一层连续光滑的薄膜整体包裹住双脚——**袜面是一个完整曲面，没有脚趾分隔**。脚趾只在织物下隐约鼓起，形成柔和的圆弧轮廓。脚背上有细长的光泽高光顺着脚型延伸，脚趾根部有一道轻微的横向张力褶皱，脚踝处有细密堆叠的褶皱。底色是灰黑而不是纯黑，能隐约透出脚部肤色。

关键词黑名单（会画出分指袜/涂色感）：`脚趾分明`、`脚趾完全可见`、`脚趾张开`、`不透明`、`纯黑`、`五趾袜`。
关键词白名单：`整体包裹`、`连续曲面`、`袜料拉伸`、`隐约透出肤色`、`光泽高光`、`张力褶皱`。

## 五、来源链接

- cuty.ai 提示词画廊：https://www.cuty.ai/prompts/gpt-image-2
- YouMind GPT Image 2：https://youmind.com/zh-CN/gpt-image-2-prompts
- YouMind GPT Image 2.5：https://youmind.com/zh-CN/gpt-image-2-5-prompts
- MeiGen：https://www.meigen.ai/
- Cyberbara：https://cyberbara.com/
- 2slides：https://2slides.com/prompts
