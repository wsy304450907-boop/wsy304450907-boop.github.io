# Qwen-Image 迁移记录（2026-10-18）

## 为什么迁

SDXL（Illustrious / RealVisXL）的三条架构限制，**调参解决不了**：
1. **权重预算 ~1.2** —— 超了直接崩（碎片 / 纯灰 / 噪点）；
2. **负面 77 token** —— 超过 350 字符毁条件；
3. **手部结构弱** —— 只能靠姿势设计绕，出十张挑一张。

## 环境修复（ComfyUI 补齐）

**缺的依赖**（当初装到一半断了）：
```
comfy_aimdo      → pip install comfy-aimdo==0.5.6  **必须走官方源**（清华源 403）
safetensors、comfy_kitchen 等 → pip install -r E:\ComfyUI-app\requirements.txt -i https://pypi.org/simple
```

**启动**：
```powershell
E:\comfy-venv\Scripts\python.exe E:\ComfyUI-app\main.py --listen 127.0.0.1 --port 8188
```
计划任务名 `dsh-comfyui`（S4U 身份）。

## 模型路径

```
unet   E:\ComfyUI-app\models\diffusion_models\qwen-image-Q4_K_M.gguf            12460 MB
clip   E:\ComfyUI-app\models\text_encoders\qwen_2.5_vl_7b_fp8_scaled.safetensors  8950 MB
vae    E:\ComfyUI-app\models\vae\qwen_image_vae.safetensors                        242 MB
lora   E:\ComfyUI-app\models\loras\Qwen-Image-Lightning-8steps-V1.0.safetensors   1620 MB
```

## 可用的最小工作流（API 调用）

```
UnetLoaderGGUF          → unet_name: qwen-image-Q4_K_M.gguf
CLIPLoader              → clip_name: qwen_2.5_vl_7b_fp8_scaled.safetensors, type: qwen_image
VAELoader               → vae_name: qwen_image_vae.safetensors
LoraLoaderModelOnly     → lora_name: Qwen-Image-Lightning-8steps-V1.0.safetensors, strength 1.0
CLIPTextEncode ×2       → 中文提示词（正/负）
EmptyLatentImage        → 1024 x 1365
KSampler                → steps 8, cfg 1.0, sampler euler, scheduler simple, denoise 1.0
VAEDecode → SaveImage
```

**注意**：用 Lightning LoRA 时 **cfg 必须 1.0、steps 8**，否则会糊。

## 首测结果（2026-10-18）

**一张过**，全部命中：
- 鲸鳍耳（深蓝身 + 白下缘扇形）✔
- 头顶鳍状呆毛 ✔
- **完整的鲸鱼尾巴（带斑点）** ✔
- 深蓝长发、女仆裙 + 白荷叶边围裙 ✔
- **手：五指清晰、长短正常** ✔
- 二次元脸 + 干净手绘线稿 ✔
- 中文提示词直出，无需翻译标签 ✔

**结论**：**SDXL 那套可以退役了。** Qwen 一次就过了 SDXL 折腾一整天的坎。

## 待办

1. **重训 LoRA**（大肥鱼的耳朵、手、身材、画风）—— 269 张数据集可直接复用；
2. **补手绘厚涂的笔触** —— 目前偏干净线稿，需要加笔触提示词或训画风 LoRA；
3. 建立 ComfyUI 的批量出图脚本。

## 精度提升（2026-10-18 第二轮）

**问题**：首测那张虽然人体对，但**整体精度低**（细节少、发丝糊、布料平）。

**三个原因**：
| 原因 | 影响 | 修法 |
| --- | --- | --- |
| **Q4_K_M 是 4bit 量化** | 细节信息量天然少 | 只能换 Q8_0 / fp8 模型（要重下） |
| **Lightning 8 步太少** | 采样不足，细节没长出来 | **去掉 Lightning，28~30 步** |
| **1024 分辨率偏低** | 像素不够铺细节 | **1280x1707** |

**本轮只做了后两项（不换模型）**：
```
去掉 LoraLoaderModelOnly（Lightning）
steps 28 / cfg 4.0 / euler / simple
1280 x 1707
```

**结果**：**精度明显提升** —— 布料褶皱、荷叶边层次、发丝、脸部高光都出来了，双手捧杯五指清楚。

**仍存在的问题**：
1. **呆毛被画成小鲸尾**（提示词里「鲸鳍状呆毛」被模型理解偏了）→ 改用「一根翘起的呆毛」并加负面「鲸尾出现在头顶」；
2. **笔触偏干净线稿**，不是厚涂肌理 → 提示词加 `厚涂笔触 / 可见绘画肌理 / 颜料堆叠`；
3. **Q4 量化的天花板** → 若要再上一个台阶，需要换 **Q8_0**（约 20 GB）或 fp8 版本。

**采样参数（已验证）**：
```
steps 28 / cfg 4.0 / sampler euler / scheduler simple / denoise 1.0
分辨率 1280x1707（竖图）
```
