export type PostParams = {
  businessType: string;
  postType: string;
  platform: string;
  projectName: string;
  productDescription: string;
  targetAudience: string;
};

export type GeneratedPost = {
  id: string;
  timestamp: number;
  params: PostParams;
  hook: string;
  fullPost: string;
  cta: string;
  hashtags: string[];
  reelCaption: string;
};

const templates = {
  hooks: {
    restaurant: [
      "🍽️ {projectName} بيقدم لك تجربة ما هتنساها!",
      "حضّر نفسك لطعم بيتكلم عن نفسه...",
      "أكل يخليك ترجع تاني وتاني وتاني 🔥",
      "جربت تاكل أكل يسافر بيك لمكان تاني؟ ✈️",
      "السر في الطعم اللي يخليك تبتسم من أول قطمة 😊"
    ],
    gym: [
      "شكلك بعد شهرين في {projectName} هيصدمك 😤",
      "مش بنبيع اشتراكات... بنبيع نسخة أحسن منك",
      "كل عرق بتعرقه هنا، بيبني مستقبلك 💪",
      "تعب اليوم هو راحة بكرة... ابدأ دلوقتي!",
      "أقوى تمرين هتجربه في حياتك مستنيك 🔥"
    ],
    clothing: [
      "لأن الستايل مش بس هدوم... هو موقف 👑",
      "الفاخر مش في السعر... في التفاصيل ✨",
      "خليك دايماً في أبهى صورة مع أحدث تشكيلة من {projectName}",
      "الأناقة بتبدأ من هنا... اكتشف إطلالتك الجديدة",
      "مش محتاج تتكلم، هدومك هتقول كل حاجة 👗"
    ]
  },
  generalHooks: [
    "السر اللي هيغير كل حاجة بتعرفها عن {projectName} ✨",
    "لو بتدور على الأفضل، مفيش غير مكان واحد 🚀",
    "عايز تعرف إزاي حققنا المعادلة الصعبة؟",
    "تجربة استثنائية صممت خصيصاً لك 💎",
    "أخبار حلوة لعشاق التميز والتفرد!"
  ],
  bodies: [
    "نقدم لك {productDescription} اللي صممناه عشان يكون الحل المثالي لـ {targetAudience}. اهتمامنا بأدق التفاصيل هو اللي بيخلينا دايماً في الصدارة.",
    "لأننا عارفين إنك بتدور على الجودة، وفرنا لك {productDescription} بأفضل المواصفات. تخيل إزاي ده هيغير يومك للأحسن!",
    "مع {projectName}، أنت دايماً كسبان. استمتع بـ {productDescription} اللي بيجمع بين الفخامة والعملية في نفس الوقت.",
    "فريقنا اشتغل شهور عشان نطلعلك بالنتيجة دي: {productDescription}. حاجة كده من الآخر تليق بـ {targetAudience}.",
    "كل اللي بتحلم بيه بقى حقيقة مع {productDescription}. جرب بنفسك وشوف الفرق اللي هيعمله في حياتك."
  ],
  ctas: [
    "احجز مكانك دلوقتي قبل ما يفوتك العرض! 👇",
    "اضغط على اللينك في البايو واطلب أوردرك 🔗",
    "مستني إيه؟ ابعتلنا رسالة وهنرد عليك فوراً 📩",
    "منشن صاحبك اللي لازم يشوف ده! 👥",
    "زوروا موقعنا واكتشفوا المزيد من المفاجآت 🌐"
  ]
};

const hashtagsByPlatform: Record<string, string[]> = {
  Instagram: ["#اكسبلور", "#تريند", "#لايف_ستايل", "#انستجرام", "#صور", "#ابداع"],
  TikTok: ["#fyp", "#foryoupage", "#تيك_توك", "#فايرال", "#اكسبلور_تيك_توك"],
  Facebook: ["#فيسبوك", "#مصر", "#السعودية", "#عرب", "#تفاعل", "#جديد"]
};

function getRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function generatePost(params: PostParams): GeneratedPost {
  const { businessType, platform, projectName, productDescription, targetAudience } = params;
  
  const hooksList = templates.hooks[businessType as keyof typeof templates.hooks] || templates.generalHooks;
  const rawHook = getRandom(hooksList);
  const hook = rawHook.replace("{projectName}", projectName);
  
  let rawBody = getRandom(templates.bodies);
  const fullPost = rawBody
    .replace("{projectName}", projectName)
    .replace("{productDescription}", productDescription)
    .replace("{targetAudience}", targetAudience);
    
  const cta = getRandom(templates.ctas);
  
  const baseTags = hashtagsByPlatform[platform] || hashtagsByPlatform.Instagram;
  const projectTag = "#" + projectName.replace(/\s+/g, "_");
  const hashtags = [projectTag, ...baseTags, "#" + businessType, "#تسويق", "#اعلانات"];
  
  const reelCaption = `${hook}\n\n${productDescription.slice(0, 50)}...\n\n${cta}`;

  return {
    id: Math.random().toString(36).substring(2, 9),
    timestamp: Date.now(),
    params,
    hook,
    fullPost: `${hook}\n\n${fullPost}\n\n${cta}`,
    cta,
    hashtags,
    reelCaption
  };
}
