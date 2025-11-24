import React, { useState, useEffect } from 'react';
import { AlertCircle, Zap } from './ui/Icons';
import { getRemainingRequests } from '../services/geminiService';

export const RateLimitIndicator: React.FC = () => {
  const [remaining, setRemaining] = useState(10);
  const [resetTime, setResetTime] = useState(Date.now());

  const updateStatus = () => {
    const status = getRemainingRequests();
    setRemaining(status.remaining);
    setResetTime(status.resetTime);
  };

  useEffect(() => {
    updateStatus();
    // 每5秒更新一次状态
    const interval = setInterval(updateStatus, 5000);
    return () => clearInterval(interval);
  }, []);

  // 计算剩余时间（秒）
  const getRemainingTime = () => {
    return Math.max(0, Math.ceil((resetTime - Date.now()) / 1000));
  };

  // 根据剩余次数决定颜色
  const getColorClass = () => {
    if (remaining === 0) return 'bg-red-50 border-red-200 text-red-700';
    if (remaining <= 3) return 'bg-yellow-50 border-yellow-200 text-yellow-700';
    return 'bg-blue-50 border-blue-200 text-blue-700';
  };

  const getIcon = () => {
    if (remaining === 0) return <AlertCircle className="w-4 h-4" />;
    return <Zap className="w-4 h-4" />;
  };

  return (
    <div className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-xs font-medium ${getColorClass()}`}>
      {getIcon()}
      <span>
        AI 优化剩余：<strong>{remaining}</strong> 次
        {remaining === 0 && ` (${getRemainingTime()}秒后重置)`}
      </span>
    </div>
  );
};
