import actRlMarkdown from '../../ACT+RL_project_summary.md?raw'
import type { Localized } from '../i18n'

export type ProjectLink = {
  label: Localized
  href: string
}

export type Project = {
  title: Localized
  /** Short label rendered on the generated thumbnail. */
  thumb: string
  /** Accent hue (0-360) used by the generated thumbnail. */
  hue: number
  /** Looping demo video shown instead of the generated thumbnail. */
  video?: {
    src: string
    poster: string
  }
  /** Still demo image shown instead of the generated thumbnail, when there is no video. */
  cover?: {
    src: string
    width: number
    height: number
    alt: Localized
  }
  tagline: Localized
  abstract?: Localized
  tech: string[]
  links: ProjectLink[]
  /** Shown when code cannot be public (research / internal work). */
  note?: Localized
  /** Kept in this file but left off the page. Flip back to show it again. */
  hidden?: boolean
}

// The source note contains a single Markdown heading followed by plain text.
const [actRlTitle, ...actRlBody] = actRlMarkdown.trim().replace(/^# /, '').split(/\r?\n/)
const actRlVideo = './videos/act-rl.mp4'

/** Every project ever listed, including the hidden ones. */
export const allProjects: Project[] = [
  {
    title: {
      en: actRlTitle,
      zh: 'SO-ARM101: ACT + RL · 机械臂抓空后的自主恢复',
    },
    thumb: 'ACT + RL',
    hue: 170,
    video: {
      src: actRlVideo,
      poster: './videos/act-rl-poster.jpg',
    },
    tagline: {
      en: 'After missing the cube, the arm realigns and tries again. Across 216 held-out scenes, drop-free recovery rose from 61.0% to 65.0% with a learned pause before lifting. A fixed pause yielded 65.1%.',
      zh: '机械臂抓空后会重新对准方块，再抓一次。在 216 个仿真测试场景中，模型自主选择抬升时机后，无掉落恢复率从 61.0% 升至 65.0%。固定等待时为 65.1%。',
    },
    abstract: {
      en: actRlBody.join('\n').trim(),
      zh: '如果只看过成功的示范，机械臂即使抓空了，也可能照常把空夹爪移到托盘上方。我们在 MuJoCo 中保持 ACT（Action Chunking with Transformers）策略的参数不变，研究能否用残差强化学习让机械臂在抓空后自主重试。系统将夹爪的实际闭合程度与上一条指令对比，判断是否抓空。一旦抓空，视觉控制器就会重新张开夹爪，对准方块。我们用近端策略优化（PPO）训练残差策略，让它在限定范围内微调横向位置，也可以将抬升动作推迟 0.8 秒。训练时，方块中途未掉落且成功放入托盘可获得奖励，掉落和急停则受到惩罚。在 216 个未参与训练的抓空场景中，由模型决定是否等待，重试后成功放置且中途未掉落的比例从 61.0% 提高到 65.0%。固定等待时，这一比例为 65.1%。即使第二次抓取成功，搬运仍是难点。',
    },
    tech: ['MuJoCo', 'ACT', 'PPO', 'Residual RL'],
    links: [
      {
        label: { en: 'demo', zh: '演示视频' },
        href: actRlVideo,
      },
    ],
    note: {
      en: 'Aug 2026 – present',
      zh: '2026 年 8 月至今',
    },
  },
  {
    title: {
      en: 'SO-ARM101: Robot Learning from Teleoperation to VLA Fine-Tuning',
      zh: 'SO-ARM101 · 从遥操作到 VLA 微调',
    },
    thumb: 'SO-ARM101 · VLA',
    hue: 288,
    video: {
      src: './videos/so-arm101.mp4',
      poster: './videos/so-arm101-poster.jpg',
    },
    tagline: {
      en: 'A personal research project building the full robot-learning loop on a real SO-ARM101 arm: teleoperated data collection, imitation learning, VLA fine-tuning, and RL on hardware.',
      zh: '一项个人研究，尝试在真实的 SO-ARM101 机械臂上跑通完整的机器人学习流程，涵盖遥操作数据采集、模仿学习、VLA 微调与真机强化学习。',
    },
    tech: [
      'LeRobot',
      'ACT',
      'π0 (VLA)',
      'PyTorch',
      'Imitation Learning',
      'Reinforcement Learning',
      'Teleoperation',
      'CUDA / mixed precision',
    ],
    links: [],
    note: {
      en: 'Personal research project, Mar 2026 – Aug 2026.',
      zh: '个人研究项目，2026 年 3 月至 8 月。',
    },
  },
  {
    title: {
      en: 'Imperfruit',
      zh: 'Imperfruit',
    },
    thumb: 'FastAPI · Next.js',
    hue: 96,
    video: {
      src: './videos/imperfruit.mp4',
      poster: './videos/imperfruit-poster.jpg',
    },
    tagline: {
      en: 'A self-improving database of real sell-through and spoilage data, surfaced as ranked, explainable actions.',
      zh: '用真实的动销与损耗数据持续完善数据库，按优先级提供行动建议，并解释每项建议的依据。',
    },
    tech: ['FastAPI', 'SQLite', 'pandas', 'numpy', 'scipy', 'Next.js 16', 'TypeScript'],
    links: [
      {
        label: { en: 'demo', zh: '演示' },
        href: 'https://shelfsense-inky.vercel.app/',
      },
    ],
    note: {
      en: 'Built at the AI Hackathon 2026, AUT South Campus.',
      zh: '于 AUT 南校区 AI Hackathon 2026 期间完成。',
    },
  },
  {
    title: {
      en: 'Emotion-Aware Human-Robot Collaboration with UR5e',
      zh: '情绪感知的 UR5e 人机协作',
    },
    thumb: 'UR5e · ROS',
    hue: 244,
    cover: {
      src: './covers/ur5e.jpg',
      width: 1280,
      height: 684,
      alt: {
        en: 'System diagram: facial detection and HRV feed an affect estimator, whose adaptive policy sets the UR5e speed and proximity',
        zh: '系统框图中，面部检测与 HRV 数据输入情绪估计器，自适应策略据此调整 UR5e 的速度与距离。',
      },
    },
    tagline: {
      en: 'How should a robot adapt its speed and distance to the human working next to it? A controlled user study on a physical UR5e.',
      zh: '机械臂与人共同工作时，应当如何调整自己的速度与距离？在真实 UR5e 上开展的对照用户实验。',
    },
    tech: ['UR5e', 'ROS', 'MoveIt', 'Gazebo', 'Robotiq 85', 'Python', 'R'],
    links: [],
    note: {
      en: "Master's research thesis, University of Auckland — write-up available on request.",
      zh: '奥克兰大学硕士研究课题，论文可应要求提供。',
    },
  },
  {
    title: {
      en: 'Intelligent Transport Computer Vision & Operations Dashboard',
      zh: '智能交通计算机视觉与运营看板',
    },
    thumb: 'YOLOv8 · CV',
    hue: 200,
    hidden: true,
    tagline: {
      en: 'Model validation and an internal operations dashboard for computer-vision-based transport monitoring at Auckland Transport.',
      zh: '在 Auckland Transport 参与基于视觉的交通监测工作:模型验证,以及内部运营看板的设计与开发。',
    },
    tech: ['Python', 'YOLOv8', 'React', 'Next.js', 'TypeScript', 'Docker', 'Vertica', 'MongoDB', 'DuckDB'],
    links: [],
    note: {
      en: 'Internal production work at Auckland Transport — code not public.',
      zh: 'Auckland Transport 内部生产项目,代码不便公开。',
    },
  },
  {
    title: {
      en: 'Affordable Drug Alternatives',
      zh: '平价药物替代检索',
    },
    thumb: 'ChEMBL · RDKit',
    hue: 158,
    cover: {
      src: './covers/affordable-fc565db.png',
      width: 1440,
      height: 778,
      alt: {
        en: 'ChemSearch landing page with a pearl-and-teal 3D capsule and navigation seamlessly integrated into the same gradient background',
        zh: 'ChemSearch 首页上的珍珠白与青绿色立体胶囊，顶部导航与胶囊区域共享连续的渐变背景。',
      },
    },
    tagline: {
      en: 'Similarity search over millions of ChEMBL compounds to surface lower-cost alternatives to expensive drugs.',
      zh: '在数百万 ChEMBL 化合物中进行相似性检索，尝试为昂贵药物找到更平价的替代选项。',
    },
    tech: ['FastAPI', 'DuckDB', 'RDKit', 'ChemBERTa', 'React', 'TypeScript', 'Vite'],
    links: [
      {
        label: { en: 'code', zh: '代码' },
        href: 'https://github.com/CccccJin/Affordable-Drug-Alternatives',
      },
      {
        label: { en: 'demo', zh: '演示' },
        href: 'https://cccccjin.github.io/Affordable-Drug-Alternatives/',
      },
    ],
  },
  {
    title: {
      en: 'Training a Language Model from Scratch',
      zh: '从零训练一个语言模型',
    },
    thumb: 'GPT · PyTorch',
    hue: 24,
    hidden: true,
    tagline: {
      en: 'A GPT-style transformer implemented and trained from scratch to understand what the libraries hide.',
      zh: '从零实现并训练一个 GPT 风格的 Transformer,想弄明白那些被框架封装起来的细节。',
    },
    tech: ['Python', 'PyTorch', 'Transformers', 'CUDA'],
    links: [],
    note: {
      en: 'Learning-focused implementation — happy to walk through the code in an interview.',
      zh: '以学习为目的的实现,欢迎在面试中一起讨论代码。',
    },
  },
]

/** What the page renders. */
export const projects: Project[] = allProjects.filter((project) => !project.hidden)
