import { useState } from 'react';
import { Sparkles, RefreshCw } from 'lucide-react';
import { motion } from 'motion/react';

interface AIPostSummaryProps {
  content: string;
}

export function AIPostSummary({ content }: AIPostSummaryProps) {
  const [summary, setSummary] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchSummary = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/summarize', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text: content }),
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || '요약을 가져오는데 실패했습니다.');
      }
      
      setSummary(data.summary);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="mb-8 border border-mango-200 bg-mango-50/50 rounded-2xl overflow-hidden">
      {!summary && !isLoading && !error ? (
        <div className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-mango-600 font-medium">
            <Sparkles size={18} />
            <span className="text-sm">바쁘다면? 망고 AI로 3줄 요약하기</span>
          </div>
          <button 
            onClick={fetchSummary}
            className="px-4 py-2 bg-mango-500 hover:bg-mango-600 text-white text-sm font-bold rounded-lg transition-colors shadow-sm"
          >
            요약하기
          </button>
        </div>
      ) : (
        <div className="p-5 md:p-6">
          <div className="flex items-center gap-2 text-mango-600 font-bold mb-4">
            <Sparkles size={20} />
            <span>망고 AI 3줄 요약</span>
          </div>
          
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-6 gap-3">
              <RefreshCw size={24} className="text-mango-500 animate-spin" />
              <p className="text-sm text-slate-500 font-medium">AI가 본문을 분석하여 요약하고 있습니다...</p>
            </div>
          ) : error ? (
            <div className="text-rose-500 text-sm p-4 bg-rose-50 rounded-xl">
              {error}
            </div>
          ) : (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="prose prose-sm prose-slate max-w-none whitespace-pre-line text-slate-700 font-medium"
            >
              {summary}
            </motion.div>
          )}
        </div>
      )}
    </div>
  );
}
