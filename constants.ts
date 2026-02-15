import { Question } from './types';

export const QUESTIONS: Question[] = [
  // Phase 1: Cute
  {
    id: 1,
    text: "من أبتسم فجأة بدون سبب… تحسين السبب إنتِ؟",
    phase: 'cute',
    options: [
      { text: "أكيد أني السبب 😌❤️", value: "yes" },
      { text: "حتى لو مو أني… أتمنى أكون 🤍", value: "maybe" }
    ]
  },
  {
    id: 2,
    text: "تحسين قلبي يدك أسرع من يذكر اسمج؟",
    phase: 'cute',
    options: [
      { text: "يدك لأن يحبك ❤️", value: "yes" },
      { text: "وأني قلبي يدك أكثر 🌸", value: "me_too" }
    ]
  },
  // Phase 2: Connection
  {
    id: 3,
    text: "لو نرجع لأول يوم تعرّفنا بيه… تختاريني مرة ثانية؟",
    phase: 'connection',
    options: [
      { text: "أختارك ألف مرة ❤️", value: "yes" },
      { text: "أختارك بكل مرة بدون تفكير 🤍", value: "always" }
    ]
  },
  {
    id: 4,
    text: "إذا غبت عنج ساعة… تحسين شي ناقص؟",
    phase: 'connection',
    options: [
      { text: "إي يصير اليوم مو كامل 💞", value: "yes" },
      { text: "وجودك هو الكمال 🌹", value: "perfect" }
    ]
  },
  // Phase 3: Safety
  {
    id: 5,
    text: "من أگلك تعبت… تحسين لازم تكونين أول وحدة أفضفض إلها؟",
    phase: 'safety',
    options: [
      { text: "وأني أكون سكنك 🤍", value: "home" },
      { text: "حضني إلك قبل أي شي ❤️", value: "hug" }
    ]
  },
  {
    id: 6,
    text: "إذا الدنيا كلها صارت ضدنا… تبقين تختاريني؟",
    phase: 'safety',
    options: [
      { text: "أختارك ضد الدنيا كلها 🌎❤️", value: "world" },
      { text: "أنت دنيتي كلها 🤍", value: "my_world" }
    ]
  },
  // Phase 4: Need
  {
    id: 7,
    text: "تحسين حياتي بدونج راح تكون شلون؟",
    phase: 'need',
    options: [
      { text: "ما أتخيلها أصلاً 😢❤️", value: "cant_imagine" },
      { text: "أنت روحي… شلون بدون روح؟ 🤍", value: "soul" }
    ]
  },
  {
    id: 8,
    text: "لو خيروج بين قلبي وبين أي شي ثاني…",
    phase: 'need',
    options: [
      { text: "أختار قلبك فوراً ❤️", value: "heart" },
      { text: "أختارك بدون شروط 🤍", value: "unconditional" }
    ]
  },
  // Phase 5: Peak (Q9)
  {
    id: 9,
    text: "وتقبلين أكون الشخص اللي تمشين وياه باقي عمرك… مو بس حبيب، بس روح لروح؟",
    phase: 'peak',
    options: [
      { text: "أمشي وراك العمر كله يا عمري ❤️", value: "forever" },
      { text: "أريدك بكل سنيني الجاية 🤍", value: "future" }
    ]
  }
];

export const AUDIO_URL = "https://cdn.pixabay.com/download/audio/2022/10/14/audio_9939f792cb.mp3?filename=piano-moment-119868.mp3"; // Royalty free gentle piano
