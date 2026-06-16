export interface TimelineItem {
  date: string; // "2025-10 至 2026-3" 或 "2025-08"（单日期/日期段都支持）
  title: string;
  description: string;
}

// 按倒序写，最新经历放在最前
export const timeline: TimelineItem[] = [
  {
    date: "2026-06",
    title: "成图大赛省赛 · 二等奖",
    description: "电子类赛道，晋级国赛，7 月备战。",
  },
  {
    date: "2026-05",
    title: "智控大赛迷宫鼠 · 第三名",
    description: "STM32 迷宫求解小车，校内赛初级组小车组完赛制竞速。",
  },
  {
    date: "2026-04 至 2026-05",
    title: "电赛校内赛 — 可编程直流电子负载",
    description: "STM32G474 + OPA2277 精密恒流源 0-500mA + SEPIC 可编程辅助电源。",
  },
  {
    date: "2025-09 至 2026-04",
    title: "机甲杯 2026 — 第四名 + 电硬最佳开源奖",
    description: "队内唯一全栈电控负责人，独立交付整车电控全链路，全程零硬件故障。",
  },
  {
    date: "2025-10 至 2026-04",
    title: "机械结构设计大赛 — 挑战组第一名",
    description: "负压吸附墙面行走小车全套电控系统设计。",
  },
  {
    date: "2025-10 至 2026-09",
    title: "国家级大创 — 核心成员",
    description: "负责项目全链路硬件设计：系统架构、器件选型、PCB 设计与调试。",
  },
];
