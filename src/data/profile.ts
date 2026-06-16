export interface Profile {
  name: string;
  avatar: string; // 放 public/ 下的路径，例如 "/avatar.svg" 或 "/avatar.jpg"
  headline: string; // 首屏大标题里展示的名字
  bio: string[]; // 自我介绍，每行一个数组元素
  email: string;
  github?: string;
  bilibili?: string;
  qq?: string;
}

export const profile: Profile = {
  name: "陈润彬",
  avatar: "/avatar.svg",
  headline: "陈润彬 · Chen Runbin",
  bio: [
    "华南理工大学 · 过程装备与控制工程 · 大一",
    "全栈电控负责人 — 硬件全链路 + 嵌入式软件 + 控制算法",
    "独立交付 7 块工业级 PCB：BUCK 电源、电机驱动、STM32 主控板、精密采集板",
    "机甲杯全校第四名 · 电硬最佳开源奖 · 机械结构设计大赛第一名",
  ],
  email: "2497498354@qq.com",
  github: "https://github.com/cdaio",
  qq: "2497498354",
};
