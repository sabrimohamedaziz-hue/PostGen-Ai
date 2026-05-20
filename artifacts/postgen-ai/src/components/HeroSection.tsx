import { motion } from "framer-motion";

export function HeroSection() {
  return (
    <div className="relative py-20 overflow-hidden text-center">
      {/* Background elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[100px]" />
      </div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 max-w-3xl mx-auto px-4"
      >
        <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight text-white">
          اصنع منشورك في ثوانٍ ✨
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground mb-8">
          أداة الذكاء الاصطناعي الأقوى لكتابة المحتوى. اختر مجالك، حدد جمهورك، واحصل على منشورات احترافية تلفت الانتباه.
        </p>
      </motion.div>
    </div>
  );
}
