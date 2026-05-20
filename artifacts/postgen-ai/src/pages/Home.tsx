import { useState, useEffect } from "react";
import { Sidebar } from "@/components/Sidebar";
import { HeroSection } from "@/components/HeroSection";
import { GeneratorForm } from "@/components/GeneratorForm";
import { ResultsPanel } from "@/components/ResultsPanel";
import { GeneratedPost } from "@/lib/generator";
import { getPostHistory, savePostToHistory, clearPostHistory } from "@/lib/storage";

export function Home() {
  const [history, setHistory] = useState<GeneratedPost[]>([]);
  const [currentResult, setCurrentResult] = useState<GeneratedPost | null>(null);

  useEffect(() => {
    setHistory(getPostHistory());
  }, []);

  const handleGenerated = (post: GeneratedPost) => {
    setCurrentResult(post);
    savePostToHistory(post);
    setHistory(getPostHistory());
  };

  const handleClearHistory = () => {
    clearPostHistory();
    setHistory([]);
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col md:flex-row rtl">
      <Sidebar 
        history={history} 
        onSelectPost={setCurrentResult} 
        onClearHistory={handleClearHistory} 
      />
      
      <main className="flex-1 w-full overflow-y-auto">
        <HeroSection />
        
        <div className="max-w-4xl mx-auto px-4 pb-20">
          <GeneratorForm onGenerated={handleGenerated} />
          
          {currentResult && (
            <div className="mt-12">
              <ResultsPanel post={currentResult} />
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
