# CLAUDE 專案規則

## Rule Overview

本文件定義 Claude 在此專案中必須遵守的專案規則，目標是確保開發過程穩定、符合專案需求，並避免未經授權的更動。

## Required Behavior

- 任何作業前必須先確認目前任務與範圍。  
- 修改程式前必須先提出計畫，說明預期變更內容與目的。  
- 每一次執行只完成一項任務，並在完成後停止等待 Review。

## Prohibited Actions

- 不得未經確認安裝套件。  
- 不得擅自新增功能。  
- 不得修改與目前任務無關的程式。  
- 不得將 Prototype 描述成正式 AI 系統。

## Task Execution Rules

- 當接到任務時，先確認任務邊界與驗收標準。  
- 任務中若需新增或更動套件，必須先獲得明確核准。  
- 若發現任務與當前專案方向不一致，立即停止並說明。

## Review and Handoff Rules

- 每完成一項任務後，停止並等待 Review。  
- 提交前需說明已完成的變更、影響範圍和測試方式。  
- 任何程式更動都應保持最小範圍，避免引入額外風險。

## Conflict and Scope Handling

- 若發現規格衝突或需求不清楚，立即停止並說明具體衝突點。  
- 若不確定是否屬於當前任務範圍，須先提出問題並等待指示。

## Prototype Labeling Rule

- 不得將 Prototype 描述成正式 AI 系統。  
- 所有目前實作應以 Demo/Prototype 身份呈現，並明確寫出限制與假設。  
- 不得暗示已串接正式 AI 或正式後端，所有 AI 相關內容皆為 Prototype 模式。