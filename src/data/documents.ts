import type { CardItem } from "./projects";

export const documents: CardItem[] = [
  {
    title: "7 块 PCB 硬件设计成果集",
    description:
      "大一阶段独立交付的工业级板卡：4 套 BUCK 开关电源（LM25149 / LM3150 / TPS54560 / TPS40057）、DRV8870 电机驱动板、STM32F407ZGT6 主控板、ESP32-S3 高精度采集板。覆盖需求定义 → 原理图 → Layout → 焊接 → 调试全链路。",
    tags: ["PCB", "BUCK", "电源", "全链路"],
    links: [
      { text: "GitHub 主页", href: "https://github.com/cdaio", icon: "fab fa-github" },
    ],
  },
  {
    title: "机甲杯开源分享 — 电硬最佳开源奖",
    description:
      "机甲杯 2026 赛后开源分享会，以整车电控全链路设计获电硬最佳开源奖，涵盖控制架构、电源设计、PCB 与嵌入式软件的完整复盘。",
    tags: ["开源", "复盘", "电控全栈"],
    links: [
      { text: "GitHub 主页", href: "https://github.com/cdaio", icon: "fab fa-github" },
    ],
  },
];
