# 本地部署与环境（2026-10-17）

## A · IP-Adapter（锁脸）✅ 已装好

**装在哪**：`E:\sd-webui`（A1111）

**装了这些**：
- 扩展 `sd-webui-controlnet`（git clone，含 IP-Adapter 支持）；
- `E:\sd-webui\models\ipadapter\ip-adapter_sdxl.safetensors`（670 MB）；
- `E:\sd-webui\models\ipadapter\CLIP-ViT-H-14.safetensors`（2411 MB，图像编码器）。

**验证**：`GET /controlnet/model_list` 返回
```
CLIP-ViT-H-14 [47a4565a], ip-adapter_sdxl [af81326a]
```
两个模型都被 ControlNet 识别到了。

**踩过的坑**：`E:\dsh-sd\run-webui.bat` 里设了 `HTTP_PROXY=http://127.0.0.1:7890`，而那个代理**没有运行** → 启动时报 `ProxyError` → `Couldn't install requirements` → **WebUI 起不来**。
**修复**：删掉脚本里两行代理设置（备份为 `run-webui.bat.bak-proxy`）。**依赖早已装好，根本不需要代理。**

## D · Qwen-Image（本地部署）✅ 环境就绪

**装在哪**：`E:\ComfyUI-app`（独立环境）

**环境**：
- 独立 venv `E:\comfy-venv`（**没有动训练的 `E:\lora-venv`**）；
- `torch 2.11.0+cu128`，`cuda True`，CUDA 12.8 ✅（5070 Ti 是 Blackwell sm_120，**必须 cu128**）；
- GGUF 加载节点 `ComfyUI-GGUF` 已装。

**模型（全在 `E:\ComfyUI-app\models\`）**：

| 文件 | 大小 | 位置 |
| --- | --- | --- |
| `qwen-image-Q4_K_M.gguf` | 12460 MB | `diffusion_models/` |
| `qwen_2.5_vl_7b_fp8_scaled.safetensors` | 8950 MB | `text_encoders/` |
| `qwen_image_vae.safetensors` | 242 MB | `vae/` |
| `Qwen-Image-Lightning-8steps-V1.0.safetensors` | 1620 MB | `loras/` |

**启动方式**：`E:\comfy-venv\Scripts\python.exe E:\ComfyUI-app\main.py --listen 127.0.0.1 --port 8188`

**为什么走 GGUF Q4_K_M**：FP8 原生版 20.43 GB、BF16 版 40.87 GB，**都超过 16 GB 显存**。Q4_K_M（13.07 GB）是 16 GB 卡的标准打法。**别下 IQ 量化**，只走慢速回退路径。

## 下载记录

六个文件共约 26 GB，用 BITS 异步下载，**必须 `Complete-BitsTransfer` 才落盘**。全程约 20 分钟（09:38–10:00）。

## 下一步

- **A**：用 IP-Adapter 喂参考图出图，验锁脸效果；
- **D**：跑 ComfyUI 工作流（用 city96 模型卡自带的 `qwen-image_workflow.json`），验中文文字与参考图能力。
