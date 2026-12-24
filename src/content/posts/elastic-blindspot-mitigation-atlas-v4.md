---
title: "攻击方战术技术、Elastic 补盲与开源工具特征全景图谱 v4.0"
description: "12 阶段 MITRE ATT&CK 攻防全景交互图谱：整合 69 项核心战术技术（含 49 项 Elastic 重点补盲）、91 款开源工具特征与 6 条实战攻击链沙盘。"
date: 2026-12-24
updated: 2026-12-24
category: "Evasion"
tags: ["Elastic", "EDR", "ATT&CK", "Detection", "RedTeam"]
draft: false
---

本文发布 **攻击方战术技术、Elastic 补盲与开源工具特征全景图谱 v4.0（12 阶段全量整合版）** 的完整交互式版本。图谱面向红蓝对抗与检测工程实践，将攻击链路、防御观测盲区与开源工具落点整合在同一套可检索、可下钻的视图中。

## 交互式全景图谱

建议点击右上角 **新窗口全屏打开** 获得完整的拓扑拖拽、缩放与检索体验，也可直接在下方嵌入窗口中切换视图或点击工具栏的全屏按钮。

<div style="margin: 20px 0 28px; border: 1px solid #26262a; border-radius: 10px; overflow: hidden; background: #090d16;">
  <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; padding: 10px 14px; background: #111318; border-bottom: 1px solid #26262a; font-size: 0.875rem;">
    <span style="color: #d4d4d8; font-weight: 500;">Elastic 补盲与攻防特征全景图谱 v4.0（独立交互版）</span>
    <a href="/interactive/elastic-v4-0-12.html" target="_blank" rel="noopener noreferrer" style="display: inline-flex; align-items: center; gap: 6px; padding: 4px 12px; border-radius: 6px; background: rgba(56, 189, 248, 0.14); border: 1px solid rgba(56, 189, 248, 0.45); color: #38bdf8; text-decoration: none; font-weight: 600;">
      新窗口全屏打开 ↗
    </a>
  </div>
  <iframe
    src="/interactive/elastic-v4-0-12.html"
    title="攻击方战术技术、Elastic 补盲与开源工具特征全景图谱 v4.0（12阶段全量整合版）"
    style="width: 100%; height: 78vh; min-height: 680px; border: 0; display: block; background: #090d16;"
    loading="lazy"
    allowfullscreen
  ></iframe>
</div>

## 图谱核心模块

- **5 级交互拓扑树**：支持按战术阶段、技术分组、细粒度技术点到开源工具逐级展开与搜索高亮，并支持全屏画布操作。
- **12 阶段全景矩阵**：完整覆盖从 `TA0043` 侦察与踩点、`TA0001` 初始访问、`TA0002` 执行、`TA0003` 持久化、`TA0004` 权限提升、`TA0005` 防御规避、`TA0006` 凭据窃取、`TA0007` 内网发现、`TA0008` 横向移动、`TA0009` 收集与归档、`TA0011` 命令与控制，到 `TA0010 & TA0040` 窃取与影响破坏的全部阶段。
- **Elastic 补盲标注**：在 21 个技术分组、69 项核心技术节点中，重点标出 **49 项 Elastic 检测补盲点**，附带攻击机理、检测思路与所需遥测数据源。
- **开源工具特征库**：收录 **91 款** 常见红队与后渗透开源工具（涵盖土豆提权家族等核心工具链），映射至对应技术节点并梳理关键检测特征。
- **实战攻击链沙盘与反 EDR 对抗总览**：内置 6 条典型端到端攻击链（现代勒索全链条、无文件 APT 与云 API 驻留、AD 域控协议层接管、反 EDR 专项致盲、Linux/云原生入侵、视野外与反向打击 EDR 高阶对抗如 BYOVM / TOCTOU / SafeBoot）及分层补盲对照。
