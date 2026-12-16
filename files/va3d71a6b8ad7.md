# Session 01 · RUAO 季节性气候观测数据分析

Reading University Atmospheric Observatory (RUAO) 1918–2020 年季节平均气候数据。

## 文件夹结构

```
Session_01_ClimObs/
├── ClimObs_1918to2020.csv          原始数据（从 Blackboard 下载，未改动）
├── 01_load_data.py                 用 np.genfromtxt 加载 + 数据体检
├── 02_plot_seasonal_series.py      四季气温 / 降水时间序列 + 线性趋势
├── 03_exercise1_subsets.py         Exercise 1：三种取数方法 + 提取冬夏气温
├── 03b_exercise1_data_overview.py  Exercise 1 补充：四季气温/降水箱线图（题目未要求，额外加的）
├── 04_exercise2_summary_stats.py   Exercise 2：描述性统计表 + 偏度
├── 05_exercise3_plots.py           Exercise 3：散点图 + 直方图 + 冬夏叠加
├── 06_exercise4_relationships.py   Exercise 4：温度-降水关系 + Pearson r
├── plots/
│   ├── fig0_data_overview.png      ← 四季箱线图（03b）
│   ├── fig1_seasonal_temperature.png
│   ├── fig2_seasonal_rainfall.png
│   ├── fig3_Tbar_vs_year.png
│   ├── fig4_Tbar_histogram.png
│   ├── fig5_hist_winter_vs_summer.png
│   ├── fig5b_hist_spring_autumn.png
│   ├── fig6_Tbar_vs_RR_all.png
│   ├── fig7_Tbar_vs_RR_by_season.png
│   └── fig8_seasonal_means.png
└── README.md
```

**约定**：每做一次 session 就新建一个 `Session_XX_<主题>` 文件夹，数据、脚本、图全放里面，不混到别的 session。

## 在 Spyder 里设工作目录

两种方式，任选：

1. **菜单**：`File → Working Directory → Set`，选到 `D:\大肥鱼\学习区\Session_01_ClimObs`
2. **右上角**：工作目录下拉框直接输入/浏览上面这个路径

设好后，`01_load_data.py` 按 `F5` 就能跑。脚本里用 `os.path.dirname(os.path.abspath(__file__))` 定位数据文件，所以**即使工作目录没设对，也能找到数据**——但作业要求还是建议设对。

## 数据说明

| 列名 | 含义 | 单位 |
| --- | --- | --- |
| `Season` | 季节编号：0=DJF 冬，1=MAM 春，2=JJA 夏，3=SON 秋 | — |
| `Season_yr` | 年份。DJF 取 Jan/Feb 所在年（所以 DJF 记在 1919 表示 1918/19 年冬天） | — |
| `Tbar` | 季节平均气温 | °C |
| `RR` | 季节平均降水 | mm/day |

**数据体检结果**（`01_load_data.py` 输出）：

- 411 行 × 4 列，dtype = float64，**无缺测值**
- 年份范围 1918–2020
- DJF 102 条（1919–2020），MAM / JJA / SON 各 103 条（1918–2020）
- 1918 年没有 DJF，因为那需要 1917 年 12 月的数据，正常
- 气温 −0.00 ~ 18.63 °C，平均 10.40 °C
- 降水 0.37 ~ 4.16 mm/day，平均 1.78 mm/day

四季基准统计：

| 季节 | 条数 | 气温均值 (°C) | 降水均值 (mm/day) |
| --- | --- | --- | --- |
| DJF 冬 | 102 | 4.72 | 1.86 |
| MAM 春 | 103 | 9.39 | 1.51 |
| JJA 夏 | 103 | 16.53 | 1.70 |
| SON 秋 | 103 | 10.90 | 2.06 |

## 初步结果（`02_plot_seasonal_series.py`）

线性趋势（最小二乘拟合，单位 /10 年）：

| 季节 | 气温趋势 (°C/10yr) | 降水趋势 (mm/day/10yr) |
| --- | --- | --- |
| DJF | **+0.097** | +0.011 |
| MAM | **+0.061** | −0.010 |
| JJA | **+0.067** | −0.013 |
| SON | **+0.119** | +0.000 |

读法：四季气温全部上升，**秋季（SON）升温最快**，春季最慢；降水四个季节都基本没有长期趋势，年际波动远大于趋势本身。

## Exercise 2 结果（`04_exercise2_summary_stats.py`）

| 统计量 | Tbar | RR |
| --- | --- | --- |
| Mean | 10.4002 | 1.7811 |
| Median | 10.2300 | 1.7300 |
| Std | 4.3301 | 0.6485 |
| Min | 0.0000 | 0.3700 |
| Max | 18.6300 | 4.1600 |
| Range | 18.6300 | 3.7900 |
| Q1 | 7.5600 | 1.3400 |
| Q3 | 14.1350 | 2.2100 |
| IQR | 6.5750 | 0.8700 |
| **Skewness** | **+0.1016** | **+0.3952** |

单位：Tbar = °C，RR = mm/day。Std 用 `np.std` 默认的 ddof=0。

**结论**：

- **RR 的偏度更大**（+0.395 vs +0.102），**右偏**（正偏）：绝大多数值挤在 1~2.2 mm/day，少数特别湿的季节把右尾拉到 4.16，均值（1.781）被拽到中位数（1.730）右边。
- **Tbar 几乎对称**（+0.10），但**它不是单峰分布** —— 这是四季数据混在一起的结果（冬 4.7 / 春 9.4 / 夏 16.5 / 秋 10.9 °C），实际是多峰的，偏度接近 0 是因为四季各自的偏斜互相抵消了。拆开看：DJF −0.641、MAM −0.055、JJA +0.210、SON −0.257。
- 两者都符合预期：降水有下限 0、上不封顶，天然右偏；气温混合四季后趋近对称。
- 另注：Tbar 的最小值 = **0.00 °C**，出现在 **1963 年 DJF**（英国有记录以来最冷的冬天之一）。

## Exercise 3 结果（`05_exercise3_plots.py`）

| 图 | 文件 | 说明 |
| --- | --- | --- |
| 气温 vs 年份散点 | `plots/fig3_Tbar_vs_year.png` | 整体趋势 +0.078 °C/10yr |
| Tbar 直方图 | `plots/fig4_Tbar_histogram.png` | 1 °C 一档，20 个 bin |
| 冬夏叠加 | `plots/fig5_hist_winter_vs_summer.png` | 验证"三峰=四季"的假设 |
| 春秋叠加 | `plots/fig5b_hist_spring_autumn.png` | 补充：中间峰由春秋拼成 |

**直方图形状**：三个峰，分别在约 **5 °C**、**10 °C**、**16.5 °C**。

**为什么会长这样**：数据是四季混在一起的 —— 低峰是冬季（DJF 均值 4.72），高峰是夏季（JJA 16.53），中间那个峰是春秋两季叠出来的（MAM 9.39 + SON 10.90，靠得很近所以看起来像一个宽峰）。冬夏叠加图（fig5）里两组完全不重叠，假设成立。

**bin 的选择**：数据跨度 0~18.6 °C，411 个样本，√411 ≈ 20，所以取 1 °C 一档（20 个 bin）刚好，太细会碎、太粗会糊掉三个峰。

## Exercise 4 结果（`06_exercise4_relationships.py`）

| 子集 | n | Pearson r | 关系 |
| --- | --- | --- | --- |
| 全部季节 | 411 | **−0.064** | 几乎无关 |
| 冬季 DJF | 102 | **+0.320** | 正相关 |
| 春季 MAM | 103 | −0.302 | 负相关 |
| 夏季 JJA | 103 | **−0.553** | 强负相关 |
| 秋季 SON | 103 | −0.018 | 几乎无关 |
| 仅季节均值（4 点） | 4 | −0.152 | 组间偏负 |

**这是教科书级的 Simpson's paradox**：

- 把四季混在一起算，r = −0.064，看起来"温度和降水没关系"；
- 一分季节，冬天变成 **+0.320**（越冷越湿），夏天变成 **−0.553**（越热越干）；
- 组内关系方向不一致、还和组间（季节平均）的负相关互相抵消，合并后就被抹平了。**混杂变量（confounder）是季节本身。**

**气象学解释**：

- **冬季**：冷冬往往对应北大西洋涛动（NAO）负位相 / 阻塞形势，西风带偏南、水汽从大西洋源源不断输过来 → 湿冷，所以冷 = 湿，正相关。
- **夏季**：热夏通常是高压脊控制、下沉气流、少对流 → 晴热少雨，所以热 = 干，强负相关。
- **春秋**：过渡季节，信号弱（春 −0.30、秋 ≈0）。

## 数据来源

- 课程 Blackboard 提供的 `ClimObs_1918to2020.csv`
- 原始日观测可在 RUAO 下载：<https://metdata.reading.ac.uk/cgi-bin/climate_extract.cgi>
