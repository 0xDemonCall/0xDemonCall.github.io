---
title: "无侵入式 EDR 内省笔记：观测用户态导出表与检测链路"
description: "在授权测试环境中以只读、无篡改方式盘点 ntdll 导出函数修补状态、已加载模块与常见遥测面，建立清晰的基线认知。"
date: 2026-10-26
category: "Internals"
tags: ["EDR", "ntdll", "Telemetry", "BlueTeam"]
---

在做安全研究或紫队演练时，最容易犯的错误是凭经验猜测终端上部署的检测机制，而不是直接观察当前主机的真实遥测面。

设计 **iEDR** 这类轻量内省工具的出发点很直接：**不做 Hook 卸载、不修改进程内存，仅通过只读对比观察当前用户态环境到底发生了什么变化**。

## 只读检查 `ntdll.dll` 的思路

标准 Windows x64 系统中，`ntdll.dll` 里的 `Nt*` / `Zw*` 导出桩具有高度一致的机器码前缀：

```c
// 标准 x64 Syscall Stub 前 4 字节: mov r10, rcx; mov eax, <SSN>
// 4C 8B D1 B8 <ssn_lo> <ssn_hi> 00 00
static int is_standard_stub(const unsigned char *fn) {
    return fn[0] == 0x4C &&
           fn[1] == 0x8B &&
           fn[2] == 0xD1 &&
           fn[3] == 0xB8;
}
```

如果导出函数开头被改写为 `0xE9`（相对跳转）、`0xFF 0x25`（间接跳转）或其他跳转序列，就可以只读记录下：

1. 被改写的导出函数名称与 RVA
2. 跳转目标地址归属的 DLL 模块（通过遍历 `PEB->Ldr` 中的 `InLoadOrderModuleList` 定位）
3. 该目标模块的签名与路径信息

## 为什么只看用户态远远不够

在多次实验室对照中，可以看到部分现代终端代理在用户态仅保留极少量 Hook，甚至几乎不对 `ntdll.dll` 做大面积修补。但这并不意味着缺少检测，核心采集点往往下沉到了：

- **内核回调**：`PsSetCreateProcessNotifyRoutineEx`、`PsSetCreateThreadNotifyRoutine`、`PsSetLoadImageNotifyRoutine`、`ObRegisterCallbacks`。
- **ETW Provider**：包括 `Microsoft-Windows-Threat-Intelligence`、DNS Client、PowerShell 与 .NET Runtime 遥测。
- **文件系统微过滤驱动（Minifilter）**：用于监控关键目录写入、可执行文件落地与可疑脚本流。

## 实验基线记录建议

在紫队验证阶段，建议先导出三份基线快照再开展任何测试用例：

1. 关键 `Nt*` 导出函数的只读入口字节对照表。
2. 当前测试进程加载的所有非微软签名 DLL 清单。
3. 目标主机已启用的内核回调、Sysmon 配置与 SIEM/EDR 采集延迟。

有了基线，后续无论分析误报还是漏报，都能把问题精准定位到“未采集”“规则未命中”还是“告警被策略抑制”。
