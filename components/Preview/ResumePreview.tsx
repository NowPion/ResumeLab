import React from 'react';
import { ResumeData, TemplateType } from '../../types';
import { MapPin, Mail, Phone, Globe, Github } from '../ui/Icons';

interface ResumePreviewProps {
  data: ResumeData;
  template: TemplateType;
  className?: string;
}

export const ResumePreview: React.FC<ResumePreviewProps> = ({ data, template, className }) => {
  const TemplateComponent = TEMPLATES[template] || ModernTemplate;

  return (
    <div className={`bg-white text-slate-900 w-full h-full min-h-[297mm] ${className}`}>
      <TemplateComponent data={data} />
    </div>
  );
};

// --- Templates ---

const ModernTemplate: React.FC<{ data: ResumeData }> = ({ data }) => (
  <div className="flex flex-col h-full">
    {/* Header */}
    <header className="bg-slate-900 text-white p-8">
      <div className="flex items-start gap-6">
        {data.personalInfo.avatar && (
          <img 
            src={data.personalInfo.avatar} 
            alt={data.personalInfo.fullName}
            className="w-24 h-24 rounded-full object-cover border-4 border-slate-700 flex-shrink-0"
          />
        )}
        <div className="flex-1">
          <h1 className="text-4xl font-bold mb-1 tracking-wide">{data.personalInfo.fullName}</h1>
          {data.personalInfo.jobTitle && (
            <div className="text-xl text-blue-400 font-medium mb-3">{data.personalInfo.jobTitle}</div>
          )}
          <div className="flex flex-wrap gap-4 text-sm text-slate-300 mt-2">
            {data.personalInfo.location && <span className="flex items-center gap-1"><MapPin size={14} /> {data.personalInfo.location}</span>}
            {data.personalInfo.email && <span className="flex items-center gap-1"><Mail size={14} /> {data.personalInfo.email}</span>}
            {data.personalInfo.phone && <span className="flex items-center gap-1"><Phone size={14} /> {data.personalInfo.phone}</span>}
            {data.personalInfo.website && <span className="flex items-center gap-1"><Globe size={14} /> {data.personalInfo.website}</span>}
          </div>
        </div>
      </div>
    </header>

    <div className="flex flex-1">
      {/* Sidebar */}
      <aside className="w-1/3 bg-slate-50 p-8 border-r border-slate-200">
        {/* Education */}
        <section className="mb-8">
          <h3 className="text-lg font-bold text-slate-800 border-b-2 border-slate-800 pb-1 mb-4">教育经历</h3>
          <div className="space-y-4">
            {data.education.map((edu) => (
              <div key={edu.id}>
                <div className="font-semibold">{edu.institution}</div>
                <div className="text-sm text-slate-600">{edu.degree}</div>
                <div className="text-xs text-slate-500">{formatDate(edu.startDate)} - {edu.current ? '至今' : formatDate(edu.endDate)}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section className="mb-8">
          <h3 className="text-lg font-bold text-slate-800 border-b-2 border-slate-800 pb-1 mb-4">技能特长</h3>
          <div className="flex flex-wrap gap-2">
            {data.skills.map((skill) => (
              <span key={skill.id} className="bg-slate-200 text-slate-800 px-2 py-1 rounded text-sm font-medium">
                {skill.name}
              </span>
            ))}
          </div>
        </section>

        {/* Awards - Modern Sidebar */}
        {data.awards && data.awards.length > 0 && (
          <section>
            <h3 className="text-lg font-bold text-slate-800 border-b-2 border-slate-800 pb-1 mb-4">获奖经历</h3>
            <div className="space-y-3">
              {data.awards.map((award) => (
                <div key={award.id}>
                  <div className="font-semibold text-sm">{award.name}</div>
                  <div className="text-xs text-slate-600">{award.issuer}</div>
                  <div className="text-xs text-slate-500">{formatDate(award.date)}</div>
                </div>
              ))}
            </div>
          </section>
        )}
      </aside>

      {/* Main Content */}
      <main className="w-2/3 p-8">
        {/* Summary */}
        {data.personalInfo.summary && (
          <section className="mb-8">
            <h3 className="text-lg font-bold text-slate-800 tracking-wider mb-3">自我评价</h3>
            <p className="text-slate-700 leading-relaxed text-sm text-justify">
              {data.personalInfo.summary}
            </p>
          </section>
        )}

        {/* Experience */}
        <section className="mb-8">
          <h3 className="text-lg font-bold text-slate-800 tracking-wider mb-4">工作经历</h3>
          <div className="space-y-6">
            {data.experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline mb-1">
                  <h4 className="text-lg font-bold text-slate-900">{exp.position}</h4>
                  <span className="text-sm font-semibold text-slate-500 whitespace-nowrap">
                    {formatDate(exp.startDate)} - {exp.current ? '至今' : formatDate(exp.endDate)}
                  </span>
                </div>
                <div className="text-blue-700 font-medium mb-2">{exp.company}</div>
                <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section>
          <h3 className="text-lg font-bold text-slate-800 tracking-wider mb-4">项目经历</h3>
          <div className="space-y-4">
            {data.projects.map((proj) => (
              <div key={proj.id}>
                <div className="flex justify-between items-center mb-1">
                   <h4 className="font-bold text-slate-900">{proj.name}</h4>
                   {proj.link && <span className="text-xs text-blue-600">{proj.link}</span>}
                </div>
                {proj.technologies && <div className="text-xs text-slate-500 mb-1 italic">{proj.technologies}</div>}
                <p className="text-sm text-slate-700 leading-relaxed">{proj.description}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  </div>
);

const ClassicTemplate: React.FC<{ data: ResumeData }> = ({ data }) => (
  <div className="p-12 h-full font-serif text-slate-900">
    <header className="text-center border-b-2 border-slate-300 pb-6 mb-8">
      {data.personalInfo.avatar && (
        <img 
          src={data.personalInfo.avatar} 
          alt={data.personalInfo.fullName}
          className="w-28 h-28 rounded-full object-cover border-4 border-slate-300 mx-auto mb-4"
        />
      )}
      <h1 className="text-3xl font-bold mb-2 text-slate-800">{data.personalInfo.fullName}</h1>
      {data.personalInfo.jobTitle && (
        <div className="text-xl text-slate-600 mb-3">{data.personalInfo.jobTitle}</div>
      )}
      <div className="flex justify-center gap-4 text-sm text-slate-600">
        {data.personalInfo.location && <span>{data.personalInfo.location}</span>}
        <span>|</span>
        {data.personalInfo.email && <span>{data.personalInfo.email}</span>}
        <span>|</span>
        {data.personalInfo.phone && <span>{data.personalInfo.phone}</span>}
      </div>
    </header>

    <section className="mb-6">
      <h3 className="text-lg font-bold border-b border-slate-300 mb-3">自我评价</h3>
      <p className="text-sm leading-relaxed">{data.personalInfo.summary}</p>
    </section>

    <section className="mb-6">
      <h3 className="text-lg font-bold border-b border-slate-300 mb-4">工作经历</h3>
      <div className="space-y-5">
        {data.experience.map((exp) => (
          <div key={exp.id}>
            <div className="flex justify-between font-bold text-base">
              <span>{exp.company}</span>
              <span>{formatDate(exp.startDate)} - {exp.current ? '至今' : formatDate(exp.endDate)}</span>
            </div>
            <div className="italic text-sm mb-2">{exp.position}</div>
            <p className="text-sm leading-relaxed">{exp.description}</p>
          </div>
        ))}
      </div>
    </section>

    {/* Classic Projects Section */}
    {data.projects && data.projects.length > 0 && (
    <section className="mb-6">
      <h3 className="text-lg font-bold border-b border-slate-300 mb-4">项目经历</h3>
      <div className="space-y-5">
        {data.projects.map((proj) => (
          <div key={proj.id}>
            <div className="flex justify-between items-baseline mb-1">
               <span className="font-bold text-base">{proj.name}</span>
               {proj.link && <span className="text-xs text-slate-600 font-sans">{proj.link}</span>}
            </div>
            {proj.technologies && <div className="text-sm italic mb-1">{proj.technologies}</div>}
            <p className="text-sm leading-relaxed">{proj.description}</p>
          </div>
        ))}
      </div>
    </section>
    )}

    <div className="grid grid-cols-2 gap-8">
      <section className="mb-6">
        <h3 className="text-lg font-bold border-b border-slate-300 mb-4">教育经历</h3>
        <div className="space-y-4">
          {data.education.map((edu) => (
            <div key={edu.id}>
              <div className="font-bold text-sm">{edu.institution}</div>
              <div className="text-sm">{edu.degree}</div>
              <div className="text-xs text-slate-600">{formatDate(edu.startDate)} - {edu.current ? '至今' : formatDate(edu.endDate)}</div>
            </div>
          ))}
        </div>
      </section>

      <div>
        <section className="mb-6">
          <h3 className="text-lg font-bold border-b border-slate-300 mb-4">技能特长</h3>
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            {data.skills.map((skill) => (
              <span key={skill.id} className="text-sm">• {skill.name}</span>
            ))}
          </div>
        </section>

        {/* Awards - Classic Column */}
        {data.awards && data.awards.length > 0 && (
          <section className="mb-6">
            <h3 className="text-lg font-bold border-b border-slate-300 mb-4">获奖经历</h3>
            <div className="space-y-3">
              {data.awards.map((award) => (
                <div key={award.id}>
                  <div className="flex justify-between items-baseline">
                    <span className="font-bold text-sm">{award.name}</span>
                    <span className="text-xs text-slate-600">{formatDate(award.date)}</span>
                  </div>
                  <div className="text-sm italic text-slate-700">{award.issuer}</div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  </div>
);

const MinimalTemplate: React.FC<{ data: ResumeData }> = ({ data }) => (
  <div className="p-10 h-full font-sans text-slate-800">
    <header className="mb-10 flex items-start gap-6">
      {data.personalInfo.avatar && (
        <img 
          src={data.personalInfo.avatar} 
          alt={data.personalInfo.fullName}
          className="w-20 h-20 rounded-full object-cover border-2 border-slate-300 flex-shrink-0"
        />
      )}
      <div className="flex-1">
        <h1 className="text-4xl font-light mb-1">{data.personalInfo.fullName}</h1>
        {data.personalInfo.jobTitle && (
           <div className="text-lg text-slate-400 font-light mb-4 tracking-widest uppercase">{data.personalInfo.jobTitle}</div>
        )}
        <div className="text-sm text-slate-500 font-light space-y-1">
          <div>{data.personalInfo.email} • {data.personalInfo.phone}</div>
          <div>{data.personalInfo.location} • {data.personalInfo.website}</div>
        </div>
      </div>
    </header>

    <div className="grid grid-cols-[1fr_2.5fr] gap-8">
      <aside>
        <div className="mb-8">
          <h4 className="font-bold text-sm uppercase tracking-widest text-slate-400 mb-4">教育经历</h4>
          <div className="space-y-4">
            {data.education.map((edu) => (
              <div key={edu.id}>
                <div className="font-medium text-sm">{edu.institution}</div>
                <div className="text-xs text-slate-500 mb-1">{edu.degree}</div>
                <div className="text-xs text-slate-400">{edu.startDate.split('-')[0]} - {edu.current ? '至今' : edu.endDate.split('-')[0]}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-8">
          <h4 className="font-bold text-sm uppercase tracking-widest text-slate-400 mb-4">技能</h4>
          <ul className="space-y-1 text-sm font-light">
            {data.skills.map((skill) => (
              <li key={skill.id}>{skill.name}</li>
            ))}
          </ul>
        </div>
        
        {/* Awards - Minimal Sidebar */}
        {data.awards && data.awards.length > 0 && (
          <div>
             <h4 className="font-bold text-sm uppercase tracking-widest text-slate-400 mb-4">获奖</h4>
             <div className="space-y-3">
               {data.awards.map((award) => (
                 <div key={award.id}>
                   <div className="font-medium text-sm">{award.name}</div>
                   <div className="text-xs text-slate-500">{award.issuer}</div>
                   <div className="text-xs text-slate-400">{award.date.split('-')[0]}</div>
                 </div>
               ))}
             </div>
          </div>
        )}
      </aside>

      <main>
        {data.personalInfo.summary && (
          <div className="mb-8">
            <h4 className="font-bold text-sm uppercase tracking-widest text-slate-400 mb-3">个人简介</h4>
            <p className="text-sm leading-relaxed">{data.personalInfo.summary}</p>
          </div>
        )}

        <div className="mb-8">
          <h4 className="font-bold text-sm uppercase tracking-widest text-slate-400 mb-4">工作经历</h4>
          <div className="space-y-6">
            {data.experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline mb-1">
                  <span className="font-semibold text-base">{exp.position}</span>
                  <span className="text-xs text-slate-400">{formatDate(exp.startDate)} — {exp.current ? '至今' : formatDate(exp.endDate)}</span>
                </div>
                <div className="text-sm text-slate-500 mb-2">{exp.company}</div>
                <p className="text-sm leading-relaxed">{exp.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-8">
          <h4 className="font-bold text-sm uppercase tracking-widest text-slate-400 mb-4">项目经历</h4>
          <div className="space-y-4">
            {data.projects.map((proj) => (
              <div key={proj.id}>
                <div className="flex justify-between items-baseline mb-1">
                  <span className="font-semibold text-sm">{proj.name}</span>
                  {proj.link && <span className="text-xs text-slate-400">{proj.link}</span>}
                </div>
                {proj.technologies && <div className="text-xs text-slate-500 mb-1">{proj.technologies}</div>}
                <p className="text-sm font-light leading-relaxed">{proj.description}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  </div>
);

const TEMPLATES: Record<TemplateType, React.FC<{ data: ResumeData }>> = {
  modern: ModernTemplate,
  classic: ClassicTemplate,
  minimal: MinimalTemplate,
};

// Helper
const formatDate = (dateString: string) => {
  if (!dateString) return '';
  const [year, month] = dateString.split('-');
  return `${year}年${month}月`;
};