import { ResumeData } from './types';

export const INITIAL_RESUME_DATA: ResumeData = {
  personalInfo: {
    fullName: "张伟",
    jobTitle: "高级前端工程师",
    email: "zhang.wei@example.com",
    phone: "138-0013-8000",
    location: "北京市海淀区",
    website: "github.com/zhangwei",
    summary: "资深前端开发工程师，拥有 6 年以上 Web 应用开发经验。精通 React 技术栈与性能优化，热衷于用户体验设计。具有带领团队完成高并发项目的成功经验，善于解决复杂的技术难题。",
    avatar: undefined,
  },
  experience: [
    {
      id: '1',
      company: "未来科技有限公司",
      position: "高级前端工程师",
      startDate: "2021-03",
      endDate: "",
      current: true,
      description: "主导公司核心产品从传统架构向微服务架构的迁移，使用 React 和 Node.js。通过代码分割和懒加载技术，将首屏加载速度提升了 40%。负责指导 3 名初级工程师的日常开发工作。",
    },
    {
      id: '2',
      company: "创意互动网络公司",
      position: "前端开发",
      startDate: "2018-06",
      endDate: "2021-02",
      current: false,
      description: "负责 20+ 个企业官网的响应式开发，熟练使用 Vue.js 和 Tailwind CSS。与 UI 设计师紧密合作，确保设计稿的像素级 1:1 还原。",
    }
  ],
  education: [
    {
      id: '1',
      institution: "北京科技大学",
      degree: "计算机科学与技术 本科",
      startDate: "2014-09",
      endDate: "2018-06",
      current: false,
    }
  ],
  projects: [
    {
      id: '1',
      name: "电商数据分析大屏",
      description: "为在线零售商打造的全方位数据分析仪表盘，支持实时数据可视化。",
      link: "github.com/zhangwei/dashboard",
      technologies: "React, ECharts, Ant Design",
    }
  ],
  skills: [
    { id: '1', name: "React / Next.js", level: "Expert" },
    { id: '2', name: "TypeScript", level: "Advanced" },
    { id: '3', name: "Node.js", level: "Intermediate" },
    { id: '4', name: "Tailwind CSS", level: "Expert" },
  ],
  awards: [
    {
      id: '1',
      name: "年度优秀员工",
      date: "2022-12",
      issuer: "未来科技有限公司"
    },
    {
      id: '2',
      name: "黑客马拉松一等奖",
      date: "2020-08",
      issuer: "极客公园"
    }
  ]
};

export const STORAGE_KEY = 'ai_resume_builder_data_cn';