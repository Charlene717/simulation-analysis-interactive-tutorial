# Simulation Systems & Data Analysis Interactive Tutorial

**🌐 Live demo / 線上瀏覽**: <https://charlene717.github.io/simulation-analysis-interactive-tutorial/>

## 模擬系統與數據分析互動式教程

一份雙語 (zh-Hant / en) 互動式教學，涵蓋從機率分佈與 Monte Carlo，到 ODE/隨機系統生物學，再到單細胞 / 空間 / 多體學模擬與 benchmark 評估的完整流程。

## 三個資料夾（仿 scRNA-seq 教程結構）

```
Simulation_and_Analysis/
├── simulation-analysis-interactive-tutorial-main/   ← 主教學頁（本目錄）
│   ├── index.html                                   ← 主頁 / hub
│   ├── introduction.html ~ case-studies.html        ← 13 章
│   ├── styles.css, i18n.js
│   └── quiz.html / references.html                  ← 自動轉址到新位置
├── simulation-quiz/                                 ← 獨立考題系統
│   ├── index.html  (多使用者 / 練習-考試雙模式 / 錯題 / JSON I-O)
│   ├── data.js     (~130 題、5 個 subject、13 個 chapter)
│   └── i18n.js
└── references/                                      ← 獨立文獻頁
    └── index.html  (按章節分類、DOI/PMID/GitHub、含疑義注記)
```

## 章節結構

| # | 主題 | 檔案 |
|---|------|------|
| 1 | 模擬導論 Introduction to Simulation | `introduction.html` |
| 2 | 隨機數與機率分布 Random Numbers & Distributions | `random-numbers.html` |
| 3 | Monte Carlo 方法 | `monte-carlo.html` |
| 4 | Bootstrap 與重抽樣 | `bootstrap.html` |
| 5 | 檢定力與樣本數 Power Analysis | `power-analysis.html` |
| 6 | ODE 動力學模型 | `ode-dynamics.html` |
| 7 | Gillespie 隨機模擬 | `gillespie.html` |
| 8 | 基因調控網路 與 Boolean Networks | `grn-boolean.html` |
| 9 | scRNA-seq 數據模擬 (Splatter / scDesign / SymSim) | `scrna-simulation.html` |
| 10 | 軌跡與發育模擬 (dyngen / PROSSTT) | `trajectory-simulation.html` |
| 11 | 空間 / 多體學模擬 (SRTsim / scMultiSim) | `spatial-multiomics-sim.html` |
| 12 | Benchmark 設計與評估 | `benchmark.html` |
| 13 | 案例研究 Case Studies | `case-studies.html` |

## 互動式考題系統 (simulation-quiz/)

完整移植 scrna-quiz 的功能：

- **多使用者管理**：localStorage 隔離，多人共用一台電腦不衝突
- **練習模式**：每題即時顯示對錯、解析
- **考試模式**：作答中無反饋，最後一次性交卷查看成績與每題對錯
- **錯題複習** / **標記題複習** / **隨機練習** 三種特殊作答路徑
- **JSON 匯入/匯出**：跨裝置同步進度
- **HTML 成績單**：自動生成可列印的成績單
- **HTML 錯題講義**：僅含錯題與解析的離線複習教材
- **章節順序切換**：每章可隨機洗牌
- **130 題** 涵蓋 13 章（每章 10 題），中英雙語

localStorage 鍵：`simquiz_progress_v1`、`simquiz_marks_v1`、`simquiz_exam_v1`、`simquiz_shuffle_v1`、`simquiz_profiles_v1`、`simquiz_active_v1`；語言鍵 `simanalysis_lang` 與主教學共用。

## 參考文獻系統 (references/)

按章節分類整理 70+ 篇核心論文：

- 每篇含 **作者 · 標題 · 期刊 · DOI** 與 GitHub / Bioconductor / 官方文件連結
- 標籤分類：📄 Paper、📘 Doc、⭐ Best Practice、📊 Benchmark、🗄️ Database、📚 Book
- 文末「⚠️ 引用注意與疑義」標註未直接驗證的 DOI 字串
- 頁內目錄錨點可快速跳轉到任一章

## 設計

- 沿用 scRNA-seq Interactive Tutorial 的排版骨架
- 配色：深靛紫 (#4f3b8b) + 琥珀 (#d4a03c)，呼應模擬/機率主題
- 互動：Chart.js 4 即時圖表 + 滑桿、Monte Carlo 動畫、ODE/Gillespie 模擬器、決策樹
- 程式碼範例：R (Bioconductor: splatter, muscat, BoolNet, deSolve) 與 Python (scanpy, scDesign3 via reticulate, NumPy/SciPy, scvi-tools)

## 部署

直接以靜態檔開啟 `index.html` 即可瀏覽。所有依賴透過 CDN 載入 (Chart.js)。
