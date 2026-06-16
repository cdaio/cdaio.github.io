export interface SkillGroup {
  category: string; // 分类名，如 "嵌入式开发"
  items: string[]; // 该类下的技能项
}

export const skills: SkillGroup[] = [
  { category: "硬件设计", items: ["BUCK 电源 (10A)", "PCB Layout", "立创 EDA", "Altium Designer", "信号完整性"] },
  { category: "嵌入式开发", items: ["STM32 (HAL/CubeMX)", "ESP32-S3", "PlatformIO", "C/C++"] },
  { category: "模拟与电源", items: ["电荷放大前端", "ADS1256 24bit ADC", "精密恒流源", "SEPIC/BUCK 拓扑"] },
  { category: "通信与控制", items: ["UART/SPI/I2C/CAN", "PID 闭环", "ADC 采样与处理"] },
  { category: "软件与上位机", items: ["Python", "PyQt", "Git", "VSCode"] },
];
