import React, { useState, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { Editor } from './components/Editor/Editor';
import { ResumePreview } from './components/Preview/ResumePreview';
import { ResumeData, TemplateType } from './types';
import { INITIAL_RESUME_DATA, STORAGE_KEY } from './constants';
import { Download, Layout, FileText, Github, Briefcase, Image as ImageIcon, Loader2 } from './components/ui/Icons';
import html2canvas from 'html2canvas';

const App = () => {
  const [data, setData] = useState<ResumeData>(INITIAL_RESUME_DATA);
  const [template, setTemplate] = useState<TemplateType>('modern');
  const [isClient, setIsClient] = useState(false);
  const [isExportingImg, setIsExportingImg] = useState(false);
  
  // Use a ref for the print content
  const componentRef = useRef<HTMLDivElement>(null);

  // Load from local storage on mount
  useEffect(() => {
    setIsClient(true);
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setData(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load resume data", e);
      }
    }
  }, []);

  // Save to local storage on change
  useEffect(() => {
    if (isClient) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }
  }, [data, isClient]);

  const handlePrint = () => {
    window.print();
  };

  const handleExportImage = async () => {
    if (!componentRef.current) return;
    
    setIsExportingImg(true);
    try {
      const canvas = await html2canvas(componentRef.current, {
        scale: 2, // Increase resolution for better quality
        useCORS: true,
        backgroundColor: '#ffffff', // Ensure white background
        logging: false,
      });

      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `${data.personalInfo.fullName || 'resume'}_简历.png`;
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error("Export image failed:", error);
      alert("图片导出失败，请重试。");
    } finally {
      setIsExportingImg(false);
    }
  };

  if (!isClient) return null;

  return (
    <div className="flex flex-col h-screen overflow-hidden font-sans">
      {/* Navbar - Hidden on print */}
      <nav className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 z-20 no-print">
        <div className="flex items-center gap-3">
          <Briefcase className="w-7 h-7 text-blue-600" />
          <h1 className="text-xl font-bold text-slate-800">
            智简
          </h1>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 mr-4">
             <span className="text-sm font-medium text-slate-600 hidden md:inline">模版风格:</span>
             <div className="flex bg-slate-100 p-1 rounded-lg">
               {(['modern', 'classic', 'minimal'] as TemplateType[]).map((t) => {
                 const labels: Record<string, string> = { modern: '现代', classic: '经典', minimal: '极简' };
                 return (
                   <button
                     key={t}
                     onClick={() => setTemplate(t)}
                     className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
                       template === t 
                         ? 'bg-white text-blue-600 shadow-sm' 
                         : 'text-slate-500 hover:text-slate-700'
                     }`}
                   >
                     {labels[t]}
                   </button>
                 );
               })}
             </div>
          </div>

          <div className="flex items-center gap-2">
            <button 
              onClick={handleExportImage}
              disabled={isExportingImg}
              className="flex items-center gap-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 px-3 py-2 rounded-lg font-medium transition-colors shadow-sm active:transform active:scale-95 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isExportingImg ? <Loader2 size={16} className="animate-spin" /> : <ImageIcon size={16} />}
              <span className="hidden sm:inline">导出图片</span>
            </button>

            <button 
              onClick={handlePrint}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-sm active:transform active:scale-95 text-sm"
            >
              <Download size={16} />
              <span className="hidden sm:inline">导出 PDF</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden relative">
        
        {/* Editor (Left Side) - Hidden on Print */}
        <div className="w-full md:w-1/2 lg:w-5/12 h-full bg-slate-50 overflow-y-auto border-r border-slate-200 p-6 no-print custom-scrollbar">
          <div className="max-w-2xl mx-auto">
            <div className="mb-6">
              <h2 className="text-lg font-bold text-slate-800 mb-1">简历编辑器</h2>
              <p className="text-sm text-slate-500">填写您的详细信息。使用 ✨ 图标通过 AI 自动优化文案。</p>
            </div>
            <Editor data={data} onChange={setData} />
          </div>
        </div>

        {/* Preview (Right Side) - Visible on Print via override */}
        <div className="hidden md:flex flex-1 bg-slate-200 justify-center overflow-y-auto p-8 custom-scrollbar print-preview-container">
          {/* A4 Scale Container */}
          <div className="print:hidden mb-4 text-xs text-slate-500 absolute top-4">
             实时预览 (A4 标准)
          </div>
          
          <div 
            ref={componentRef}
            className="bg-white shadow-2xl mx-auto print:shadow-none print:!m-0"
            style={{ 
              width: '210mm', 
              minHeight: '297mm',
            }}
          >
            <ResumePreview data={data} template={template} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;