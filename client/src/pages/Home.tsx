import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Zap,
  TrendingUp,
  Users,
  Smartphone,
  Megaphone,
  Palette,
  Code,
  Target,
  Award,
  MessageCircle,
  Mail,
  MapPin,
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  ArrowRight,
  CheckCircle,
} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { toast } from "sonner";

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleFormChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleServiceChange = (value: string) => {
    setFormData((prev) => ({ ...prev, service: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.service) {
      toast.error("يرجى ملء جميع الحقول المطلوبة");
      return;
    }
    toast.success("تم استقبال طلبك بنجاح! سنتواصل معك قريباً.");
    setFormData({ name: "", phone: "", service: "", message: "" });
  };

  const services = [
    {
      icon: Megaphone,
      title: "التسويق الالكتروني والحملات الممولة",
      description:
        "نصمم ونُدير حملات إعلانية ذكية عبر Google Ads وMeta Ads وسناب شات وتيك توك، مبنية على تحليل دقيق للجمهور المستهدف وسلوكه الشرائي. نعتمد على اختبارات A/B المستمرة وتحسين معدلات التحويل لضمان أعلى عائد على كل ريال تستثمره.",
      highlights: ["إدارة الحملات على جميع المنصات", "تحليل الأداء وتقارير دورية", "تحسين معدل التحويل (CRO)"],
    },
    {
      icon: TrendingUp,
      title: "تحسين محركات البحث (SEO)",
      description:
        "نضع موقعك في صدارة نتائج البحث من خلال استراتيجية SEO شاملة تتضمن تحسين البنية التقنية للموقع، وبناء محتوى متوافق مع خوارزميات البحث، وتعزيز الروابط الخلفية عالية الجودة. نتائجنا مبنية على بيانات حقيقية وأدوات تحليل متقدمة.",
      highlights: ["تحسين تقني وهيكلي للموقع", "بناء محتوى متوافق مع SEO", "تقارير ترتيب شهرية"],
    },
    {
      icon: Palette,
      title: "الهوية البصرية",
      description:
        "نبني لعلامتك التجارية هوية بصرية متكاملة تعكس قيمك وتميزك عن المنافسين. من تصميم الشعار والألوان والخطوط إلى دليل الهوية الشامل، نضمن أن كل نقطة تواصل مع عملائك تترك انطباعاً احترافياً لا يُنسى.",
      highlights: ["تصميم شعار وهوية متكاملة", "دليل استخدام الهوية البصرية", "تصاميم المطبوعات والسوشيال ميديا"],
    },
    {
      icon: Zap,
      title: "أتمتة العمليات",
      description:
        "نحوّل عملياتك اليدوية المتكررة إلى أنظمة آلية ذكية تعمل بكفاءة على مدار الساعة. من أتمتة خدمة العملاء عبر الشات بوت، إلى ربط أنظمتك الداخلية وتدفقات العمل، نوفر لك الوقت والتكاليف مع تقليل الأخطاء البشرية بشكل جذري.",
      highlights: ["أتمتة تدفقات العمل الداخلية", "ربط الأنظمة والتطبيقات (API)", "شات بوت ذكي لخدمة العملاء"],
    },
    {
      icon: Code,
      title: "تصميم المواقع وحلول التجارة الإلكترونية",
      description:
        "نصمم مواقع عصرية سريعة الأداء ومتجاوبة مع جميع الأجهزة، مع التركيز على تجربة المستخدم التي تحوّل الزوار إلى عملاء. كما نؤسس متاجر إلكترونية احترافية متكاملة مع بوابات الدفع وأنظمة الشحن والمخزون.",
      highlights: ["مواقع سريعة ومتجاوبة", "متاجر إلكترونية متكاملة", "ربط بوابات الدفع والشحن"],
    },
    {
      icon: Users,
      title: "تطوير الأنظمة والتطبيقات",
      description:
        "نصمم ونطور أنظمة برمجية مخصصة وتطبيقات ذكية تلبي احتياجات عملك الفريدة. من أنظمة إدارة الموارد (ERP) إلى تطبيقات الجوال، نبني حلولاً قابلة للتوسع بمعماريات حديثة تمنحك ميزة تنافسية مستقبلية.",
      highlights: ["أنظمة ERP وCRM مخصصة", "تطبيقات جوال iOS وAndroid", "معماريات قابلة للتوسع"],
    },
  ];

  const benefits = [
    {
      icon: Award,
      title: "خبرة محلية",
      description: "فهم عميق للسوق السعودي واحتياجات الجمهور المحلي",
    },
    {
      icon: TrendingUp,
      title: "نتائج ملموسة",
      description: "التركيز على العائد من الاستثمار (ROI) ونمو المبيعات الفعلي",
    },
    {
      icon: Users,
      title: "دعم مستمر",
      description: "فريقك التسويقي المتاح على مدار الساعة لدعمك",
    },
  ];

  const portfolio = [
    {
      title: "مشروع نسيج",
      category: "الهوية البصرية",
      description: "تصميم واجهة مستخدم عصرية تهدف للتعريف بالشركة",
      achievement: "+40% زيادة في المبيعات",
      icon: Palette,
      link: null,
    },
    {
      title: "منصة التحميل الذكي",
      category: "تطوير الويب",
      description: "بناء نظام ويب لإدارة الشحنات والعمليات اللوجستية بكفاءة عالية",
      achievement: "+60% تحسن في الإنتاجية",
      icon: Code,
      link: "https://home.vehload.com/",
    },
    {
      title: "الأنظمة المحاسبية المتكاملة",
      category: "ERP",
      description: "إعادة صياغة مفهوم إدارة الموارد عبر حلول تقنية ذكية تجعل من نموكم حقيقة ملموسة",
      achievement: "+50% تقليل الأخطاء",
      icon: Users,
      link: null,
    },
    {
      title: "حملة تسويقية ناجحة",
      category: "تسويق رقمي",
      description: "حملة متكاملة عبر منصات التواصل ومحركات البحث",
      achievement: "+35% زيادة في الزيارات",
      icon: Megaphone,
      link: null,
    },
    {
      title: "مشروع SEO متقدم",
      category: "محركات البحث",
      description: "تحسين شامل لموقع العميل لتصدر نتائج البحث الأولى",
      achievement: "+80% زيادة عضوية",
      icon: TrendingUp,
      link: null,
    },
    {
      title: "إدارة وسائل اجتماعية",
      category: "التواصل الاجتماعي",
      description: "إدارة متكاملة لجميع قنوات التواصل الاجتماعي",
      achievement: "+120% زيادة في المتابعين",
      icon: Users,
      link: null,
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header/Navigation */}
      <header className="sticky top-0 z-50 border-b border-border/50 bg-background/95 backdrop-blur transition-all duration-300">
        <nav className="container mx-auto flex items-center justify-between py-4">
          <div className="text-2xl font-bold bg-gradient-to-r from-accent to-secondary bg-clip-text text-transparent">رواج الأعمال</div>
          <div className="hidden items-center gap-8 md:flex">
            <a href="#about" className="transition-all duration-300 ease-in-out hover:text-accent hover:scale-105 relative group">
              من نحن
              <span className="absolute bottom-0 right-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full" />
            </a>
            <a href="#services" className="transition-all duration-300 ease-in-out hover:text-accent hover:scale-105 relative group">
              الخدمات
              <span className="absolute bottom-0 right-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full" />
            </a>
            <a href="#portfolio" className="transition-all duration-300 ease-in-out hover:text-accent hover:scale-105 relative group">
              أعمالنا
              <span className="absolute bottom-0 right-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full" />
            </a>
            <a href="#contact" className="transition-all duration-300 ease-in-out hover:text-accent hover:scale-105 relative group">
              تواصل معنا
              <span className="absolute bottom-0 right-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full" />
            </a>
          </div>
          <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
            اطلب استشارة
          </Button>
        </nav>
      </header>

      {/* Hero Section with Image Slider */}
      <section className="relative min-h-screen flex items-center justify-end overflow-hidden" dir="rtl">
        {/* Background Image Slider */}
        <div className="absolute inset-0 z-0">
          <style>{`
            @keyframes fadeInOut {
              0% { opacity: 0; }
              10% { opacity: 1; }
              25% { opacity: 1; }
              35% { opacity: 0; }
              100% { opacity: 0; }
            }
            @keyframes floatUp {
              0% { opacity: 0; transform: translateY(30px); }
              100% { opacity: 1; transform: translateY(0); }
            }
            @keyframes shimmer {
              0% { background-position: -200% 0; }
              100% { background-position: 200% 0; }
            }
            @keyframes pulseGlow {
              0%, 100% { box-shadow: 0 0 20px rgba(245, 158, 11, 0.3); }
              50% { box-shadow: 0 0 40px rgba(245, 158, 11, 0.6); }
            }
            .hero-slider-img {
              position: absolute;
              inset: 0;
              width: 100%;
              height: 100%;
              object-fit: cover;
              animation: fadeInOut 12s infinite;
            }
            .hero-slider-img:nth-child(1) { animation-delay: 0s; }
            .hero-slider-img:nth-child(2) { animation-delay: 4s; }
            .hero-slider-img:nth-child(3) { animation-delay: 8s; }
            .hero-float-1 { animation: floatUp 0.8s ease-out both; animation-delay: 0.2s; }
            .hero-float-2 { animation: floatUp 0.8s ease-out both; animation-delay: 0.5s; }
            .hero-float-3 { animation: floatUp 0.8s ease-out both; animation-delay: 0.8s; }
            .hero-float-4 { animation: floatUp 0.8s ease-out both; animation-delay: 1.1s; }
            .hero-float-5 { animation: floatUp 0.8s ease-out both; animation-delay: 1.4s; }
            .hero-cta-primary {
              animation: pulseGlow 3s ease-in-out infinite;
            }
            .hero-stat-card {
              backdrop-filter: blur(12px);
              background: rgba(255, 255, 255, 0.08);
              border: 1px solid rgba(255, 255, 255, 0.15);
              transition: all 0.4s ease;
            }
            .hero-stat-card:hover {
              background: rgba(255, 255, 255, 0.15);
              border-color: rgba(245, 158, 11, 0.5);
              transform: translateY(-4px);
            }
            .hero-benefit-item {
              transition: all 0.3s ease;
              padding: 6px 12px;
              border-radius: 8px;
            }
            .hero-benefit-item:hover {
              background: rgba(255, 255, 255, 0.1);
              transform: translateX(-6px);
            }
          `}</style>
          <img
            src="https://d2xsxph8kpxj0f.cloudfront.net/310519663361935296/47pcYTvk4edVubptZzTUus/hero-analytics_53cd5106.jpg"
            alt="تحليل البيانات والنمو الرقمي"
            className="hero-slider-img"
          />
          <img
            src="https://d2xsxph8kpxj0f.cloudfront.net/310519663361935296/47pcYTvk4edVubptZzTUus/hero-data_ba4626e9.jpg"
            alt="بيئة العمل الاحترافية"
            className="hero-slider-img"
          />
          <img
            src="https://d2xsxph8kpxj0f.cloudfront.net/310519663361935296/47pcYTvk4edVubptZzTUus/hero-mobile_052b47ed.webp"
            alt="الأجهزة الذكية والتجارة الإلكترونية"
            className="hero-slider-img"
          />
        </div>

        {/* Gradient Overlay - Left to Right (RTL) */}
        <div className="absolute inset-0 bg-gradient-to-l from-black/75 via-black/55 to-black/20 z-10" />
        <div className="absolute inset-0 bg-gradient-to-l from-blue-900/40 to-transparent z-10" />
        
        {/* Decorative Elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl z-10 hidden md:block" />
        <div className="absolute bottom-20 right-20 w-56 h-56 bg-blue-500/10 rounded-full blur-3xl z-10 hidden md:block" />

        {/* Content Container */}
        <div className="container relative z-20 mx-auto px-4 md:px-8 py-12 md:py-0">
          <div className="flex flex-col items-end justify-center text-right space-y-8 max-w-2xl ml-auto">
            {/* Main Heading */}
            <div className="space-y-4 hero-float-1">
              <p className="text-2xl md:text-3xl text-amber-200 font-semibold drop-shadow-md">
                شريكك الموثوق..
              </p>
              <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold leading-tight text-white drop-shadow-2xl">
                <span className="bg-gradient-to-l from-amber-300 via-amber-200 to-amber-400 bg-clip-text text-transparent drop-shadow-lg">نساعدك</span>
                <br />
                <span className="text-white font-extrabold">في التحول الرقمي</span>
              </h1>
              <div className="h-1 w-24 bg-gradient-to-l from-amber-400 to-amber-600 rounded-full ml-auto" />
            </div>

            {/* Description */}
            <p className="text-lg md:text-xl text-gray-100 leading-relaxed drop-shadow-md font-light hero-float-2">
              في "رواج الأعمال"، ندرك أن التحول الرقمي ليس مجرد خيار، بل هو ضرورة للبقاء والنمو. نحن نأخذ بيدك لنقل أعمالك من الأساليب التقليدية إلى آفاق التقنية الحديثة، من خلال بناء بنية تحتية رقمية ذكية تعزز من كفاءة عملياتك وتفتح لك أسواقاً جديدة.
            </p>

            {/* Key Benefits */}
            <div className="space-y-2 pt-2 hero-float-3">
              <div className="hero-benefit-item flex items-center gap-3 text-gray-100 cursor-default">
                <div className="rounded-full bg-amber-500/20 p-1">
                  <CheckCircle className="h-4 w-4 text-amber-400 flex-shrink-0" />
                </div>
                <span className="font-medium">أتمتة العمليات لتقليل التكاليف</span>
              </div>
              <div className="hero-benefit-item flex items-center gap-3 text-gray-100 cursor-default">
                <div className="rounded-full bg-amber-500/20 p-1">
                  <CheckCircle className="h-4 w-4 text-amber-400 flex-shrink-0" />
                </div>
                <span className="font-medium">تحليل البيانات لاتخاذ قرارات دقيقة</span>
              </div>
              <div className="hero-benefit-item flex items-center gap-3 text-gray-100 cursor-default">
                <div className="rounded-full bg-amber-500/20 p-1">
                  <CheckCircle className="h-4 w-4 text-amber-400 flex-shrink-0" />
                </div>
                <span className="font-medium">تحسين تجربة العميل عبر القنوات الرقمية</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6 hero-float-4">
              <a href="#services">
                <Button
                  size="lg"
                  className="hero-cta-primary bg-gradient-to-l from-amber-500 to-amber-600 text-white hover:from-amber-600 hover:to-amber-700 font-bold px-8 py-6 text-lg shadow-2xl transition-all duration-300 hover:scale-105 rounded-xl"
                >
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:-translate-x-1" />
                  استكشف خدماتنا
                </Button>
              </a>
              <a href="#contact">
                <Button
                  size="lg"
                  className="bg-white/10 text-white hover:bg-white/20 border-2 border-white/40 font-semibold px-8 py-6 text-lg backdrop-blur-md transition-all duration-300 hover:border-amber-400/60 hover:scale-105 rounded-xl"
                >
                  <MessageCircle className="ml-2 h-5 w-5" />
                  تحدث مع خبير
                </Button>
              </a>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-3 gap-4 pt-8 w-full hero-float-5">
              <div className="hero-stat-card rounded-xl p-4 text-center">
                <p className="text-2xl md:text-3xl font-bold text-amber-300">500+</p>
                <p className="text-sm text-gray-200 mt-1">عميل مرضي</p>
              </div>
              <div className="hero-stat-card rounded-xl p-4 text-center">
                <p className="text-2xl md:text-3xl font-bold text-amber-300">1000+</p>
                <p className="text-sm text-gray-200 mt-1">حملة ناجحة</p>
              </div>
              <div className="hero-stat-card rounded-xl p-4 text-center">
                <p className="text-2xl md:text-3xl font-bold text-amber-300">10+</p>
                <p className="text-sm text-gray-200 mt-1">سنوات خبرة</p>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 hidden md:flex flex-col items-center gap-2 animate-bounce">
          <span className="text-white/60 text-xs">اكتشف المزيد</span>
          <div className="w-6 h-10 rounded-full border-2 border-white/30 flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-white/60 rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-12 md:py-16 lg:py-20 border-t border-border/50">
        <div className="container mx-auto">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl text-center">من نحن</h2>
            <p className="text-lg text-muted-foreground text-center">
              رواج الأعمال - حيث يبدأ نموّكم الحقيقي
            </p>
          </div>

          <div className="space-y-8">
            {/* Main Description */}
            <div className="space-y-6">
              <p className="text-lg leading-relaxed text-muted-foreground">
                في "رواج الأعمال"، نحن لا نكتفي بمواكبة السوق، بل نصنع المسار الذي يضمن لعلامتكم التجارية الصدارة. نحن متخصصون في تقديم حلول التسويق وتحويل أفكاركم إلى أرقام وطموحكم إلى رواج مستدام.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                نجمع بين ذكاء التسويق، واستراتيجيات تطوير الأعمال، وحلول التحول الرقمي، لنكون الشريك والمحرك الأساسي لكل منشأة تسعى للنمو المستدام في عصر رقمي متسارع.
              </p>
            </div>

            {/* Four Key Values */}
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-xl border border-border/50 bg-card p-6 shadow-lg shadow-black/10 transition-all duration-300 ease-in-out hover:shadow-2xl hover:shadow-black/15 hover:border-accent/30">
                <div className="mb-4 rounded-lg bg-accent/10 p-3 w-fit">
                  <CheckCircle className="h-6 w-6 text-accent" />
                </div>
                <h3 className="mb-3 text-lg font-bold">رؤية سوقية ثاقبة</h3>
                <p className="text-muted-foreground">
                  نمتلك فهماً عميقاً لتركيبة السوق المحلي وسلوك المستهلك، مما يجعل حلولنا "واقعية" وقابلة للتطبيق.
                </p>
              </div>

              <div className="rounded-xl border border-border/50 bg-card p-6 shadow-lg shadow-black/10 transition-all duration-300 ease-in-out hover:shadow-2xl hover:shadow-black/15 hover:border-accent/30">
                <div className="mb-4 rounded-lg bg-accent/10 p-3 w-fit">
                  <CheckCircle className="h-6 w-6 text-accent" />
                </div>
                <h3 className="mb-3 text-lg font-bold">منظومة نمو متكاملة</h3>
                <p className="text-muted-foreground">
                  لا نقدم خدمات منفصلة، بل نبني منظومة تربط بين التسويق الإبداعي وتطوير هيكلية الأعمال لضمان أفضل عائد على الاستثمار.
                </p>
              </div>

              <div className="rounded-xl border border-border/50 bg-card p-6 shadow-lg shadow-black/10 transition-all duration-300 ease-in-out hover:shadow-2xl hover:shadow-black/15 hover:border-accent/30">
                <div className="mb-4 rounded-lg bg-accent/10 p-3 w-fit">
                  <CheckCircle className="h-6 w-6 text-accent" />
                </div>
                <h3 className="mb-3 text-lg font-bold">الريادة الرقمية</h3>
                <p className="text-muted-foreground">
                  نؤمن بأن التحول الرقمي ليس خياراً، بل هو لغة العصر؛ لذا نسخر أحدث التقنيات لابتكار استراتيجيات مخصصة.
                </p>
              </div>

              <div className="rounded-xl border border-border/50 bg-card p-6 shadow-lg shadow-black/10 transition-all duration-300 ease-in-out hover:shadow-2xl hover:shadow-black/15 hover:border-accent/30">
                <div className="mb-4 rounded-lg bg-accent/10 p-3 w-fit">
                  <CheckCircle className="h-6 w-6 text-accent" />
                </div>
                <h3 className="mb-3 text-lg font-bold">شراكة حقيقية</h3>
                <p className="text-muted-foreground">
                  نحن لا نعمل "لكم"، بل نعمل "معكم" كفريق واحد يجمعه هدف واحد: النجاح.
                </p>
              </div>
            </div>
            {/* Vision and Mission */}
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-xl border border-border/50 bg-gradient-to-br from-accent/10 to-secondary/10 p-6 shadow-lg shadow-black/10 transition-all duration-300 ease-in-out hover:shadow-2xl hover:shadow-black/15 hover:border-accent/30">
                <div className="mb-4 rounded-lg bg-accent/20 p-3 w-fit">
                  <CheckCircle className="h-6 w-6 text-accent" />
                </div>
                <h3 className="mb-3 text-xl font-bold text-accent">رؤيتنا</h3>
                <p className="text-muted-foreground leading-relaxed">
                  أن نكون المحرك الأول لنمو الأعمال، عبر تحويل الأفكار الملهمة إلى نتائج ملموسة وقصص نجاح يتردد صداها في كل مكان.
                </p>
              </div>

              <div className="rounded-xl border border-border/50 bg-gradient-to-br from-secondary/10 to-accent/10 p-6 shadow-lg shadow-black/10 transition-all duration-300 ease-in-out hover:shadow-2xl hover:shadow-black/15 hover:border-accent/30">
                <div className="mb-4 rounded-lg bg-secondary/20 p-3 w-fit">
                  <CheckCircle className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="mb-3 text-xl font-bold text-secondary">مهمتنا</h3>
                <p className="text-muted-foreground leading-relaxed">
                  تمكين المنشآات والشركات من الوصول إلى جمهورها المستهدف بأقصر الطرق وأكثرها ابتكاراً، من خلال دمج الخبرة التسويقية العميقة بأحدث التقنيات الرقمية.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Rawaj Section */}
      <section className="py-12 md:py-16 lg:py-20 border-t border-border/50 bg-card/50">
        <div className="container mx-auto">
          <div className="mb-8 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl text-center">لماذا رواج؟</h2>
            <p className="text-lg text-muted-foreground text-center">
              ثلاث أسباب تجعلنا الخيار الأمثل لنمو أعمالك
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={index}
                  className="rounded-xl border border-border/50 bg-card p-6 shadow-lg shadow-black/10 transition-all duration-300 ease-in-out hover:shadow-2xl hover:shadow-black/15 hover:border-accent/30 flex flex-col items-center text-center"
                >
                  <div className="mb-4 rounded-full bg-secondary/20 p-4">
                    <Icon className="h-8 w-8 text-secondary" />
                  </div>
                  <h3 className="mb-2 text-xl font-bold">{benefit.title}</h3>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-12 md:py-16 lg:py-20 border-t border-border/50">
        <div className="container mx-auto">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl text-center">حلولنا لنمو أعمالك</h2>
            <p className="text-lg text-muted-foreground text-center">
              نقدم حزمة متكاملة من الخدمات الرقمية والتقنية المصممة خصيصاً لتسريع وتيرة نمو علامتك التجارية.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div key={index} className="group rounded-xl border border-border/50 bg-card p-6 shadow-lg shadow-black/10 transition-all duration-500 ease-in-out hover:shadow-2xl hover:shadow-accent/15 hover:border-accent/40 hover:scale-[1.03] relative overflow-hidden flex flex-col">
                  {/* خلفية ديكوراتية */}
                  <div className="absolute -top-16 -right-16 h-40 w-40 bg-accent/5 rounded-full blur-3xl group-hover:bg-accent/15 transition-all duration-500" />
                  <div className="absolute -bottom-12 -left-12 h-32 w-32 bg-secondary/5 rounded-full blur-3xl group-hover:bg-secondary/10 transition-all duration-500" />
                  
                  {/* الأيقونة والعنوان */}
                  <div className="relative z-10">
                    <div className="mb-4 rounded-xl bg-gradient-to-br from-accent/15 to-accent/5 p-3.5 w-fit transition-all duration-300 group-hover:from-accent/25 group-hover:to-accent/10 group-hover:shadow-lg group-hover:shadow-accent/10">
                      <Icon className="h-6 w-6 text-accent transition-transform duration-300 group-hover:scale-110" />
                    </div>
                    <h3 className="mb-3 text-lg font-bold leading-tight">{service.title}</h3>
                  </div>
                  
                  {/* الوصف */}
                  <div className="relative z-10 flex-1">
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">{service.description}</p>
                    
                    {/* النقاط الفرعية */}
                    {service.highlights && (
                      <div className="space-y-2 pt-3 border-t border-border/30">
                        {service.highlights.map((highlight, i) => (
                          <div key={i} className="flex items-center gap-2 text-sm">
                            <CheckCircle className="h-4 w-4 text-accent/70 flex-shrink-0" />
                            <span className="text-muted-foreground/90">{highlight}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Tech Solutions Section - SaaS */}
      <section className="py-12 md:py-16 lg:py-20 border-t border-border/50 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white relative overflow-hidden">
        {/* Decorative Background */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-400 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600 rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto relative z-10">
          <div className="grid gap-8 md:grid-cols-2 md:items-center">
            <div className="space-y-6">
              <div>
                <span className="inline-block px-4 py-2 rounded-full bg-amber-500/20 text-amber-300 text-sm font-semibold mb-4">
                  خدمة متخصصة (SaaS)
                </span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                رواج الحلول التقنية
              </h2>
              <p className="text-xl text-amber-300 font-semibold mb-4">
                هل ترغب في امتلاك نظاماً برمجياً أو تطبيقاً؟
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                نحن في "رواج الأعمال" نساعدك في تبسيط وبناء أنظمتك البرمجية المعقدة، محولين التحديات التقنية إلى أدوات نمو فعالة تخدم أهدافك وتسهل حياة عملائك.
              </p>
              
              <div className="space-y-4 pt-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-amber-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-white mb-1">تصميم وتطوير أنظمة ذكية</h4>
                    <p className="text-gray-300 text-sm">أنظمة مخصصة تدعم اتخاذ القرار وتؤتمت العمليات المعقدة واجهات مستخدم (UI) عصرية وسهلة.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-amber-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-white mb-1">ميزة تنافسية مستقبلية</h4>
                    <p className="text-gray-300 text-sm">منح عملك ميزة تنافسية فائقة في السوق بناء معماريات برمجية قابلة للتوسع.</p>
                  </div>
                </div>
              </div>
              
              <Button
                size="lg"
                className="bg-amber-500 text-white hover:bg-amber-600 font-bold mt-4"
              >
                <ArrowRight className="ml-2 h-5 w-5" />
                اكتشف حلولنا التقنية
              </Button>
            </div>
            <div className="hidden md:block">
              <div className="rounded-2xl overflow-hidden border border-amber-500/30 shadow-2xl shadow-amber-500/20">
                <img src="https://d2xsxph8kpxj0f.cloudfront.net/310519663361935296/47pcYTvk4edVubptZzTUus/report_d6e3247a.jpg" alt="تطبيق التقارير" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-12 md:py-16 lg:py-20 border-t border-border/50">
        <div className="container mx-auto">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl text-center">قصص نجاح صنعنا فيها الرواج</h2>
            <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto">
              نترجم الأرقام إلى واقع، ونحول الأفكار إلى واجهات رقمية ملهمة. كل مشروع يعكس التزامنا بتحقيق نتائج ملموسة تتجاوز التوقعات.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {portfolio.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={index}
                  className="rounded-xl border border-border/50 bg-gradient-to-br from-card to-card/80 p-6 shadow-lg shadow-black/10 transition-all duration-300 ease-in-out hover:shadow-2xl hover:shadow-accent/20 hover:border-accent/50 group cursor-pointer overflow-hidden relative flex flex-col"
                >
                  {/* Background decoration */}
                  <div className="absolute -top-12 -right-12 h-32 w-32 bg-accent/10 rounded-full blur-3xl group-hover:bg-accent/20 transition-all duration-300" />
                  
                  {/* Icon */}
                  <div className="mb-4 flex items-center justify-between relative z-10">
                    <div className="rounded-lg bg-accent/20 p-3">
                      <IconComponent className="h-6 w-6 text-accent" />
                    </div>
                    <span className="text-xs font-bold text-accent bg-accent/10 px-3 py-1 rounded-full">
                      {item.achievement}
                    </span>
                  </div>
                  
                  {/* Content */}
                  <div className="relative z-10 flex-1">
                    <h3 className="mb-2 font-bold text-lg">{item.title}</h3>
                    <p className="text-xs text-accent mb-3 font-medium">{item.category}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                  </div>

                  {/* Link Button */}
                  {item.link && (
                    <div className="relative z-10 mt-6 pt-4 border-t border-border/30">
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-accent hover:text-accent/80 font-semibold transition-all duration-300 hover:gap-3"
                      >
                        <span>اكتشف المنصة</span>
                        <ArrowRight className="h-4 w-4" />
                      </a>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contact" className="py-12 md:py-16 lg:py-20 border-t border-border/50 bg-card/50">
        <div className="container mx-auto">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl text-center">
              هل أنت مستعد لتبدأ رحلة الرواج؟
            </h2>
            <p className="text-lg text-muted-foreground text-center">
              أرسل لنا طلبك الآن وسنتواصل معك قريباً
            </p>
          </div>

          <div className="mx-auto max-w-2xl">
            <div className="rounded-xl border border-border/50 bg-card p-6 shadow-lg shadow-black/10 transition-all duration-300 ease-in-out hover:shadow-2xl hover:shadow-black/15 hover:border-accent/30">
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      الاسم الكامل *
                    </label>
                    <Input
                      name="name"
                      value={formData.name}
                      onChange={handleFormChange}
                      placeholder="أدخل اسمك"
                      className="bg-background"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      رقم الجوال *
                    </label>
                    <Input
                      name="phone"
                      value={formData.phone}
                      onChange={handleFormChange}
                      placeholder="أدخل رقم جوالك"
                      className="bg-background"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    نوع الخدمة المطلوبة *
                  </label>
                  <Select value={formData.service} onValueChange={handleServiceChange}>
                    <SelectTrigger className="bg-background">
                      <SelectValue placeholder="اختر الخدمة" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="marketing">التسويق الالكتروني والحملات الممولة</SelectItem>
                      <SelectItem value="seo">تحسين محركات البحث (SEO)</SelectItem>
                      <SelectItem value="branding">الهوية البصرية</SelectItem>
                      <SelectItem value="automation">أتمتة العمليات</SelectItem>
                      <SelectItem value="web-ecommerce">تصميم المواقع والتجارة الإلكترونية</SelectItem>
                      <SelectItem value="systems-apps">تطوير الأنظمة والتطبيقات</SelectItem>
                      <SelectItem value="other">خدمة أخرى</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    رسالتك
                  </label>
                  <Textarea
                    name="message"
                    value={formData.message}
                    onChange={handleFormChange}
                    placeholder="أخبرنا عن احتياجاتك..."
                    className="min-h-32 bg-background"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
                >
                  أرسل الطلب الآن
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 bg-card py-12">
        <div className="container mx-auto">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <h3 className="mb-4 text-lg font-bold text-gradient">
                رواج الأعمال
              </h3>
              <p className="text-sm text-muted-foreground">
                شريكك في الانتشار والنمو
              </p>
            </div>

            <div>
              <h4 className="mb-4 font-semibold">الروابط السريعة</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#about" className="hover:text-accent transition-all duration-300 ease-in-out">
                    من نحن
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-accent transition-all duration-300 ease-in-out">
                    الخدمات
                  </a>
                </li>
                <li>
                  <a href="#portfolio" className="hover:text-accent transition-all duration-300 ease-in-out">
                    أعمالنا
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4 font-semibold">تواصل معنا</h4>
              <div className="space-y-3 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  <a href="mailto:info@rawaj.com" className="hover:text-accent transition-all duration-300 ease-in-out">
                    info@rawaj.com
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <MessageCircle className="h-4 w-4" />
                  <a href="https://wa.me/966" className="hover:text-accent transition-all duration-300 ease-in-out">
                    +966 XX XXX XXXX
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  <span>الرياض، المملكة العربية السعودية</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="mb-4 font-semibold">تابعنا</h4>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="rounded-full bg-accent/10 p-2 text-accent hover:bg-accent/20 transition-all duration-300 ease-in-out"
                >
                  <Facebook className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="rounded-full bg-accent/10 p-2 text-accent hover:bg-accent/20 transition-all duration-300 ease-in-out"
                >
                  <Instagram className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="rounded-full bg-accent/10 p-2 text-accent hover:bg-accent/20 transition-all duration-300 ease-in-out"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="rounded-full bg-accent/10 p-2 text-accent hover:bg-accent/20 transition-all duration-300 ease-in-out"
                >
                  <Twitter className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-border/50 pt-8 text-center text-sm text-muted-foreground">
            <p>
              © 2026 رواج الأعمال. جميع الحقوق محفوظة. | السجل التجاري: XXXXXXXXXXXX
            </p>
          </div>
        </div>
      </footer>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/966"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 left-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-secondary text-secondary-foreground shadow-2xl shadow-black/15 transition-all duration-300 ease-in-out hover:scale-110"
        title="تواصل معنا عبر واتساب"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
    </div>
  );
}
