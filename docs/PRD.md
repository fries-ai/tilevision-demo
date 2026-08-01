# Product Requirements Document (PRD)

## Product Vision

說明產品的長期願景與最終目標。

## Target Users

描述目標使用者族群與他們的需求。

## Problem Statement

說明此專案要解決的核心問題。

## Core Features

列出本專案第一版的核心功能與必要能力。
- 展示固定客廳空間（僅一個場景、不可選擇其他空間）。
- 提供四款固定磁磚選項：大理石白、洞石米、灰水泥、深灰岩。
- 預設選中第一款磁磚，但初始畫面仍顯示原始客廳影像。
- 生成預覽按鈕觸發約 1.8 秒 Loading 狀態。
- Loading 期間禁用磁磚切換與生成按鈕，並防止重複觸發。 
- 生成結果後根據所選磁磚切換對應 `results` 圖片。 
- 顯示目前磁磚名稱與「模擬預覽」。
- 提供重新選擇功能，按鈕文字為「換一款磁磚」。
- 提供 Before/After 比較滑桿，支援滑鼠、觸控與鍵盤操作。

## Use Cases

描述主要使用情境與典型操作流程。
- 使用者進入 Demo，看到固定客廳與四款磁磚選項。
- 使用者預設已選中第一款磁磚，但最初畫面仍顯示原始客廳。
- 使用者點選其他磁磚後，按下「生成預覽」。
- 系統顯示約 1.8 秒 Loading，期間禁用互動並以 aria-live 通知狀態。
- 預覽完成後顯示當前磁磚的結果圖與 Before/After 比較。
- 使用者可透過「換一款磁磚」返回選擇階段。

## Constraints

描述目前 Demo 的限制，例如：
- 固定客廳場景，不提供空間選擇功能。  
- 預設選中第一款磁磚，但需按下「生成預覽」才顯示結果。  
- Loading 時間固定為約 1.8 秒。  
- No backend。  
- No AI processing。  
- No database。  
- Single-page prototype。  
- 使用 WebP 圖片資源。
- Before 圖共用 `public/images/spaces/living-room-before.webp`，不得建立重複 Before 圖。  
- 資料結構僅包含磁磚名稱、圖片路徑與替代文字。

## Non-functional Requirements

定義可維護性、擴充性、安全性等非功能性需求。

## Out of Scope

列出第一版禁止加入的功能或內容，避免範圍擴大：
- 不包含完整 SaaS 多租戶管理功能。  
- 不包含線上金流或訂閱結算。  
- 不包含正式上線的多語言本地化支援。  
- 不包含高可用性分散式系統架構。  
- 不包含專業級 AI 模型訓練或自建模型服務。

## Success Criteria

使用可驗收標準來衡量第一版成效：
- 核心功能可在本地環境成功執行且不發生致命錯誤。  
- 所有主要使用流程可完成一次端到端驗證。  
- 專案功能在 Demo 測試中通過至少 3 個驗收案例。  
- 變更遵循 `CLAUDE.md` 規則，並由 Reviewer 確認。  
- 所有新增程式碼經過 Review 並確認未影響既有核心任務。

## Roadmap / Milestones

簡要規劃第一版與未來擴充階段。  

- Demo 版本完成核心功能驗證。  
- 下一階段擴充成 SaaS 時，補充多租戶與可觀測性需求。  
