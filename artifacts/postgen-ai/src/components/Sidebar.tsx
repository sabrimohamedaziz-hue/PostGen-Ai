import { GeneratedPost } from "@/lib/generator";
import { Button } from "@/components/ui/button";
import { SiInstagram, SiTiktok, SiFacebook } from "react-icons/si";

interface SidebarProps {
  history: GeneratedPost[];
  onSelectPost: (post: GeneratedPost) => void;
  onClearHistory: () => void;
}

export function Sidebar({ history, onSelectPost, onClearHistory }: SidebarProps) {
  const getIcon = (platform: string) => {
    switch (platform) {
      case "Instagram": return <SiInstagram className="text-pink-500" />;
      case "TikTok": return <SiTiktok className="text-white" />;
      case "Facebook": return <SiFacebook className="text-blue-500" />;
      default: return <span className="text-muted-foreground">📱</span>;
    }
  };

  return (
    <div className="w-full md:w-80 glass-panel border-r border-white/5 h-auto md:h-screen sticky top-0 flex flex-col z-20 shrink-0">
      <div className="p-6 border-b border-white/10 flex items-center justify-between">
        <h2 className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">PostGen AI</h2>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-muted-foreground">السجل</h3>
          {history.length > 0 && (
            <Button variant="ghost" size="sm" onClick={onClearHistory} className="text-xs h-8 text-destructive hover:text-destructive hover:bg-destructive/10">
              مسح الكل
            </Button>
          )}
        </div>

        {history.length === 0 ? (
          <p className="text-xs text-center text-muted-foreground mt-10">لا يوجد سجل حتى الآن.</p>
        ) : (
          <div className="space-y-2">
            {history.map((post) => (
              <button
                key={post.id}
                onClick={() => onSelectPost(post)}
                className="w-full text-right p-3 rounded-lg border border-white/5 bg-black/20 hover:bg-white/5 transition-colors flex items-start gap-3 group"
              >
                <div className="mt-1 opacity-70 group-hover:opacity-100 transition-opacity">
                  {getIcon(post.params.platform)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate text-white/90">{post.hook}</p>
                  <div className="flex items-center justify-between mt-1 text-xs text-muted-foreground">
                    <span>{post.params.projectName}</span>
                    <span>{new Date(post.timestamp).toLocaleDateString('ar-EG', { month: 'short', day: 'numeric' })}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
