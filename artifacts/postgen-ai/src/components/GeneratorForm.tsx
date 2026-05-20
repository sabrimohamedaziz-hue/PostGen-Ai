import { useState } from "react";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { generatePost, PostParams, GeneratedPost } from "@/lib/generator";
import { SiInstagram, SiTiktok, SiFacebook } from "react-icons/si";

interface GeneratorFormProps {
  onGenerated: (post: GeneratedPost) => void;
}

const BUSINESS_TYPES = [
  { id: "restaurant", label: "مطعم", icon: "🍽️" },
  { id: "cafe", label: "كافيه", icon: "☕" },
  { id: "clothing", label: "ملابس", icon: "👗" },
  { id: "gym", label: "جيم", icon: "💪" },
  { id: "games", label: "ألعاب", icon: "🎮" },
  { id: "beauty", label: "تجميل", icon: "💄" },
  { id: "tech", label: "تكنولوجيا", icon: "💻" },
  { id: "real-estate", label: "عقارات", icon: "🏠" },
  { id: "food-delivery", label: "توصيل طعام", icon: "🛵" },
  { id: "education", label: "تعليم", icon: "📚" }
];

const POST_TYPES = [
  { id: "promotional", label: "ترويجي" },
  { id: "luxury", label: "فاخر" },
  { id: "funny", label: "مضحك" },
  { id: "viral", label: "فيروسي" },
  { id: "emotional", label: "عاطفي" },
  { id: "inspiring", label: "ملهم" },
  { id: "educational", label: "تعليمي" },
  { id: "storytelling", label: "قصة" }
];

const PLATFORMS = [
  { id: "Instagram", label: "انستجرام", icon: SiInstagram },
  { id: "TikTok", label: "تيك توك", icon: SiTiktok },
  { id: "Facebook", label: "فيسبوك", icon: SiFacebook }
];

export function GeneratorForm({ onGenerated }: GeneratorFormProps) {
  const [isGenerating, setIsGenerating] = useState(false);

  const form = useForm<PostParams>({
    defaultValues: {
      businessType: "restaurant",
      postType: "promotional",
      platform: "Instagram",
      projectName: "",
      productDescription: "",
      targetAudience: ""
    }
  });

  const onSubmit = (data: PostParams) => {
    setIsGenerating(true);
    setTimeout(() => {
      const result = generatePost(data);
      onGenerated(result);
      setIsGenerating(false);
    }, 1500);
  };

  return (
    <div className="glass-panel rounded-2xl p-6 md:p-8">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          
          <div className="space-y-4">
            <p className="text-lg font-medium text-foreground">نوع النشاط</p>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {BUSINESS_TYPES.map(type => (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => form.setValue("businessType", type.id)}
                  className={`p-3 rounded-xl border transition-all duration-200 flex flex-col items-center justify-center gap-2 hover:scale-105 ${
                    form.watch("businessType") === type.id 
                      ? "border-primary bg-primary/20 text-white" 
                      : "border-white/10 bg-white/5 text-muted-foreground hover:border-primary/50"
                  }`}
                >
                  <span className="text-2xl">{type.icon}</span>
                  <span className="text-sm font-medium">{type.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <p className="text-lg font-medium text-foreground">نوع المنشور</p>
              <div className="grid grid-cols-2 gap-3">
                {POST_TYPES.map(type => (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => form.setValue("postType", type.id)}
                    className={`p-2 rounded-xl border transition-all text-sm font-medium ${
                      form.watch("postType") === type.id 
                        ? "border-accent bg-accent/20 text-white" 
                        : "border-white/10 bg-white/5 text-muted-foreground hover:bg-white/10"
                    }`}
                  >
                    {type.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-lg font-medium text-foreground">المنصة</p>
              <div className="grid grid-cols-3 gap-3">
                {PLATFORMS.map(platform => (
                  <button
                    key={platform.id}
                    type="button"
                    onClick={() => form.setValue("platform", platform.id)}
                    className={`p-4 rounded-xl border transition-all flex flex-col items-center gap-2 ${
                      form.watch("platform") === platform.id 
                        ? "border-primary bg-primary/20 text-white" 
                        : "border-white/10 bg-white/5 text-muted-foreground hover:bg-white/10"
                    }`}
                  >
                    <platform.icon className="text-2xl" />
                    <span className="text-xs font-medium">{platform.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <FormField
              control={form.control}
              name="projectName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>اسم المشروع / البراند</FormLabel>
                  <FormControl>
                    <Input placeholder="مثال: مطعم الأكيلة" className="bg-black/20 border-white/10" {...field} required />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="productDescription"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>وصف المنتج أو الخدمة</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="اشرح اللي بتقدمه في سطور بسيطة..." 
                      className="bg-black/20 border-white/10 min-h-[100px]" 
                      {...field} 
                      required 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="targetAudience"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>الجمهور المستهدف</FormLabel>
                  <FormControl>
                    <Input placeholder="مثال: الشباب، الأمهات، محبي الرياضة" className="bg-black/20 border-white/10" {...field} required />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <Button 
            type="submit" 
            className="w-full h-14 text-lg font-bold bg-gradient-to-r from-primary to-accent hover:opacity-90 relative overflow-hidden group"
            disabled={isGenerating}
            data-testid="button-generate"
          >
            {isGenerating ? (
              <span className="flex items-center gap-2">
                <span className="animate-spin text-xl">⏳</span>
                جاري التوليد...
              </span>
            ) : (
              <span>إنشاء المنشور ✨</span>
            )}
            {!isGenerating && (
              <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent animate-[shimmer_2s_infinite]" />
            )}
          </Button>
        </form>
      </Form>
    </div>
  );
}
