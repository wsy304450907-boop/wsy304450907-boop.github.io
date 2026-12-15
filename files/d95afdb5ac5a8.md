# 训练管线

## 平台

- 训练在**塔机**上跑：kohya `sd-scripts`，Python 环境 `E:\lora-venv`；
- 数据集放 `E:\lora-train\<任务名>\<N_触发词>\`，**目录名的数字 = num_repeats**；
- 输出 `E:\lora-out\`，再硬链接到 `E:\sd-webui\models\Lora\`；
- 用 `schtasks` 建一次性任务后台跑，日志落在 `E:\lora-*.log`。

## 配置模板（针对 Illustrious，2026-10-16 定）

```toml
[general]
enable_bucket = true
bucket_no_upscale = true

[model]
pretrained_model_name_or_path = "E:/sd-webui/models/Stable-diffusion/Illustrious-XL-v2.0.safetensors"

[dataset]
resolution = "1280,1280"
min_bucket_reso = 640      # ← 1280 训练必须显式给
max_bucket_reso = 1792     #   否则 kohya 直接报错退出
bucket_reso_steps = 64
train_batch_size = 1

[network]
network_dim = 16
network_alpha = 8
network_train_unet_only = false   # ← 开 text encoder，提升五官/材质语义

[optimizer]
learning_rate = 6e-5
unet_lr = 8e-5
text_encoder_lr = 4e-5

[training]
max_train_epochs = 8
mixed_precision = "bf16"
gradient_checkpointing = true
noise_offset = 0.05
min_snr_gamma = 5
```

## LoRA 清单

| 名称 | 用途 | 触发词 | 数据集 | 状态 |
| --- | --- | --- | --- | --- |
| `feiyu_earfin_v2` | 鲸鳍耳（无水印版） | `feiyu_earfin` | 32 张视频帧 | ✅ 已验收 |
| `feiyu_earfin_v3` | 同上，新底模 | 同上 | 32 张 | ✅ 已验收 |
| `feiyu_earfin_v4` | 同上，1280 重训 | 同上 | 32 张 | 🔄 训练中 |
| `feiyu_hand_v1/v2/v3` | 手部细节 | `feiyu_hand` | 63 张 Danbooru | v3 训练中 |
| `feiyu_body_v2` | 身材比例 | `feiyu_body` | 128 张全身立绘 | 🔄 训练中 |
| `detailed_feet_v1` | 脚部专项 | `detailed_feet` | 118 张 | ✅ 保留 |
| `add_detail` | 通用细节增强 | — | 社区模型 | ✅ 保留 |

**隔离区** `E:\lora-quarantine\`：`feiyu_body_v1`、`feiyu_chibi_v1`、`feiyu_fullbody_v1/v2` —— 因标注错误（`fin ears`）或构图模板污染被隔离。

## 出图配方（当前推荐）

```
底模    Illustrious-XL-v2.0
LoRA    <lora:feiyu_earfin_v3:0.9> <lora:feiyu_hand_v2:0.7>（重训完成后换 v4/v3）
采样    DPM++ 2M + Karras ／ 32 步 ／ CFG 6
尺寸    896x1216 起，Hires 1.5x → 1344x1824
Hires   R-ESRGAN 4x+ Anime6B ／ second_pass_steps 16 ／ denoising 0.45
负面    lowres, worst quality, ..., nude, naked, (fish fin ears:1.3)
```

## 脚部 LoRA v3 验收（2026-10-17）

- **`feiyu_feet_v3`**：279 张素材（旧 29 + 新 250），rank 32 / alpha 16，1280 分辨率，6 epoch，3348 步，08:51 完成（218MB）；
- **验收**：
  - **构图**：仰视踩人的透视缩短正确、腿连贯——**这一块已经稳了**；
  - **脚趾**：第 1 张约 5 个（对），第 2 张出现 6 个（多一根）——**比 v2（29 张）有进步，但未达 100%**；
- **结论**：**脚趾数量是 SDXL 的硬边界**。训练能提高命中率，难以完全消除。

**后续可选手段**：
1. 多出几张挑 seed（零成本）；
2. 降权重（0.5 → 0.3）；
3. **用 `sd_inpaint` 只重绘脚趾区域**——最省力可控。
