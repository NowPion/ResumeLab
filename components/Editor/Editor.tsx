import React, { useState, useRef } from 'react';
import { ResumeData, Experience, Education, Project, Skill, Award } from '../../types';
import { 
  User, Briefcase, GraduationCap, Code, FileText, 
  Plus, Trash2, Sparkles, Loader2, ChevronDown, ChevronUp, Award as AwardIcon, Upload, X 
} from '../ui/Icons';
import { optimizeText, getRemainingRequests } from '../../services/geminiService';
import { RateLimitIndicator } from '../RateLimitIndicator';

interface EditorProps {
  data: ResumeData;
  onChange: (data: ResumeData) => void;
}

export const Editor: React.FC<EditorProps> = ({ data, onChange }) => {
  const [activeSection, setActiveSection] = useState<string | null>('personal');
  const [optimizingId, setOptimizingId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const toggleSection = (section: string) => {
    setActiveSection(activeSection === section ? null : section);
  };

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // 验证文件类型
    if (!file.type.startsWith('image/')) {
      alert('请上传图片文件');
      return;
    }

    // 验证文件大小 (限制为 2MB)
    if (file.size > 2 * 1024 * 1024) {
      alert('图片大小不能超过 2MB');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64 = event.target?.result as string;
      handleInfoChange('avatar', base64);
    };
    reader.readAsDataURL(file);
  };

  const removeAvatar = () => {
    handleInfoChange('avatar', '');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleInfoChange = (field: string, value: string) => {
    onChange({
      ...data,
      personalInfo: { ...data.personalInfo, [field]: value }
    });
  };

  const handleAIImprove = async (text: string, fieldPath: string, id?: string) => {
    if (!text || text.length < 5) {
        alert("文本内容太少，无法优化");
        return;
    }
    const loadingKey = id ? `${fieldPath}-${id}` : fieldPath;
    setOptimizingId(loadingKey);
    try {
      const improved = await optimizeText(text, fieldPath);
      
      if (fieldPath === 'summary') {
        handleInfoChange('summary', improved);
      } else if (fieldPath === 'experience') {
         const newExp = data.experience.map(exp => 
          exp.id === id ? { ...exp, description: improved } : exp
        );
        onChange({ ...data, experience: newExp });
      }
      
      // 显示剩余请求次数
      const { remaining } = getRemainingRequests();
      if (remaining <= 3 && remaining > 0) {
        console.log(`⚠️ AI 优化剩余次数：${remaining}`);
      }
    } catch (e: any) {
      const errorMsg = e?.message || "文本优化失败，请检查 API Key 设置。";
      alert(errorMsg);
    } finally {
      setOptimizingId(null);
    }
  };

  // Generic handlers for arrays (Experience, Education, etc.)
  const addItem = (type: 'experience' | 'education' | 'projects' | 'skills' | 'awards') => {
    const id = Date.now().toString();
    if (type === 'experience') {
      const newItem: Experience = { id, company: '', position: '', startDate: '', endDate: '', current: false, description: '' };
      onChange({ ...data, experience: [...data.experience, newItem] });
    } else if (type === 'education') {
      const newItem: Education = { id, institution: '', degree: '', startDate: '', endDate: '', current: false };
      onChange({ ...data, education: [...data.education, newItem] });
    } else if (type === 'projects') {
      const newItem: Project = { id, name: '', description: '', link: '', technologies: '' };
      onChange({ ...data, projects: [...data.projects, newItem] });
    } else if (type === 'skills') {
      const newItem: Skill = { id, name: '', level: 'Intermediate' };
      onChange({ ...data, skills: [...data.skills, newItem] });
    } else if (type === 'awards') {
      const newItem: Award = { id, name: '', date: '', issuer: '' };
      onChange({ ...data, awards: [...(data.awards || []), newItem] });
    }
  };

  const removeItem = (type: keyof ResumeData, id: string) => {
    const list = data[type] as any[];
    onChange({ ...data, [type]: list.filter((item: any) => item.id !== id) });
  };

  const updateItem = (type: keyof ResumeData, id: string, field: string, value: any) => {
    const list = data[type] as any[];
    const newList = list.map((item: any) => item.id === id ? { ...item, [field]: value } : item);
    onChange({ ...data, [type]: newList });
  };

  return (
    <div className="space-y-4 pb-20">
      {/* Rate Limit Indicator */}
      <RateLimitIndicator />
      
      {/* Personal Info */}
      <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
        <button 
          onClick={() => toggleSection('personal')}
          className="w-full flex items-center justify-between p-4 bg-slate-50 hover:bg-slate-100 transition-colors"
        >
          <div className="flex items-center gap-3">
            <User className="w-5 h-5 text-blue-600" />
            <h3 className="font-semibold text-slate-800">基本信息</h3>
          </div>
          {activeSection === 'personal' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        
        {activeSection === 'personal' && (
          <div className="p-4 space-y-4 animate-fadeIn">
            {/* Avatar Upload */}
            <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-lg border border-slate-200">
              <div className="flex-shrink-0">
                {data.personalInfo.avatar ? (
                  <div className="relative group">
                    <img 
                      src={data.personalInfo.avatar} 
                      alt="头像" 
                      className="w-24 h-24 rounded-full object-cover border-2 border-slate-300"
                    />
                    <button
                      onClick={removeAvatar}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                      title="删除头像"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <div className="w-24 h-24 rounded-full bg-slate-200 flex items-center justify-center border-2 border-dashed border-slate-300">
                    <User className="w-10 h-10 text-slate-400" />
                  </div>
                )}
              </div>
              <div className="flex-1">
                <label className="block text-sm font-medium text-slate-700 mb-2">个人头像（可选）</label>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarUpload}
                  className="hidden"
                  id="avatar-upload"
                />
                <label
                  htmlFor="avatar-upload"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-slate-300 rounded-md text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer transition-colors"
                >
                  <Upload className="w-4 h-4" />
                  {data.personalInfo.avatar ? '更换头像' : '上传头像'}
                </label>
                <p className="text-xs text-slate-500 mt-2">支持 JPG、PNG 格式，文件大小不超过 2MB</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input label="姓名" value={data.personalInfo.fullName} onChange={(v) => handleInfoChange('fullName', v)} />
              <Input label="求职意向 / 职位" placeholder="例如：高级前端工程师" value={data.personalInfo.jobTitle || ''} onChange={(v) => handleInfoChange('jobTitle', v)} /> 
              <Input label="电子邮箱" value={data.personalInfo.email} onChange={(v) => handleInfoChange('email', v)} />
              <Input label="联系电话" value={data.personalInfo.phone} onChange={(v) => handleInfoChange('phone', v)} />
              <Input label="所在城市" value={data.personalInfo.location} onChange={(v) => handleInfoChange('location', v)} />
              <Input label="个人网站 / LinkedIn" value={data.personalInfo.website} onChange={(v) => handleInfoChange('website', v)} />
            </div>
            
            <div className="relative">
              <label className="block text-sm font-medium text-slate-700 mb-1">个人优势 / 自我评价</label>
              <textarea 
                className="w-full p-3 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent min-h-[100px]"
                value={data.personalInfo.summary}
                onChange={(e) => handleInfoChange('summary', e.target.value)}
                placeholder="简要介绍你的核心优势、工作年限及专长..."
              />
              <button 
                onClick={() => handleAIImprove(data.personalInfo.summary, 'summary')}
                disabled={optimizingId === 'summary' || !data.personalInfo.summary}
                className="absolute right-2 bottom-2 text-xs flex items-center gap-1 bg-purple-100 text-purple-700 px-2 py-1 rounded hover:bg-purple-200 transition-colors"
              >
                {optimizingId === 'summary' ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                AI 润色
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Experience */}
      <SectionWrapper 
        title="工作经历" 
        icon={<Briefcase className="w-5 h-5 text-blue-600" />}
        isOpen={activeSection === 'experience'}
        onToggle={() => toggleSection('experience')}
        onAdd={() => addItem('experience')}
      >
        {data.experience.map((exp) => (
          <div key={exp.id} className="p-4 border border-slate-200 rounded-md bg-slate-50 relative group">
            <button onClick={() => removeItem('experience', exp.id)} className="absolute top-2 right-2 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
              <Trash2 className="w-4 h-4" />
            </button>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
              <Input label="公司名称" value={exp.company} onChange={(v) => updateItem('experience', exp.id, 'company', v)} />
              <Input label="职位" value={exp.position} onChange={(v) => updateItem('experience', exp.id, 'position', v)} />
              <Input label="开始时间" type="month" value={exp.startDate} onChange={(v) => updateItem('experience', exp.id, 'startDate', v)} />
              <div className="flex flex-col">
                <Input label="结束时间" type="month" value={exp.endDate} onChange={(v) => updateItem('experience', exp.id, 'endDate', v)} disabled={exp.current} />
                <label className="flex items-center gap-2 mt-2 text-sm text-slate-600">
                  <input type="checkbox" checked={exp.current} onChange={(e) => updateItem('experience', exp.id, 'current', e.target.checked)} />
                  至今
                </label>
              </div>
            </div>
            <div className="relative">
              <label className="block text-sm font-medium text-slate-700 mb-1">工作内容 / 业绩描述</label>
              <textarea 
                className="w-full p-2 border border-slate-300 rounded-md text-sm min-h-[80px]"
                value={exp.description}
                onChange={(e) => updateItem('experience', exp.id, 'description', e.target.value)}
                placeholder="描述你的主要职责、参与的项目以及取得的成就..."
              />
              <button 
                onClick={() => handleAIImprove(exp.description, 'experience', exp.id)}
                disabled={optimizingId === `experience-${exp.id}` || !exp.description}
                className="absolute right-2 bottom-2 text-xs flex items-center gap-1 bg-purple-100 text-purple-700 px-2 py-1 rounded hover:bg-purple-200 transition-colors"
              >
                {optimizingId === `experience-${exp.id}` ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                AI 润色
              </button>
            </div>
          </div>
        ))}
      </SectionWrapper>

      {/* Education */}
      <SectionWrapper 
        title="教育经历" 
        icon={<GraduationCap className="w-5 h-5 text-blue-600" />}
        isOpen={activeSection === 'education'}
        onToggle={() => toggleSection('education')}
        onAdd={() => addItem('education')}
      >
         {data.education.map((edu) => (
          <div key={edu.id} className="p-4 border border-slate-200 rounded-md bg-slate-50 relative group">
            <button onClick={() => removeItem('education', edu.id)} className="absolute top-2 right-2 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
              <Trash2 className="w-4 h-4" />
            </button>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <Input label="学校名称" value={edu.institution} onChange={(v) => updateItem('education', edu.id, 'institution', v)} />
              <Input label="学位 / 专业" value={edu.degree} onChange={(v) => updateItem('education', edu.id, 'degree', v)} />
              <Input label="开始时间" type="month" value={edu.startDate} onChange={(v) => updateItem('education', edu.id, 'startDate', v)} />
              <Input label="结束时间" type="month" value={edu.endDate} onChange={(v) => updateItem('education', edu.id, 'endDate', v)} />
            </div>
          </div>
        ))}
      </SectionWrapper>

      {/* Projects */}
      <SectionWrapper 
        title="项目经历" 
        icon={<Code className="w-5 h-5 text-blue-600" />}
        isOpen={activeSection === 'projects'}
        onToggle={() => toggleSection('projects')}
        onAdd={() => addItem('projects')}
      >
         {data.projects.map((proj) => (
          <div key={proj.id} className="p-4 border border-slate-200 rounded-md bg-slate-50 relative group">
            <button onClick={() => removeItem('projects', proj.id)} className="absolute top-2 right-2 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
              <Trash2 className="w-4 h-4" />
            </button>
            <div className="grid grid-cols-1 gap-3 mb-2">
              <Input label="项目名称" value={proj.name} onChange={(v) => updateItem('projects', proj.id, 'name', v)} />
              <Input label="技术栈" placeholder="例如：React, Node.js, AWS" value={proj.technologies} onChange={(v) => updateItem('projects', proj.id, 'technologies', v)} />
              <Input label="项目链接" value={proj.link} onChange={(v) => updateItem('projects', proj.id, 'link', v)} />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">项目描述</label>
              <textarea 
                className="w-full p-2 border border-slate-300 rounded-md text-sm"
                value={proj.description}
                onChange={(e) => updateItem('projects', proj.id, 'description', e.target.value)}
                placeholder="描述项目的背景、你的角色以及成果..."
              />
            </div>
          </div>
        ))}
      </SectionWrapper>

      {/* Skills */}
      <SectionWrapper 
        title="技能特长" 
        icon={<Sparkles className="w-5 h-5 text-blue-600" />}
        isOpen={activeSection === 'skills'}
        onToggle={() => toggleSection('skills')}
        onAdd={() => addItem('skills')}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {data.skills.map((skill) => (
            <div key={skill.id} className="flex items-center gap-2 p-2 border border-slate-200 rounded bg-slate-50">
              <input 
                className="flex-1 bg-transparent border-none focus:ring-0 text-sm font-medium"
                value={skill.name}
                placeholder="技能名称"
                onChange={(e) => updateItem('skills', skill.id, 'name', e.target.value)}
              />
              <select 
                className="text-xs bg-white border border-slate-200 rounded p-1"
                value={skill.level}
                onChange={(e) => updateItem('skills', skill.id, 'level', e.target.value)}
              >
                <option value="Beginner">入门</option>
                <option value="Intermediate">熟练</option>
                <option value="Advanced">精通</option>
                <option value="Expert">专家</option>
              </select>
              <button onClick={() => removeItem('skills', skill.id)} className="text-slate-400 hover:text-red-500">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* Awards */}
      <SectionWrapper 
        title="获奖经历" 
        icon={<AwardIcon className="w-5 h-5 text-blue-600" />}
        isOpen={activeSection === 'awards'}
        onToggle={() => toggleSection('awards')}
        onAdd={() => addItem('awards')}
      >
        {data.awards && data.awards.map((award) => (
          <div key={award.id} className="p-4 border border-slate-200 rounded-md bg-slate-50 relative group">
            <button onClick={() => removeItem('awards', award.id)} className="absolute top-2 right-2 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
              <Trash2 className="w-4 h-4" />
            </button>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <Input label="奖项名称" value={award.name} onChange={(v) => updateItem('awards', award.id, 'name', v)} />
              <Input label="颁发机构" value={award.issuer} onChange={(v) => updateItem('awards', award.id, 'issuer', v)} />
              <Input label="获奖时间" type="month" value={award.date} onChange={(v) => updateItem('awards', award.id, 'date', v)} />
            </div>
          </div>
        ))}
      </SectionWrapper>

    </div>
  );
};

// Helper Components for Editor

const Input = ({ label, value, onChange, type = "text", placeholder, disabled = false }: any) => (
  <div>
    <label className="block text-sm font-medium text-slate-700 mb-1">{label}</label>
    <input 
      type={type}
      className="w-full p-2 border border-slate-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-slate-100 disabled:text-slate-500"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      disabled={disabled}
    />
  </div>
);

const SectionWrapper = ({ title, icon, isOpen, onToggle, children, onAdd }: any) => (
  <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
    <button 
      onClick={onToggle}
      className="w-full flex items-center justify-between p-4 bg-slate-50 hover:bg-slate-100 transition-colors"
    >
      <div className="flex items-center gap-3">
        {icon}
        <h3 className="font-semibold text-slate-800">{title}</h3>
      </div>
      <div className="flex items-center gap-2">
        {isOpen && (
           <div 
             onClick={(e) => { e.stopPropagation(); onAdd(); }}
             className="p-1 rounded-full bg-blue-100 text-blue-600 hover:bg-blue-200 transition-colors cursor-pointer"
             title="添加项目"
           >
             <Plus className="w-4 h-4" />
           </div>
        )}
        {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
      </div>
    </button>
    
    {isOpen && (
      <div className="p-4 space-y-4 animate-fadeIn">
        {children}
        <button 
          onClick={onAdd}
          className="w-full py-2 border-2 border-dashed border-slate-300 rounded-md text-slate-500 hover:border-blue-500 hover:text-blue-500 transition-colors flex items-center justify-center gap-2 text-sm font-medium"
        >
          <Plus className="w-4 h-4" /> 添加 {title}
        </button>
      </div>
    )}
  </div>
);