import { GeneratedPost } from "@/lib/generator";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import { Copy } from "lucide-react";

interface ResultsPanelProps {
  post: GeneratedPost;
}

export function ResultsPanel({ post }: ResultsPanelProps) {
  const { toast } = useToast();

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "تم النسخ ✓",
      description: "تم نسخ النص إلى الحافظة بنجاح.",
      duration: 2000,
    });
  };

  const ResultCard = ({ title, content }: { title: string; content: string }) => (
    <div className="glass-panel p-5 rounded-xl space-y-3 relative group">
      <div className="flex justify-between items-center">
        <h3 className="font-semibold text-primary">{title}</h3>
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={() => handleCopy(content)}
          className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-white"
        >
          <Copy className="h-4 w-4" />
        </Button>
      </div>
      <p className="text-sm leading-relaxed whitespace-pre-wrap">{content}</p>
    </div>
  );

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">النتائج ✨</h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <ResultCard title="الخُطاف (Hook) 🔥" content={post.hook} />
        <ResultCard title="الدعوة لاتخاذ إجراء (CTA) 👇" content={post.cta} />
        
        <div className="md:col-span-2">
          <ResultCard title="المنشور الكامل 📝" content={post.fullPost} />
        </div>

        <div className="glass-panel p-5 rounded-xl space-y-3 relative group md:col-span-2 border-accent/30">
          <div className="flex justify-between items-center">
            <h3 className="font-semibold text-accent">كابشن الريلز / تيك توك 🎥</h3>
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => handleCopy(post.reelCaption)}
              className="opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <Copy className="h-4 w-4" />
            </Button>
          </div>
          <p className="text-sm leading-relaxed whitespace-pre-wrap">{post.reelCaption}</p>
        </div>

        <div className="glass-panel p-5 rounded-xl space-y-3 relative group md:col-span-2">
          <div className="flex justify-between items-center">
            <h3 className="font-semibold text-muted-foreground">الهاشتاجات #️⃣</h3>
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => handleCopy(post.hashtags.join(" "))}
              className="opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <Copy className="h-4 w-4" />
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {post.hashtags.map((tag, i) => (
              <span key={i} className="text-xs text-primary bg-primary/10 px-2 py-1 rounded-md cursor-pointer hover:bg-primary/20 transition-colors" onClick={() => handleCopy(tag)}>
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
