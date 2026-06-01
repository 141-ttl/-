import type { Project } from '../types'

export const projects: Project[] = [
  {
    id: 'project-1',
    title: '示例项目 Alpha',
    description: '一个简洁的任务管理工具，帮助小团队高效协作。',
    longDescription:
      '这是一个全栈 Web 应用，使用 React 构建前端，Node.js 构建后端 API。用户可以创建项目、分配任务、追踪进度。支持实时通知和文件共享。',
    tags: ['React', 'Node.js', 'PostgreSQL', 'WebSocket'],
    image: '',
    links: {
      github: 'https://github.com',
      live: 'https://example.com',
    },
  },
  {
    id: 'project-2',
    title: '示例项目 Beta',
    description: '数据可视化仪表盘，实时展示关键业务指标。',
    longDescription:
      '为电商平台构建的数据看板，支持实时数据刷新、自定义图表布局、导出 PDF 报告。使用 D3.js 实现复杂的图表交互。',
    tags: ['TypeScript', 'D3.js', 'Next.js', 'Redis'],
    image: '',
    links: {
      github: 'https://github.com',
    },
  },
  {
    id: 'project-3',
    title: '示例项目 Gamma',
    description: '移动端优先的天气预报应用，界面简洁优雅。',
    longDescription:
      '使用 React Native 构建的跨平台天气应用。支持 GPS 自动定位、多城市收藏、72 小时逐小时预报、天气雷达图。',
    tags: ['React Native', 'Expo', 'API'],
    image: '',
    links: {
      github: 'https://github.com',
      live: 'https://example.com',
    },
  },
  {
    id: 'project-4',
    title: '示例项目 Delta',
    description: '开源 CLI 工具，一键生成项目脚手架模板。',
    longDescription:
      '为团队内部开发的 CLI 工具，支持自定义模板、交互式参数配置、自动初始化 git 仓库和 CI/CD 配置。发布在 npm 上。',
    tags: ['Node.js', 'CLI', 'Open Source'],
    image: '',
    links: {
      github: 'https://github.com',
    },
  },
]
