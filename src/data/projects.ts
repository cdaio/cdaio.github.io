// 卡片上的一个链接（GitHub / Demo / Bilibili / 文档 等）
export interface CardLink {
  text: string; // 链接文案，如 "GitHub" / "查看详情"
  href: string;
  icon: string; // Font Awesome 类名，如 "fab fa-github" / "fa-solid fa-book"
}

// Projects 与 Documents 共用的卡片结构
export interface CardItem {
  title: string;
  description: string;
  cover?: string; // 可选封面图，放 public/images/ 下，如 "/images/xxx-cover.png"
  tags?: string[]; // 技术标签
  links: CardLink[]; // 一张卡可有多个链接，无公开仓库时留空数组
}

export const projects: CardItem[] = [
  {
    title: "机甲杯 2026 — 全栈电控整车",
    description:
      "4 轮麦轮底盘 + 六自由度机械臂 + 自定义控制器 + FPV 图传。作为队内唯一全栈电控负责人，独立完成整车控制架构规划、电源设计、PCB Layout 与全部嵌入式软件（PID 闭环、电流 ADC 采样、SPI 波形显示），全程零硬件故障。全校第四名，赛后斩获电硬最佳开源奖。",
    tags: ["STM32F407", "PID", "CAN", "BUCK 10A", "PCB"],
    links: [
      { text: "主控板", href: "https://github.com/cdaio/robot-master-control-board", icon: "fab fa-github" },
      { text: "遥控器", href: "https://github.com/cdaio/robot-remote-controller", icon: "fab fa-github" },
    ],
  },
  {
    title: "明石杯 — 4 通道高精度压电采集板",
    description:
      "基于 ESP32-S3 + ADS1256（24 位 ΔΣ ADC）的高精度模拟采集板。CA3140 电荷放大 + LM2904 电压放大构成 4 通道对称模拟前端，每通道独立增益/偏置调节；TPS54560 Buck + SGM3204 电荷泵负压 + REF5025 精密基准（2ppm/°C）的完整电源架构，USB-C 直连下载。",
    tags: ["ESP32-S3", "ADS1256", "电荷放大", "精密基准", "PCB"],
    links: [
      { text: "GitHub", href: "https://github.com/cdaio/esp32s3-data-acquisition", icon: "fab fa-github" },
    ],
  },
  {
    title: "迷宫鼠 — 智控大赛小车组第三名",
    description:
      "STM32 迷宫求解小车，完赛制竞速。攻克 5mm 薄壁检测、连续转弯墙面丢失、电池电压下降导致转弯不一致等难点，鲁棒循线 + 精确转弯控制，校内赛初级组小车组第三名。",
    tags: ["STM32", "循线", "编码器", "PID"],
    links: [
      { text: "GitHub", href: "https://github.com/cdaio/maze-solving-mouse", icon: "fab fa-github" },
    ],
  },
  {
    title: "可编程直流电子负载（电赛）",
    description:
      "STM32G474 + OPA2277（失调 10μV）精密恒流源，DAC 闭环控制 0-500mA；集成 XL6019 SEPIC 可编程辅助电源（5A 驱动）；INA240 高边电流检测 + 电阻分压电压检测，旋转编码器 + 双路 UART 人机交互。",
    tags: ["STM32G474", "精密恒流", "SEPIC", "INA240"],
    links: [],
  },
  {
    title: "负压吸附墙面行走小车（机械结构大赛第一名）",
    description:
      "独立设计全套电控：底盘电机 + 负压风扇三路独立驱动，红外遥控复合动作控制（前进/后退/转向/吸附/释放），从原理图到 PCB 全流程自主完成。院级挑战组第一名。",
    tags: ["STM32", "红外遥控", "电机驱动"],
    links: [],
  },
];
