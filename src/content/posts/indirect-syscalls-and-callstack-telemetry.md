---
title: "Indirect Syscalls 与调用栈观测边界：从用户态 Hook 到 ETW-TI"
description: "拆解 Direct Syscall 与 Indirect Syscall 在 RIP 归属与返回地址链路上的差异，以及防御侧如何结合内核回调与 ETW-TI 识别异常调用模式。"
date: 2026-11-18
category: "Evasion"
tags: ["Windows Internals", "Syscalls", "EDR", "CallStack"]
---

在 Windows 终端对抗研究中，系统调用（Syscall）一直是最常被讨论的边界之一。早期通过直接嵌入 `syscall` 指令绕过 `ntdll.dll` 用户态 Inline Hook 的思路，已经很难面对现代 EDR 对调用栈与返回地址的联合检测。

这篇笔记记录在实验环境中对比 **Direct Syscall** 与 **Indirect Syscall** 的观测差异，重点放在内存归属、调用链特征以及防御侧的信号来源。

## 为什么用户态 Hook 不再是唯一检测面

早期的 EDR 高度依赖在 `ntdll.dll` 导出函数入口写入 `jmp` 跳转指令，在进入内核之前拦截敏感参数（例如 `NtAllocateVirtualMemory`、`NtProtectVirtualMemory`、`NtCreateThreadEx`）。

然而，当研究对象跳过 `ntdll.dll` 入口、自行在私有内存页中执行 `syscall` 时，内核侧仍然可以通过以下维度观测异常：

| 观测维度 | Direct Syscall 特征 | Indirect Syscall 特征 |
| --- | --- | --- |
| `syscall` 指令所在页 | 私有未映射模块或非 `ntdll` 区段 | 位于合法映射的 `ntdll.dll` `.text` 段 |
| 用户态返回地址 | 往往直接指向无符号/未备份区域 | 若未处理外层帧，仍可能暴露调用源 |
| 内核回调与 ETW-TI | 完整触发内核侧遥测 | 同样完整触发内核侧遥测 |

> 只解决 `syscall` 指令地址归属，并不能消除 ETW Threat-Intelligence（ETW-TI）与内核对象回调产生的事件。

## Indirect Syscall 的核心结构

Indirect Syscall 的关键在于两点：动态解析目标 SSN（System Service Number），以及在合法的 `ntdll.dll` 映像内定位可复用的 `syscall; ret` 指令地址，而不是在自身代码段中直接触发陷阱门。

下面是一段仅用于说明寄存器约定的最小化 x64 汇编示意：

```asm
; 参数按 Windows x64 ABI 传入，rcx 转入 r10，eax 填入动态解析得到的 SSN
mov r10, rcx
mov eax, [rip + g_target_ssn]
jmp qword ptr [rip + g_ntdll_syscall_addr]
```

当 `jmp` 跳转至 `ntdll.dll` 内部的 `syscall; ret` 序列时：

1. CPU 进入内核态时，用户态 RIP 记录位于 `ntdll.dll` 合法映像范围内。
2. 系统调用完成后，`ret` 指令沿当前线程栈返回到调用方。

## 防御侧视角下的进一步约束

如果仅停留在跳转 `syscall` 指令本身，蓝队检测仍然可以快速定位异常：

- **调用栈回溯（Stack Walking）**：内核在敏感系统调用（如跨进程内存分配或保护属性修改）触发栈回溯时，会检查整个帧链是否落盘于已签名模块。若外层调用帧指向 `MEM_PRIVATE` 且无对应 PE 映像，依然会产生高置信度告警。
- **句柄与行为上下文**：单独一次内存分配并不足以定性，但与随后的内存属性变更为 `PAGE_EXECUTE_READ`、异常线程启动地址或跨进程句柄访问关联后，行为链依然非常清晰。
- **SSN 解析痕迹**：在内存扫描或硬件断点观测下，对 `ntdll.dll` 导出表的大范围遍历模式本身也可能成为启发式特征。

## 小结

从机制研究的角度看，Indirect Syscall 解决的是“单点用户态 Inline Hook 与 `syscall` 落点合法性”问题；而在现代检测体系下，理解 ETW-TI、内核回调与线程栈完整性约束，才是评估对抗边界和完善蓝队规则的关键。
