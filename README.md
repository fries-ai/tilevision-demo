# TileVision Demo

## Overview

本專案為一個單頁互動磁磚模擬預覽 Demo，展示固定客廳空間中四款磁磚的效果預覽。此 Demo 採用靜態 Next.js 方式呈現，無後端、無資料庫、無 AI 運算。

## Current Status

記錄目前開發階段，例如：
- 概念驗證階段
- Demo 開發階段
- 技術驗證完成

## Project Goal

建立一個可互動的磁磚預覽體驗，讓使用者能夠選擇四款固定磁磚、生成預覽並比較 Before/After 效果。

## Target Users

說明目標使用者或客戶類型。

## Project Structure

專案主要架構為單頁式 Next.js Demo，包含以下元件：
- `HeroSection`
- `HowItWorksSection`
- `TileDemo`
- `BeforeAfterSlider`
- `Footer`

靜態圖片資源集中於：
- `public/images/spaces/`
- `public/images/tiles/`
- `public/images/results/`

資料結構集中於 `data/demo-data.ts`，僅包含磁磚名稱、圖片路徑與替代文字。

## Documents

提供專案文件導航：
- `CLAUDE.md`：Claude 必須遵守的專案規則
- `docs/PRD.md`：產品需求文件與驗收標準

## How We Work

本專案採用 Claude Code 協作流程，保留 Prototype 標示，禁止錯誤描述為正式 AI 串接。全站樣式以 `app/globals.css` 和 Tailwind CSS 處理，元件樣式優先採用 Tailwind。