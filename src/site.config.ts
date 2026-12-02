export interface ResearchProject {
  name: string;
  lang: string;
  area: string;
  summary: string;
  url: string;
}

export const SITE = {
  title: '0xDemonCall',
  author: 'Demon',
  handle: '0xDemonCall',
  url: 'https://0xDemonCall.github.io',
  github: 'https://github.com/0xDemonCall',
  description:
    'Offensive security research, Windows internals, evasion engineering, and red team tooling notes by 0xDemonCall.',
  tagline: 'Windows 底层对抗、免杀工程、EDR 内省与红队工具研究笔记。',
  email: '138378413+0xDemonCall@users.noreply.github.com',
} as const;

export const NAV_ITEMS = [
  { label: 'Writeups', href: '/writeups' },
  { label: 'Research', href: '/research' },
  { label: 'About', href: '/about' },
] as const;

export const RESEARCH_PROJECTS: ResearchProject[] = [
  {
    name: 'SyscallRevenant',
    lang: 'C',
    area: 'Evasion',
    summary: '基于 Indirect Syscalls 与 Syscall Tampering 的干净系统调用框架，降低用户态 Hook 与调用栈异常暴露。',
    url: 'https://github.com/0xDemonCall/SyscallRevenant',
  },
  {
    name: 'x64dbg-mcp-server',
    lang: 'Zig',
    area: 'Tooling',
    summary: '零依赖、单二进制的原生 x64dbg MCP 服务端插件，通过 HTTP 暴露断点、内存读写与寄存器控制能力。',
    url: 'https://github.com/0xDemonCall/x64dbg-mcp-server',
  },
  {
    name: 'iEDR',
    lang: 'C++',
    area: 'Internals',
    summary: '轻量、无侵入式 EDR 内省工具，用于观测终端检测组件在用户态与内核回调侧的观测面。',
    url: 'https://github.com/0xDemonCall/iEDR',
  },
  {
    name: 'bypass_ppl',
    lang: 'Win32',
    area: 'Internals',
    summary: 'SYSTEM 上下文下的 Protected Process Light (PPL) 绕过机制研究与实验验证。',
    url: 'https://github.com/0xDemonCall/bypass_ppl',
  },
  {
    name: 'CouchPotato',
    lang: 'C',
    area: 'PrivEsc',
    summary: '面向 Windows 本地服务权限到 SYSTEM 提权链路的 Potato 变体实现与研究。',
    url: 'https://github.com/0xDemonCall/CouchPotato',
  },
  {
    name: 'artex-ymh',
    lang: 'Go',
    area: 'RedTeam',
    summary: '面向外网突破与内网纵深协同场景的渗透平台二次开发分支。',
    url: 'https://github.com/0xDemonCall/artex-ymh',
  },
];
