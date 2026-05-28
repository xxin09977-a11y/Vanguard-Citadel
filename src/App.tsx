import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Shield, 
  Calendar, 
  Award, 
  User, 
  RotateCcw, 
  Check, 
  X, 
  RefreshCw, 
  AlertTriangle, 
  Edit3, 
  Clock, 
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Trash,
  Sun,
  Moon,
  Activity
} from 'lucide-react';

// --- TYPES & INTERFACES ---
interface DayLog {
  status: 'clean' | 'slip';
  journal?: string;
}

interface Quote {
  id: number;
  teaching: string;
  quote: string;
  quoteBurmese?: string;
  scienceLabel: string;
  scienceLabelBurmese?: string;
  scienceFact: string;
  scienceFactBurmese?: string;
}

type ThemeId = 'stone' | 'forest' | 'ocean';

interface ThemeConfig {
  name: string;
  dotBg: string;
  textAccent: string;
  textAccentMuted: string;
  textAccentLight: string;
  bgAccentMuted: string;
  bgAccentSparks: string;
  bgLabelBadge: string;
  bgButton: string;
  focusBorder: string;
  focusBorderMuted: string;
  ringToday: string;
  journalDot: string;
  notificationBoxBg: string;
  navItemActive: string;
  navActiveDot: string;
  profileRing: string;
  profileTier: string;
  sanctuaryVowBg: string;
  sanctuaryVowHeart: string;
  gradientBar: string;
  glowIcon: string;
  radialGradient: string;
  progressColorBg: string;
}

const THEMES: Record<ThemeId, ThemeConfig> = {
  stone: {
    name: "Sacred Stone",
    dotBg: "bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.5)]",
    textAccent: "text-amber-400",
    textAccentMuted: "text-amber-400/90",
    textAccentLight: "text-amber-200",
    bgAccentMuted: "bg-amber-500/10",
    bgAccentSparks: "bg-amber-500/20 text-amber-300 border border-amber-500/30",
    bgLabelBadge: "bg-amber-500/20 text-amber-300 border border-amber-500/30",
    bgButton: "bg-amber-500 hover:bg-amber-400 shadow-lg shadow-amber-500/20",
    focusBorder: "focus:border-amber-400",
    focusBorderMuted: "focus:border-amber-400/60",
    ringToday: "ring-2 ring-amber-400 shadow-[0_0_15px_rgba(251,191,36,0.4)]",
    journalDot: "bg-amber-400",
    notificationBoxBg: "bg-amber-500/10 border border-amber-500/20 text-amber-200",
    navItemActive: "text-amber-400 stroke-[2.5] drop-shadow-[0_0_5px_rgba(251,191,36,0.5)]",
    navActiveDot: "bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.6)]",
    profileRing: "ring-2 ring-amber-400/30",
    profileTier: "text-amber-400",
    sanctuaryVowBg: "from-neutral-900 to-amber-900/20",
    sanctuaryVowHeart: "text-amber-400/80",
    gradientBar: "from-amber-600 to-amber-300",
    glowIcon: "filter drop-shadow-[0_0_8px_rgba(251,191,36,0.4)]",
    radialGradient: "from-amber-400/15",
    progressColorBg: "bg-amber-400",
  },
  forest: {
    name: "Ancient Forest",
    dotBg: "bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.5)]",
    textAccent: "text-emerald-400",
    textAccentMuted: "text-emerald-400/90",
    textAccentLight: "text-emerald-200",
    bgAccentMuted: "bg-emerald-500/10",
    bgAccentSparks: "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30",
    bgLabelBadge: "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30",
    bgButton: "bg-emerald-500 hover:bg-emerald-400 shadow-lg shadow-emerald-500/20",
    focusBorder: "focus:border-emerald-400",
    focusBorderMuted: "focus:border-emerald-400/60",
    ringToday: "ring-2 ring-emerald-400 shadow-[0_0_15px_rgba(52,211,153,0.4)]",
    journalDot: "bg-emerald-400",
    notificationBoxBg: "bg-emerald-500/10 border border-emerald-500/20 text-emerald-200",
    navItemActive: "text-emerald-400 stroke-[2.5] drop-shadow-[0_0_5px_rgba(52,211,153,0.5)]",
    navActiveDot: "bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.6)]",
    profileRing: "ring-2 ring-emerald-400/30",
    profileTier: "text-emerald-400",
    sanctuaryVowBg: "from-neutral-900 to-emerald-900/20",
    sanctuaryVowHeart: "text-emerald-400/80",
    gradientBar: "from-emerald-600 to-emerald-300",
    glowIcon: "filter drop-shadow-[0_0_8px_rgba(52,211,153,0.4)]",
    radialGradient: "from-emerald-400/15",
    progressColorBg: "bg-emerald-400",
  },
  ocean: {
    name: "Deep Ocean",
    dotBg: "bg-indigo-400 shadow-[0_0_12px_rgba(129,140,248,0.5)]",
    textAccent: "text-indigo-400",
    textAccentMuted: "text-indigo-400/90",
    textAccentLight: "text-indigo-200",
    bgAccentMuted: "bg-indigo-500/10",
    bgAccentSparks: "bg-indigo-500/20 text-indigo-300 border border-indigo-500/30",
    bgLabelBadge: "bg-indigo-500/20 text-indigo-300 border border-indigo-500/30",
    bgButton: "bg-indigo-500 hover:bg-indigo-400 shadow-lg shadow-indigo-500/20",
    focusBorder: "focus:border-indigo-400",
    focusBorderMuted: "focus:border-indigo-400/60",
    ringToday: "ring-2 ring-indigo-400 shadow-[0_0_15px_rgba(129,140,248,0.4)]",
    journalDot: "bg-indigo-400",
    notificationBoxBg: "bg-indigo-500/10 border border-indigo-500/20 text-indigo-200",
    navItemActive: "text-indigo-400 stroke-[2.5] drop-shadow-[0_0_5px_rgba(129,140,248,0.5)]",
    navActiveDot: "bg-indigo-400 shadow-[0_0_10px_rgba(129,140,248,0.6)]",
    profileRing: "ring-2 ring-indigo-400/30",
    profileTier: "text-indigo-400",
    sanctuaryVowBg: "from-neutral-900 to-indigo-900/20",
    sanctuaryVowHeart: "text-indigo-400/80",
    gradientBar: "from-indigo-600 to-indigo-300",
    glowIcon: "filter drop-shadow-[0_0_8px_rgba(129,140,248,0.4)]",
    radialGradient: "from-indigo-400/15",
    progressColorBg: "bg-indigo-400",
  },
};

// --- CALM & CLEAN QUOTES ---
const OFF_LINE_WISDOM: Quote[] = [
  {
    id: 1,
    teaching: "Buddhist Teaching",
    quote: "“Though one may conquer a thousand times a thousand men in battle, yet he indeed is the noblest victor who conquers himself.” — Dhammapada 103",
    quoteBurmese: "“စစ်မြေပြင်တွင် လူပေါင်းသိန်းသန်းမက အောင်နိုင်သူထက် မိမိကိုယ်ကို အောင်နိုင်သူသည်သာ အမွန်မြတ်ဆုံး စစ်မှန်သော အောင်နိုင်သူ ဖြစ်၏။” — ဓမ္မပဒ ၁၀၃",
    scienceLabel: "Neuroscience Benefit",
    scienceLabelBurmese: "ဦးနှောက်နှင့် အာရုံကြောဆိုင်ရာ အကျိုးကျေးဇူး",
    scienceFact: "Dopamine Receptor Up-regulation: Overcoming compulsive instant-gratification loops rewires the brain's reward pathways, drastically increasing baseline focus, drive, and mental clarity.",
    scienceFactBurmese: "Dopamine Receptor များ မြင့်မားလာခြင်း - ချက်ချင်းလက်ငင်း စိတ်ကျေနပ်မှုကို ရှာဖွေတတ်သော အလေ့အကျင့်ဆိုးများကို ကျော်လွှားခြင်းက ဦးနှောက်၏ ဆုလာဘ်လမ်းကြောင်းများကို ပြန်လည်ပြုပြင်ပေးပြီး အာရုံစူးစိုက်မှု၊ တက်ကြွမှုနှင့် စိတ်ကြည်လင်မှုကို သိသိသာသာ တိုးတက်စေသည်။"
  },
  {
    id: 2,
    teaching: "Buddhist Teaching",
    quote: "“When the mind is guarded, body and speech are also guarded.” — Buddha (Majjhima Nikaya)",
    quoteBurmese: "“စိတ်ကို စောင့်ရှောက်သောအခါ၊ ကိုယ်နှင့် နှုတ်ကိုလည်း စောင့်ရှောက်ပြီး ဖြစ်၏။” — ဗုဒ္ဓ (မဇ္ဈိမနိကာယ်)",
    scienceLabel: "Neuroscience Benefit",
    scienceLabelBurmese: "ဦးနှောက်နှင့် အာရုံကြောဆိုင်ရာ အကျိုးကျေးဇူး",
    scienceFact: "Prefrontal Cortex Strengthening: Conscious impulse inhibition thickens gray matter in the prefrontal cortex, enhancing executive dysfunction recovery, emotional regulation, and deep willpower.",
    scienceFactBurmese: "Prefrontal Cortex ပိုမိုခိုင်မာလာခြင်း - မိမိကိုယ်ကို ထိန်းချုပ်နိုင်စွမ်း မြင့်မားလာခြင်းသည် ဦးနှောက်ရှေ့ပိုင်းရှိ Gray Matter ကို ပိုမိုထူထဲလာစေပြီး စိတ်ခံစားချက်ကို ကောင်းမွန်စွာ ထိန်းချုပ်နိုင်စေခြင်းနှင့် စိတ်ဓာတ်ခွန်အားကို တိုးတက်စေသည်။"
  },
  {
    id: 3,
    teaching: "Buddhist Teaching",
    quote: "“Irrigators regulate the waters; fletcher's straighten the arrow; wise men control themselves.” — Dhammapada 80",
    quoteBurmese: "“ရေသွယ်သမားတို့သည် ရေကို အလိုရှိရာ ဆောင်ယူကြကုန်၏။ မြားသမားတို့သည် မြားကို ဖြောင့်အောင် ပြုကြကုန်၏။ လက်သမားတို့သည် သစ်ကို ဖြောင့်အောင် ပြုကြကုန်၏။ ပညာရှိတို့သည် မိမိကိုယ်ကို ဆုံးမကြကုန်၏။” — ဓမ္မပဒ ၈၀",
    scienceLabel: "Neuroscience Benefit",
    scienceLabelBurmese: "ဦးနှောက်နှင့် အာရုံကြောဆိုင်ရာ အကျိုးကျေးဇူး",
    scienceFact: "Neuroplasticity Mastery: Diverting raw physical energy away from short-circuit dopamine loops and redirecting it into high-value cognitive creative tasks permanently rewires neural pathways for elite performance.",
    scienceFactBurmese: "Neuroplasticity ကို အသုံးချနိုင်ခြင်း - ရုပ်ပိုင်းဆိုင်ရာ စွမ်းအင်များကို အကျိုးမဲ့သော Dopamine လမ်းကြောင်းများမှ လွှဲပြောင်းပြီး အကျိုးရှိသော ဖန်တီးမှုဆိုင်ရာ အလုပ်များတွင် အသုံးချခြင်းက ဦးနှောက်၏ အာရုံကြောလမ်းကြောင်းများကို စွမ်းဆောင်ရည်မြင့်မားစေရန် ထာဝရပြုပြင်ပေးသည်။"
  },
  {
    id: 4,
    teaching: "Stoic Teaching",
    quote: "“No man is free who is not master of himself.” — Epictetus",
    scienceLabel: "Neuroscientific Benefit",
    scienceFact: "Autonomic Nervous System Regulation: Volitional state control optimizes heart rate variability (HRV), promoting high-stress adaptability and lowering overall cortisol levels."
  },
  {
    id: 5,
    teaching: "Buddhist Teaching",
    quote: "“To conquer oneself is a greater task than conquering others.” — Buddha, Dhammapada",
    quoteBurmese: "“မိမိကိုယ်ကို အောင်နိုင်ခြင်းသည် သူတစ်ပါးကို အောင်နိုင်ခြင်းထက် သာလွန်မွန်မြတ်သော အလုပ်ဖြစ်၏။” — ဗုဒ္ဓ၊ ဓမ္မပဒ",
    scienceLabel: "Neuroscience Benefit",
    scienceLabelBurmese: "ဦးနှောက်နှင့် အာရုံကြောဆိုင်ရာ အကျိုးကျေးဇူး",
    scienceFact: "Default Mode Network (DMN) Deactivation: Mindfulness practices suppress the hyperactive DMN, reducing ruminative self-referential thoughts and anxiety-inducing loops.",
    scienceFactBurmese: "Default Mode Network (DMN) ကို လျှော့ချပေးခြင်း - သတိပဋ္ဌာန်ကျင့်စဉ်များက အလွန်အမင်းတက်ကြွနေသော DMN ကို ထိန်းချုပ်ပေးပြီး မိမိကိုယ်ကို အပြစ်တင်ခြင်းနှင့် စိုးရိမ်ပူပန်ခြင်းဖြစ်စေသော အတွေးသံသရာများကို လျှော့ချပေးသည်။"
  },
  {
    id: 6,
    teaching: "Stoic Teaching",
    quote: "“The soul becomes dyed with the color of its thoughts.” — Marcus Aurelius, Meditations",
    scienceLabel: "Neuroscience Benefit",
    scienceFact: "Hebbian Theory Reinforcement: Synaptic pruning eliminates under-utilized negative thought patterns, allowing positive, focused pathways to be physically strengthened."
  },
  {
    id: 7,
    teaching: "Buddhist Teaching",
    quote: "“Ardently do today what must be done. Who knows? Tomorrow, death comes.” — Bhaddekaratta Sutta",
    scienceLabel: "Neuroscientific Benefit",
    scienceFact: "Temporal Discounting Recalibration: Valuing immediate long-term choices over short-term gratification alters neural computations in the ventromedial prefrontal cortex (vmPFC)."
  },
  {
    id: 8,
    teaching: "Stoic Teaching",
    quote: "“We suffer more often in imagination than in reality.” — Seneca, Letters from a Stoic",
    scienceLabel: "Neuroscience Benefit",
    scienceFact: "Amygdala Downregulation: Distinguishing real threats from projections calms the limbic system, halting the unnecessary cascade of stress hormones."
  },
  {
    id: 9,
    teaching: "Buddhist Teaching",
    quote: "“By effort, earnestness, discipline, and self-control let the wise person make for himself an island which no flood can overwhelm.” — Dhammapada 25",
    scienceLabel: "Neuroscientific Benefit",
    scienceFact: "Hippocampal Neurogenesis: Rigorous mental discipline combined with low stress promotes neural stem cell differentiation, enhancing memory retention."
  },
  {
    id: 10,
    teaching: "Stoic Teaching",
    quote: "“If you are distressed by anything external, the pain is not due to the thing itself, but to your estimate of it.” — Marcus Aurelius",
    scienceLabel: "Cognitive Reappraisal",
    scienceFact: "Prefrontal-Amygdala Coupling: Actively reinterpreting negative stimuli engages high-level frontal structures to damp down emotional signals from lower subcortical regions."
  },
  {
    id: 11,
    teaching: "Buddhist Teaching",
    quote: "“He who can guide his anger like a rolling chariot, I call a true driver; others only hold the reins.” — Dhammapada 222",
    quoteBurmese: "“ဖြစ်ပေါ်လာသော ဒေါသကို ပြေးလွှားနေသော ရထားကဲ့သို့ ဟန့်တားနိုင်သောသူကိုသာ ငါဘုရားသည် ရထားထိန်းဟု ခေါ်ဆို၏၊ အခြားသောသူတို့ကား ဇက်ကြိုးကို ကိုင်ထားရုံသာ ရှိကြကုန်၏။” — ဓမ္မပဒ ၂၂၂",
    scienceLabel: "Neurobiology of Self-Regulation",
    scienceLabelBurmese: "ဦးနှောက်နှင့် အာရုံကြောဆိုင်ရာ အကျိုးကျေးဇူး",
    scienceFact: "Anterior Cingulate Cortex Activation: Enhances somatic impulse control, allowing the brain to pause and override motoric actions generated in moments of high emotional volatility.",
    scienceFactBurmese: "Anterior Cingulate Cortex တက်ကြွလာခြင်း - နိုးကြားသော စိတ်လှုပ်ရှားမှုများအတွင်း ဖြစ်ပေါ်လာသော စိတ်အလိုလိုက်လိုစိတ်ကို ရပ်တန့်ကာ ဦးနှောက်မှ ထိန်းချုပ်နိုင်စွမ်းကို မြင့်မားစေသည်။"
  },
  {
    id: 12,
    teaching: "Stoic Teaching",
    quote: "“Associate with people who are likely to improve you.” — Seneca",
    scienceLabel: "Social Mirroring Dynamics",
    scienceFact: "Mirror Neuron System Tuning: Spending time with high-integrity peers fires identical internal neural representations, copying their habits and level of focus."
  },
  {
    id: 13,
    teaching: "Buddhist Teaching",
    quote: "“Let none find fault with others, let none see the omissions and commissions of others. But let one see one’s own deeds done and undone.” — Dhammapada 50",
    scienceLabel: "Metacognitive Processing",
    scienceFact: "Insular Cortex Mastery: Tuning attentional focus inward increases self-awareness and self-correction, driving personal accountability while preserving emotional bandwidth."
  },
  {
    id: 14,
    teaching: "Stoic Teaching",
    quote: "“First say to yourself what you would be; and then do what you have to do.” — Epictetus",
    scienceLabel: "Neuroscience of Goal Priming",
    scienceFact: "Reticular Activating System (RAS) Calibration: Conscious goal formulation filters sensory inputs to isolate high-value opportunities aligned with your personal targets."
  },
  {
    id: 15,
    teaching: "Buddhist Teaching",
    quote: "“There is no fire like passion, no crime like hatred, no sorrow like separation, no disease like greed, and no peace like Nirvana.” — Dhammapada 202",
    quoteBurmese: "“ရာဂနှင့် တူသောမီးသည် မရှိ၊ ဒေါသနှင့် တူသောအပြစ်သည် မရှိ၊ ခန္ဓာနှင့် တူသောဆင်းရဲသည် မရှိ၊ နိဗ္ဗာန်နှင့် တူသော ချမ်းသာသည် မရှိ။” — ဓမ္မပဒ ၂၀၂",
    scienceLabel: "Neurochemical Reset",
    scienceLabelBurmese: "ဦးနှောက်နှင့် အာရုံကြောဆိုင်ရာ အကျိုးကျေးဇူး",
    scienceFact: "Mesolimbic Dopamine Stabilization: Renouncing compulsive urges shifts the brain away from volatile dopamine spikes, restoring high baseline sensitivity and enduring contentment.",
    scienceFactBurmese: "Mesolimbic Dopamine တည်ငြိမ်လာခြင်း - အတင်းအကျပ်ဖြစ်ပေါ်သော တောင့်တမှုများကို စွန့်လွှတ်ခြင်းက ဦးနှောက်ကို မတည်ငြိမ်သော Dopamine မြင့်တက်မှုများမှ ကာကွယ်ပေးပြီး မြင့်မားသော အခြေခံအာရုံခံစားမှုနှင့် ရေရှည်တည်တံ့သော စိတ်ကျေနပ်မှုကို ပြန်လည်ရရှိစေသည်။"
  },
  {
    id: 16,
    teaching: "Stoic Teaching",
    quote: "“Ignorance is the cause of fear.” — Seneca",
    scienceLabel: "Cortical Mastery over Fear",
    scienceFact: "Orbitofrontal Cortex Execution: Rational analysis of underlying fears structures the neural signaling pathways, allowing superior rational thinking to calm panic state centers."
  },
  {
    id: 17,
    teaching: "Buddhist Teaching",
    quote: "“Look not to the faults of others... but focus instead on your own efforts.” — Buddha, Dhammapada 50",
    scienceLabel: "Attentional Control Training",
    scienceFact: "Fronto-parietal Network Stabilization: Relinquishing social comparisons saves considerable frontal processing resources, translating directly to elite singular focus."
  },
  {
    id: 18,
    teaching: "Stoic Teaching",
    quote: "“You have power over your mind - not outside events. Realize this, and you will find strength.” — Marcus Aurelius",
    scienceLabel: "Locus of Control Reinforcement",
    scienceFact: "Striatal Striatum Activity: Cultivating an internal locus of control activates the ventral striatum, increasing intrinsic motivation, resilience, and general energy levels."
  },
  {
    id: 19,
    teaching: "Buddhist Teaching",
    quote: "“One is one's own refuge, who else could be the refuge? With self well-tamed, one obtains a refuge hard to find.” — Dhammapada 160",
    scienceLabel: "Neuroendocrine Resilience",
    scienceFact: "HPA Axis Stabilization: Developing rigorous reliance on structured internal systems protects the body from chronic stress, stabilizing cortisol and adrenaline levels."
  },
  {
    id: 20,
    teaching: "Stoic Teaching",
    quote: "“Difficulties strengthen the mind, as labor does the body.” — Seneca",
    scienceLabel: "Brain-Derived Neurotrophic Factor (BDNF)",
    scienceFact: "BDNF Up-regulation: Voluntary exposure to mental and physical challenges initiates cellular recovery processes, promoting dense neural cell survival and plasticity."
  },
  {
    id: 21,
    teaching: "Buddhist Teaching",
    quote: "“Mind precedes all mental states. Mind is their chief; they are mind-made.” — Dhammapada 1",
    quoteBurmese: "“တရားအားလုံးတို့သည် စိတ်လျှင် ရှေ့သွားရှိကုန်၏၊ စိတ်လျှင် အကြီးအမှူးရှိကုန်၏၊ စိတ်ဖြင့်သာ ပြီးကုန်၏။” — ဓမ္မပဒ ၁",
    scienceLabel: "Neurobiology of Intent",
    scienceLabelBurmese: "ဦးနှောက်နှင့် အာရုံကြောဆိုင်ရာ အကျိုးကျေးဇူး",
    scienceFact: "Top-Down Attentional Bias: Clear, intentional thoughts change sensory processing networks at initial levels, literally filtering the physical reality you perceive.",
    scienceFactBurmese: "Top-Down Attentional Bias - ရှင်းလင်းပြတ်သားသော ရည်ရွယ်ချက်ရှိသော အတွေးများသည် အာရုံခံစားမှုဆိုင်ရာ ကွန်ရက်များကို ပြောင်းလဲစေပြီး သင်မြင်တွေ့ရသော ရုပ်ပိုင်းဆိုင်ရာ လက်တွေ့ဘဝကို စစ်ထုတ်ပေးသည်။"
  },
  {
    id: 22,
    teaching: "Stoic Teaching",
    quote: "“Wealth consists not in having great possessions, but in having few wants.” — Epictetus",
    scienceLabel: "Dopaminergic Baseline Reset",
    scienceFact: "Dopamine Receptor Density: Curbing endless sensory seeking up-regulates the quantity of active D2 dopamine receptors, raising joy derived from simpler stimuli."
  },
  {
    id: 23,
    teaching: "Buddhist Teaching",
    quote: "“There is no path to happiness: happiness is the path.” — Buddha",
    scienceLabel: "Serotonergic Circuit Optimization",
    scienceFact: "Serotonin Transmitter Regulation: Present-moment mindfulness raises baseline serotonin availability inside the prefrontal cortex, enhancing emotional resilience."
  },
  {
    id: 24,
    teaching: "Stoic Teaching",
    quote: "“A gem cannot be polished without friction, nor a man perfected without trials.” — Seneca",
    scienceLabel: "Strengthening of Myelin Sheaths",
    scienceFact: "Oligodendrocyte Action: Deliberate, repetitive training through challenging obstacles stimulates myelin generation, increasing signal conduction velocity across neural channels."
  },
  {
    id: 25,
    teaching: "Buddhist Teaching",
    quote: "“Delight in heedfulness! Guard well your thoughts!” — Dhammapada 327",
    scienceLabel: "Executive Function Strengthening",
    scienceFact: "Salience Network Optimization: Deliberate, focused control over stray thoughts enhances the functional connection between the anterior insula and the prefrontal cortex."
  },
  {
    id: 26,
    teaching: "Stoic Teaching",
    quote: "“Begin at once to live, and count each separate day as a separate life.” — Seneca",
    scienceLabel: "Habit Stacking & Chunking",
    scienceFact: "Basal Ganglia Efficiency: Viewing the present day as a clean, complete sequence minimizes global cognitive demand, allowing high-performance habits to deploy without friction."
  },
  {
    id: 27,
    teaching: "Buddhist Teaching",
    quote: "“Quiet mind is the supreme wealth.” — Sutta Nipata",
    scienceLabel: "Alpha Brainwave Coherence",
    scienceFact: "Alpha Wave Generation: Cultivating deep mental stillness stimulates 8-12Hz alpha brainwaves, promoting a state of relaxed awareness, creative flow, and calm rest."
  },
  {
    id: 28,
    teaching: "Stoic Teaching",
    quote: "“We are lightened by our sacrifices, as we are weighted down by our indulgence.” — Seneca",
    scienceLabel: "Beta-Endorphin Release",
    scienceFact: "Endogenous Opioid Adaptation: Choosing hard work and discipline over instant pleasure triggers natural endorphin release, raising the active pain and endurance threshold."
  },
  {
    id: 29,
    teaching: "Buddhist Teaching",
    quote: "“Better than a thousand hollow words, is one word that brings peace.” — Dhammapada 100",
    scienceLabel: "Parasympathetic Nervous System Shift",
    scienceFact: "Vagus Nerve Stimulation: Calming continuous speech and chaotic mental noise lowers the heart rate, reducing blood pressure and supporting cellular healing."
  },
  {
    id: 30,
    teaching: "Stoic Teaching",
    quote: "“Luck is what happens when preparation meets opportunity.” — Seneca",
    scienceLabel: "Cognitive Flexbility Enhancement",
    scienceFact: "Associative Network Growth: Maintaining solid mental structure increases long-term potentiation (LTP) in the neocortex, enabling fast synthesis of new concepts."
  },
  {
    id: 31,
    teaching: "Buddhist Teaching",
    quote: "“The root of suffering is attachment.” — Buddha",
    scienceLabel: "Reward Prediction Error Mechanics",
    scienceFact: "Midbrain Dopamine Regulation: Releasing strict emotional attachment to specific expectations stabilizes reward-prediction computations, preventing motivational crashes."
  },
  {
    id: 32,
    teaching: "Stoic Teaching",
    quote: "“If a man knows not to which port he sails, no wind is favorable.” — Seneca",
    scienceLabel: "Goal-Oriented Attention",
    scienceFact: "Dorsolateral Prefrontal Cortex (dlPFC) Focus: Articulating hyper-clear targets allows the dlPFC to maintain sustained attention while successfully ignoring distractions."
  },
  {
    id: 33,
    teaching: "Buddhist Teaching",
    quote: "“To be self-controlled, contented, and clean is the source of great happiness.” — Buddha",
    scienceLabel: "Neurogenesis in the Dentate Gyrus",
    scienceFact: "Hippocampal Neuroplasticity: Living in an organized, clean, and self-controlled environment acts as a positive sensory enrichment factor, supporting new neuron growth."
  },
  {
    id: 34,
    teaching: "Stoic Teaching",
    quote: "“Control your passions lest they control you.” — Epictetus",
    scienceLabel: "Limbic System Balance",
    scienceFact: "Subgenual Anterior Cingulate Cortex: Conscious emotional monitoring strengthens rational top-down pathways over hyperactive evolutionary impulses."
  },
  {
    id: 35,
    teaching: "Buddhist Teaching",
    quote: "“Purity and impurity depend on oneself; no one can purify another.” — Dhammapada 165",
    quoteBurmese: "“သန့်ရှင်းခြင်း မသန့်ရှင်းခြင်းသည် မိမိကိုယ်တိုင်ပေါ်၌သာ တည်၏။ တစ်ဦးတစ်ယောက်သည် အခြားသူတစ်ဦးကို သန့်ရှင်းအောင် မပြုနိုင်။” — ဓမ္မပဒ ၁၆၅",
    scienceLabel: "Neuroscience of Personal Agency",
    scienceLabelBurmese: "ဦးနှောက်နှင့် အာရုံကြောဆိုင်ရာ အကျိုးကျေးဇူး",
    scienceFact: "Endogenous Locus of Control: Taking complete ownership of thoughts increases dopamine production in the striatum, which powers resilient grit and stamina.",
    scienceFactBurmese: "Endogenous Locus of Control - အတွေးများကို အပြည့်အဝ တာဝန်ယူခြင်းက စိတ်အားထက်သန်မှုနှင့် ခံနိုင်ရည်ကို ဖြစ်စေသော Dopamine ထုတ်လုပ်မှုကို တိုးမြှင့်ပေးသည်။"
  },
  {
    id: 36,
    teaching: "Stoic Teaching",
    quote: "“He is a wise man who does not grieve for the things which he has not, but rejoices for those which he has.” — Epictetus",
    scienceLabel: "Gratitude Chemistry",
    scienceFact: "Dopamine-Oxytocin Synergistic Uplift: Conscious gratitude releases a powerful chemical blend that lowers anxiety metrics and boosts systemic well-being."
  },
  {
    id: 37,
    teaching: "Buddhist Teaching",
    quote: "“Peace comes from within. Do not seek it without.” — Buddha",
    scienceLabel: "GABA Receptor Saturation",
    scienceFact: "GABA Transmitter Up-regulation: Deep meditation and self-reflection raise GABA levels, stabilizing electrical signaling in the brain to banish nervous tension."
  },
  {
    id: 38,
    teaching: "Stoic Teaching",
    quote: "“We are not interested in the facts, but in our opinion on them.” — Epictetus",
    scienceLabel: "Cortical Stimulus Re-indexing",
    scienceFact: "Superior Temporal Gyrus Recalibration: Redefining how you label difficult situations changes the emotional weight of memories stored in temporal brain maps."
  },
  {
    id: 39,
    teaching: "Buddhist Teaching",
    quote: "“With a quiet mind, listen to the breath; each exhale is a release of the past, each inhale is a step into life.” — Zen Proverb",
    scienceLabel: "Autonomic Balance",
    scienceFact: "Respiratory Sinus Arrhythmia (RSA): Slow, deep nasal breathing slows heart rate coordinates during exhalation, activating the rest-and-recover systems."
  },
  {
    id: 40,
    teaching: "Stoic Teaching",
    quote: "“It is not because things are difficult that we do not dare; it is because we do not dare that they are difficult.” — Seneca",
    scienceLabel: "Noradrenaline Threshold Training",
    scienceFact: "Locus Coeruleus Resilience: Facing daunting challenges strengthens the locus coeruleus, building mental power to operate with ease during high-adrenaline moments."
  },
  {
    id: 41,
    teaching: "Buddhist Teaching",
    quote: "“Just as a solid rock is not shaken by the storm, even so the wise are not affected by praise or blame.” — Dhammapada 81",
    scienceLabel: "Social Reward Desensitization",
    scienceFact: "Nucleus Accumbens Stability: Independence from external validation prevents dopamine volatility, keeping willpower secure under public judgment."
  },
  {
    id: 42,
    teaching: "Stoic Teaching",
    quote: "“No loss should be more severely felt than that of time.” — Zeno of Citium",
    scienceLabel: "Cognitive Resource Management",
    scienceFact: "Cortical Energy Conservation: Minimizing trivial choices saves glucose and oxygen in the prefrontal cortex, securing optimal fuel for elite creative work."
  },
  {
    id: 43,
    teaching: "Buddhist Teaching",
    quote: "“He who is quiet, quiet in speech and quiet in mind, is full of light.” — Buddha",
    scienceLabel: "Glutamatergic Excitability Suppression",
    scienceFact: "Glutamate Stabilization: Keeping vocal and mental noise minimal lowers brain excitability states, protecting against systemic brain fog and burnout."
  },
  {
    id: 44,
    teaching: "Stoic Teaching",
    quote: "“The best revenge is to be unlike him who performed the injury.” — Marcus Aurelius",
    scienceLabel: "De-escalation of Conflict Circuits",
    scienceFact: "Limbic Inhibition: Inhibiting hostile impulses blocks the amygdala-driven threat response loop, retaining optimal analytical control of your cognitive faculties."
  },
  {
    id: 45,
    teaching: "Buddhist Teaching",
    quote: "“Do not overrate what you have received, nor envy others. He who envies others does not obtain peace.” — Dhammapada 365",
    scienceLabel: "Anti-Comparison Adaptation",
    scienceFact: "Hypothalamic Restraint: Curbing envy blocks social stress programs, lowering blood pressure and protecting digestive and metabolic health."
  },
  {
    id: 46,
    teaching: "Stoic Teaching",
    quote: "“He is most powerful who has power over himself.” — Seneca",
    scienceLabel: "Prefrontal Cortical Integrity",
    scienceFact: "PFC Grey Matter Density: Practicing intentional impulse control raises grey matter density in the prefrontal cortex, enhancing executive willpower."
  },
  {
    id: 47,
    teaching: "Buddhist Teaching",
    quote: "“A disciplined mind brings happiness.” — Dhammapada 35",
    scienceLabel: "Dopamine Homeostasis Achievement",
    scienceFact: "Mesocortical Restoration: Self-discipline protects sensitive reward systems, elevating confidence and long-term daily satisfaction."
  },
  {
    id: 48,
    teaching: "Stoic Teaching",
    quote: "“Nothing is so wretched or foolish as to anticipate misfortune.” — Seneca",
    scienceLabel: "Anterior Insula Calm",
    scienceFact: "Reducing Anticipatory Anxiety: Avoiding catastrophizing down-regulates activity in the anterior insular cortex, protecting structural emotional equilibrium."
  },
  {
    id: 49,
    teaching: "Buddhist Teaching",
    quote: "“Conquer anger with non-anger. Conquer badness with goodness.” — Dhammapada 223",
    scienceLabel: "Vagal Tone Strengthening",
    scienceFact: "Heart-Brain Coordination: Responding to hostility with quiet patience improves vagal tone, lowering systemic inflammation and shielding arterial health."
  },
  {
    id: 50,
    teaching: "Stoic Teaching",
    quote: "“You should cherish the present moment as a pristine temple.” — Marcus Aurelius",
    scienceLabel: "Parietal Lobe Calibration",
    scienceFact: "Attentional Focus Allocation: Directing absolute focus to the immediate present blocks mental projection circuits, allowing highly polished action output."
  },
  {
    id: 51,
    teaching: "Buddhist Teaching",
    quote: "“When you watch the mind without judgment, the clouds clear and wisdom shines.” — Zen Master",
    scienceLabel: "Salience Network Balance",
    scienceFact: "Metacognitive Regulation: Non-judgmental monitoring of internal impulses decouples sensory urges from active physical behavior, improving mastery."
  },
  {
    id: 52,
    teaching: "Stoic Teaching",
    quote: "“We are too often driven by the phantom of future pleasure.” — Seneca",
    scienceLabel: "Dopamine Prediction Overrides",
    scienceFact: "Cognitive Signal Override: Unmasking immediate impulses prevents midbrain dopamine rushes from taking control of high-level motor planning."
  },
  {
    id: 53,
    teaching: "Buddhist Teaching",
    quote: "“Patience is the highest ascetic energy.” — Buddha, Dhammapada 184",
    quoteBurmese: "“သည်းခံခြင်းသည် အမြတ်ဆုံးသော အကျင့်မြတ်ဖြစ်၏။” — ဗုဒ္ဓ၊ ဓမ္မပဒ ၁၈၄",
    scienceLabel: "Delay Discounting Mastery",
    scienceLabelBurmese: "ဦးနှောက်နှင့် အာရုံကြောဆိုင်ရာ အကျိုးကျေးဇူး",
    scienceFact: "Fronto-Striatal Connectivity: Strengthening connections between the fronto-parietal networks and the striatum powers exceptional grit, stamina, and long-range vision.",
    scienceFactBurmese: "Fronto-Striatal ဆက်သွယ်မှုများ - ဦးနှောက်၏ အရှေ့ပိုင်းကွန်ရက်များနှင့် Striatum အကြား ချိတ်ဆက်မှုများကို ခိုင်မာစေခြင်းဖြင့် ထူးကဲသော ဇွဲလုံ့လ၊ ခံနိုင်ရည်နှင့် အနာဂတ်အမြင်များကို ပေးစွမ်းသည်။"
  }
];

const MM_QUOTES: Record<number, string> = {
  4: "“မိမိကိုယ်ကို မထိန်းချုပ်နိုင်သောသူသည် မည်သည့်အခါမှ လွတ်လပ်သူမဖြစ်နိုင်။” — အီပစ်တက်တပ်စ်",
  6: "“လူ၏စိတ်ဝိညာဉ်သည် သူတွေးတောသော အတွေးတို့၏ အရောင်အသွေးအတိုင်း ဖြစ်လာသည်။” — မားကပ်စ် အော်ရီလီယပ်စ်၊ မက်ဒီတေးရှင်း",
  7: "“ပြုလုပ်အပ်သော အမှုကိစ္စကို ယနေ့ပင် အားတက်သရော ပြုလုပ်ပါ။ မနက်ဖြန် သေမင်းလာမည်ကို မည်သူသိနိုင်မည်နည်း။” — ဘဒ္ဒေကရတ္တသုတ်",
  8: "“ကျွန်ုပ်တို့သည် လက်တွေ့ဘဝထက် စိတ်ကူးအတွေးထဲတွင် ပိုမိုခံစားရလေ့ရှိသည်။” — ဆီနီကာ၊ စာထုပ်များ",
  9: "“ဝီရိယရှိခြင်း၊ နိုးကြားခြင်း၊ စည်းကမ်းရှိခြင်းနှင့် မိမိကိုယ်ကို ထိန်းချုပ်ခြင်းတို့ဖြင့် ပညာရှိသည် မည်သည့်ရေလွှမ်းမိုးမှုမျှ မဖျက်ဆီးနိုင်သော ကျွန်းတစ်ကျွန်းကို တည်ဆောက်သင့်သည်။” — ဓမ္မပဒ ၂၅",
  10: "“ပြင်ပအရာတစ်ခုခုကြောင့် သင်စိတ်အနှောင့်အယှက်ဖြစ်ရပါက ၎င်းသည် ထိုအရာကြောင့်မဟုတ်ဘဲ ၎င်းအပေါ် သင့်အကဲဖြတ်မှုကြောင့်သာဖြစ်သည်။” — မားကပ်စ် အော်ရီလီယပ်စ်",
  12: "“သင့်ကို ပိုမိုကောင်းမွန်လာစေမည့် လူမျိုးများနှင့်သာ ပေါင်းသင်းပါ။” — ဆီနီကာ",
  13: "“သူတစ်ပါး၏ အပြစ်ကို မရှာပါနှင့်၊ သူတစ်ပါး ပျက်ကွက်မှုများကို မကြည့်ပါနှင့်။ မိမိကိုယ်တိုင် ပြုပြီး၊ မပြုပြီးသော အမှုများကိုသာ ကြည့်ပါ။” — ဓမ္မပဒ ၅၀",
  14: "“ပထမဦးစွာ သင်မည်သူဖြစ်ချင်သလဲဆိုသည်ကို ကိုယ့်ကိုယ်ကိုယ်ပြောပါ၊ ထို့နောက် လုပ်ဆောင်သင့်သည်များကို လုပ်ပါ။” — အီပစ်တက်တပ်စ်",
  16: "“မသိနားမလည်ခြင်းသည် ကြောက်ရွံ့ခြင်း၏ အကြောင်းရင်းဖြစ်၏။” — ဆီနီကာ",
  17: "“သူတစ်ပါး၏ အပြစ်များကို မကြည့်ဘဲ မိမိ၏ ကြိုးစားအားထုတ်မှုများကိုသာ အာရုံစိုက်ပါ။” — ဗုဒ္ဓ၊ ဓမ္မပဒ ၅၀",
  18: "“ပြင်ပဖြစ်ရပ်များကို မဟုတ်ဘဲ သင့်စိတ်ကို သင်ထိန်းချုပ်နိုင်သည်။ ဒါကိုသိလျှင် သင်ခွန်အားကို တွေ့လိမ့်မည်။” — မားကပ်စ် အော်ရီလီယပ်စ်",
  19: "“မိမိသည်သာ မိမိ၏ ကိုးကွယ်ရာဖြစ်၏။ အခြားမည်သူသည် ကိုးကွယ်ရာ ဖြစ်နိုင်အံ့နည်း။ မိမိကိုယ်ကို ကောင်းစွာဆုံးမပြီးက ခဲယဉ်းစွာရနိုင်သော ကိုးကွယ်ရာကို ရရှိသည်။” — ဓမ္မပဒ ၁၆၀",
  20: "“ကာယလေ့ကျင့်ခန်းက ခန္ဓာကိုယ်ကို သန်မာစေသလို၊ အခက်အခဲများက စိတ်ကို ခိုင်မာစေသည်။” — ဆီနီကာ",
  22: "“ချမ်းသာကြွယ်ဝခြင်းသည် ပိုင်ဆိုင်မှုများစွာရှိခြင်း မဟုတ်ဘဲ လိုအင်ဆန္ဒနည်းပါးခြင်းသာ ဖြစ်သည်။” — အီပစ်တက်တပ်စ်",
  23: "“ပျော်ရွှင်မှုဆီသို့ သွားသောလမ်းမရှိပါ၊ ပျော်ရွှင်မှုကိုယ်တိုင်ကသာ လမ်းဖြစ်ပါသည်။” — ဗုဒ္ဓ",
  24: "“ကျောက်မျက်ရတနာကို ပွတ်တိုက်ခြင်းမရှိဘဲ မချောမွေ့နိုင်သလို၊ လူတစ်ဦးကိုလည်း စမ်းသပ်မှုများမရှိဘဲ မပြည့်စုံစေနိုင်ပါ။” — ဆီနီကာ",
  25: "“မမေ့မလျော့သော သတိတရား၌ မွေ့လျော်ပါ! သင်၏ အတွေးများကို ကောင်းစွာ စောင့်ရှောက်ပါ!” — ဓမ္မပဒ ၃၂၇",
  26: "“ချက်ချင်း စတင်နေထိုင်ပါ၊ ဖြတ်သန်းရသော နေ့ရက်တိုင်းကို ဘဝသစ်တစ်ခုကဲ့သို့ မှတ်ယူပါ။” — ဆီနီကာ",
  27: "“ငြိမ်းချမ်းသောစိတ်သည်သာ အမွန်မြတ်ဆုံးသော ချမ်းသာကြွယ်ဝမှု ဖြစ်သည်။” — သုတ္တနိပါတ်",
  28: "“စွန့်လွှတ်စတေးခြင်းက ကျွန်ုပ်တို့ကို ပေါ့ပါးစေပြီး အလိုလိုက်ခြင်းက လေးလံစေသည်။” — ဆီနီကာ",
  29: "“အနှစ်မရှိသော စကားလုံးတစ်ထောင်ထက် စိတ်ငြိမ်းချမ်းစေသော စကားတစ်လုံးသည် သာလွန်ဆန်းကြယ်၏။” — ဓမ္မပဒ ၁၀၀",
  30: "“ပြင်ဆင်မှုနှင့် အခွင့်အလမ်း ဆုံတွေ့သောအခါ ကံကောင်းခြင်း စတင်သည်။” — ဆီနီကာ",
  31: "“ဆင်းရဲခြင်း၏ အရင်းအမြစ်မှာ တွယ်တာစွဲလမ်းခြင်း ဖြစ်သည်။” — ဗုဒ္ဓ",
  32: "“မည်သည့်ဆိပ်ကမ်းသို့ ဦးတည်ရမည်ကို မသိလျှင် မည်သည့်လေသည်မျှ အဆင်မပြေနိုင်ပါ။” — ဆီနီကာ",
  33: "“မိမိကိုယ်ကို ထိန်းချုပ်ခြင်း၊ ရောင့်ရဲခြင်းနှင့် သန့်ရှင်းခြင်းသည် ကြီးမြတ်သော ပျော်ရွှင်မှု၏ မြစ်ဖျားခံရာ ဖြစ်သည်။” — ဗုဒ္ဓ",
  34: "“သင့်စိတ်ရိုင်းများကို ထိန်းချုပ်ပါ၊ ထိုသို့မဟုတ်လျှင် ၎င်းတို့က သင့်ကို ထိန်းချုပ်လိမ့်မည်။” — အီပစ်တက်တပ်စ်",
  36: "“မိမိတွင်မရှိသောအရာအတွက် မပူဆွေးဘဲ၊ ရှိသောအရာအတွက် ဝမ်းမြောက်တတ်သူသည် ပညာရှိဖြစ်၏။” — အီပစ်တက်တပ်စ်",
  37: "“ငြိမ်းချမ်းမှုသည် သင့်အတွင်းစိတ်မှ လာသည်။ အပြင်၌ မရှာပါနှင့်။” — ဗုဒ္ဓ",
  38: "“ကျွန်ုပ်တို့သည် ဖြစ်ရပ်အမှန်များကြောင့် မဟုတ်ဘဲ ၎င်းတို့အပေါ် သင့်အမြင်ကြောင့် စိုးရိမ်ပူပန်ကြခြင်းဖြစ်သည်။” — အီပစ်တက်တပ်စ်",
  39: "“ငြိမ်သက်သောစိတ်ဖြင့် ထွက်သက်ဝင်သက်ကို နားထောင်ပါ၊ သက်ပြင်းချတိုင်း အတိတ်ကို ပယ်ခွာပြီး အသက်ရှူတိုင်း ဘဝသစ်သို့ လှမ်းဝင်ခြင်းဖြစ်သည်။” — ဇင်ပုံပြင်",
  40: "“အခက်အခဲများကြောင့် ကျွန်ုပ်တို့ မဝံ့မရဲဖြစ်ရခြင်း မဟုတ်ပါ၊ ကျွန်ုပ်တို့ မဝံ့မရဲဖြစ်ခြင်းကြောင့်သာ အရာရာ ခက်ခဲနေခြင်းဖြစ်သည်။” — ဆီနီကာ",
  41: "“တောင်သည် လေဒဏ်ကြောင့် မလှုပ်သကဲ့သို့ ပညာရှိတို့သည် ချီးမွမ်းခြင်းနှင့် ကဲ့ရဲ့ခြင်းတို့ကြောင့် မတုန်လှုပ်ကြပေ။” — ဓမ္မပဒ ၈၁",
  42: "“အချိန်ဆုံးရှုံးခြင်းထက် ပိုမိုပြင်းထန်သော ဆုံးရှုံးမှု မရှိသင့်ပါ။” — ဇီနို",
  43: "“ကိုယ်နှုတ်နှလုံး သုံးပါးလုံး ငြိမ်သက်အေးချမ်းသူသည် အလင်းတရားနှင့် ပြည့်စုံသူ ဖြစ်သည်။” — ဗုဒ္ဓ",
  44: "“အကောင်းဆုံး လက်စားချေခြင်းမှာ သင့်ကိုစော်ကားသူနှင့် မတူအောင် နေထိုင်ခြင်းဖြစ်သည်။” — မားကပ်စ် အော်ရီလီယပ်စ်",
  45: "“ရရှိထားသောအရာကို အထင်မကြီးပါနှင့်၊ သူတစ်ပါးကို မနာလိုမဖြစ်ပါနှင့်။ မနာလိုသူသည် စိတ်ငြိမ်းချမ်းမှုကို မရနိုင်ပါ။” — ဓမ္မပဒ ၃၆၅",
  46: "“မိမိကိုယ်ကို ထိန်းချုပ်နိုင်သူသည် အင်အားအကြီးမားဆုံးသောသူ ဖြစ်သည်။” — ဆီနီကာ",
  47: "“ကောင်းစွာယဉ်ကျေးသော စိတ်သည် ချမ်းသာကို ဆောင်တတ်၏။” — ဓမ္မပဒ ၃၅",
  48: "“နောင်လာမည့် ကံဆိုးမှုများကို ကြိုတင်စိုးရိမ်ခြင်းထက် မိုက်မဲသော အရာမရှိပါ။” — ဆီနီကာ",
  49: "“ဒေါသကို မေတ္တာဖြင့် အောင်နိုင်ရာ၏။ မကောင်းမှုကို ကောင်းမှုဖြင့် အောင်နိုင်ရာ၏။” — ဓမ္မပဒ ၂၂၃",
  50: "“ပစ္စုပ္ပန်အခိုက်အတန့်ကို ရိုသေတန်ဖိုးထားထိုက်သော သန့်ရှင်းသည့် ကျောင်းတော်ကြီးသဖွယ် တန်ဖိုးထားရမည်။” — မားကပ်စ် အော်ရီလီယပ်စ်",
  51: "“စိတ်ကို အနုစိတ်စောင့်ကြည့်သောအခါ တိမ်တိုက်များကင်းစင်ပြီး ပညာအလင်း ထွန်းပလာမည်။” — ဇင်ဆရာကြီး",
  52: "“ကျွန်ုပ်တို့သည် အနာဂတ်၏ ကာမဂုဏ်သာယာမှုများနောက်သို့ အလွန်အမင်း လိုက်ပါမိတတ်ကြသည်။” — ဆီနီကာ"
};

const MM_FACTS: Record<number, string> = {
  4: "ကိုယ်ပိုင်အာရုံကြောစနစ် ထိန်းညှိခြင်း - ဆန္ဒအလျောက် မိမိစိတ်ကို ထိန်းချုပ်ခြင်းက နှလုံးခုန်နှုန်းပြောင်းလဲမှု (HRV) ကို အကောင်းဆုံးဖြစ်စေကာ ဖိစီးမှုခံနိုင်ရည်ကို မြှင့်တင်ပေးပြီး ကော်တီဇောဟော်မုန်းကို လျှော့ချပေးသည်။",
  6: "Hebbian Theory Reinforcement - အသုံးမပြုသော အပျက်သဘောဆောင်သည့် အတွေးပုံစံများကို ဖယ်ရှားပေးပြီး သာယာသော လမ်းကြောင်းများကို ပိုမိုခိုင်မာလာစေသည်။",
  7: "Temporal Discounting Recalibration - ရေတိုသာယာမှုကို စွန့်လွှတ်ပြီး ရေရှည်ရွေးချယ်မှုများကို တန်ဖိုးထားခြင်းက ဦးနှောက်ရှေ့ပိုင်းဝက် ကွန်ရက်များကို မြှင့်တင်ပေးသည်။",
  8: "Amygdala Downregulation - တကယ့်ခြိမ်းခြောက်မှုနှင့် စိတ်ကူးအတွေးများကို ခွဲခြားသိမြင်ခြင်းက လင်းဘစ်စနစ်ကို ငြိမ်သက်စေပြီး ဖိစီးမှုဟော်မုန်းကို လျှော့ချပေးသည်။",
  9: "Hippocampal Neurogenesis - ပြင်းထန်သော စိတ်ပိုင်းဆိုင်ရာ စည်းကမ်းတရားက အာရုံကြောဆဲလ်သစ်များ ဖြစ်ထွန်းမှုကို အားပေးပြီး မှတ်ဉာဏ်ထိန်းသိမ်းမှုကို တိုးတက်စေသည်။",
  10: "Prefrontal-Amygdala Coupling - ဆိုးရွားသော စိတ်လှုပ်ရှားမှုများကို အပြုသဘောပြန်လည်အဓိပ္ပာယ်ဖွင့်ခြင်းဖြင့် စိတ်ခံစားမှု သန္ဓေများကို လျှော့ချပေးသည်။",
  12: "Mirror Neuron System Tuning - စံပြလုပ်ဖော်ကိုင်ဖက်များနှင့် အတူရှိခြင်းက မိမိဦးနှောက်ရှိ Mirror Neuron များအား တက်ကြွစေပြီး ၎င်းတို့၏ စည်းကမ်းကို အတုယူစေသည်။",
  13: "Insular Cortex Mastery - စိတ်ကို အတွင်းဘက်သို့ လှည့်ပေးခြင်းဖြင့် မိမိကိုယ်ကို သိရှိနိုးကြားမှုကို တိုးတက်စေပြီး ခိုင်မာသော တာဝန်ယူစိတ်ကို ဖြစ်ပေါ်စေသည်။",
  14: "Reticular Activating System (RAS) Calibration - ရည်မှန်းချက်များကို ပြတ်သားစွာ သတ်မှတ်ခြင်းက ဦးနှောက်မှ မိမိနှင့်ကိုက်ညီသော အခွင့်အလမ်းကောင်းများကို စစ်ထုတ်ရယူစေသည်။",
  16: "Orbitofrontal Cortex Execution - ကြောက်ရွံ့မှုများအပေါ် အကျိုးသင့်အကြောင်းသင့် ဆန်းစစ်ခြင်းက ဦးနှောက်စနစ်၏ လျှို့ဝှက်တုံ့ပြန်ချက်များကို လျှော့ချပေးသည်။",
  17: "Fronto-parietal Network Stabilization - လူမှုရေးပြိုင်ဆိုင်မှုများကို စွန့်လွှတ်ခြင်းက ဦးနှောက်၏ ရှေ့ပိုင်းစွမ်းအင်များကို သက်သာစေပြီး အာရုံစူးစိုက်မှုကို ကောင်းမွန်စေသည်။",
  18: "Striatal Striatum Activity - မိမိကိုယ်ကို ထိန်းချုပ်နိုင်စွမ်းရှိခြင်းသည် စွမ်းဆောင်ရည်မြင့်မားသော စိတ်ဓာတ်နှင့် ခံနိုင်ရည်ကို တိုးတက်စေသည်။",
  19: "HPA Axis Stabilization - စနစ်တကျ မိမိကိုယ်ကိုယ် ထိန်းချုပ်ခြင်းက ခန္ဓာကိုယ်ကို ဖိစီးမှုဒဏ်မှ ကာကွယ်ပေးပြီး ကော်တီဇောနှင့် အက်ဒရီနယ်လင်ဟော်မုန်းကို တည်ငြိမ်စေသည်။",
  20: "BDNF Up-regulation - စိတ်ပိုင်းဆိုင်ရာ စိန်ခေါ်မှုများကို မိမိဆန္ဒအလျောက် လက်ခံခြင်းက ဦးနှောက်ဆဲလ်များ ရှင်သန်ပျော့ပျောင်းမှုကို အားပေးသည်။",
  22: "Dopamine Receptor Density - အာရုံခံစားမှု နောက်သို့ အစဉ်တစိုက်မလိုက်ခြင်းက Dopamine Receptor များသိပ်သည်းမှုကို မြင့်မားစေပြီး ရိုးရှင်းသောအရာများမှ ပျော်ရွှင်မှုရရှိစေသည်။",
  23: "Serotonergic Circuit Optimization - ပစ္စုပ္ပန်အခိုက်အတန့်ကို အာရုံစိုက်ခြင်းက ဦးနှောက်ရှေ့ပိုင်းရှိ Serotonin ကို မြှင့်တင်ပေးပြီး စိတ်ခံစားမှုကို တည်ငြိမ်စေသည်။",
  24: "Myelin Sheaths အား မြှင့်တင်ပေးခြင်း - ထပ်ခါတလဲလဲ စိန်ခေါ်မှုများကို ဖြတ်သန်းခြင်းက အာရုံကြောချိတ်ဆက်မှုများ၏ ပြေးနှုန်းကို ပိုမိုမြန်ဆန်သွက်လက်စေသည်။",
  25: "Salience Network Optimization - လေလွင့်နေသော အတွေးများကို ထိန်းချုပ်ခြင်းက ဦးနှောက်ရှေ့ပိုင်းနှင့် ဆက်သွယ်မှုကို ပိုမိုကောင်းမွန်စေသည်။",
  26: "Basal Ganglia Efficiency - ပစ္စုပ္ပန်ကိုသာ အပိုင်းလိုက်ဖြတ်၍ ကြည့်ခြင်းက ဦးနှောက်၏ ဝန်ထုပ်ဝန်ပိုးကို လျှော့ချပေးပြီး စွမ်းဆောင်ရည်ကောင်းများ ဖြစ်ပေါ်စေသည်။",
  27: "Alpha Brainwave Coherence - စိတ်ငြိမ်သက်မှုသည် ဖန်တီးမှုစွမ်းရည်နှင့် စိတ်အနားရမှုကို ဖြစ်စေသော 8-12Hz Alphaလှိုင်းများ ထွက်ပေါ်စေသည်။",
  28: "Beta-Endorphin Release - ချက်ချင်းသော သာယာမှုအပေါ် စည်းကမ်းဖြင့် ထိန်းချုပ်ခြင်းက သဘာဝအရ သာယာမှုနှင့် ခံနိုင်ရည်ကို ဖြစ်စေသည်။",
  29: "Parasympathetic Nervous System Shift - စိတ်ငြိမ်းချမ်းမှု ရရှိလာခြင်းက နှလုံးခုန်နှုန်းကို ညီမျှစေပြီး သွေးဖိအားကို လျှော့ချပေးသည်။",
  30: "Cognitive Flexibility Enhancement - စိတ်ကျန်းမာသန်စွမ်းမှုကို ထိန်းသိမ်းခြင်းက သတင်းအချက်အလက်သစ်များကို လျင်မြန်စွာ ပေါင်းစပ်တွေးခေါ်နိုင်စေသည်။",
  31: "Reward Prediction Error Mechanics - မျှော်လင့်ချက်များအပေါ် စိတ်ခံစားမှုအား လျှော့ချခြင်းက စိတ်ပျက်အားလျော့လွယ်ခြင်းမှ ကာကွယ်ပေးသည်။",
  32: "DLPFC Focus - အလွန်ပြတ်သားသော ရည်မှန်းချက်ရှိခြင်းက ဦးနှောက်အား အာရုံလွင့်ပျံ့စေသည့် အရာများကို အလိုအလျောက် လျစ်လျူရှုစေသည်။",
  33: "Dentate Gyrus ရှိ Neurogenesis - သန့်ရှင်းစနစ်ကျသော ပတ်ဝန်းကျင်တွင် နေထိုင်ခြင်းက ဦးနှောက်အာရုံကြောဆဲလ်အသစ်များ ရှင်သန်ကြီးထွားမှုကို အားပေးသည်။",
  34: "Limbic System Balance - စိတ်ခံစားချက်များကို စဉ်ဆက်မပြတ် စောင့်ကြည့်ခြင်းက အကျိုးသင့်အကြောင်းသင့် လမ်းကြောင်းများကို ခိုင်မာစေသည်။",
  36: "Gratitude Chemistry - ကျေးဇူးတင်တတ်သော စိတ်ထားသည် စိုးရိမ်ပူပန်မှုကို လျှော့ချပေးပြီး စိတ်ချမ်းသာမှုကို မြင့်တက်စေသည်။",
  37: "GABA Receptor Saturation - နက်ရှိုင်းစွာ တွေးတောဆင်ခြင်ခြင်းက စိတ်လှုပ်ရှား တုန်လှုပ်မှုများကို သက်သာစေကာ စိတ်သောကကို ငြိမ်းစေသည်။",
  38: "Cortical Stimulus Re-indexing - ခက်ခဲသော အခြေအနေများကို အဓိပ္ပာယ်ပြန်လည်ဖွင့်ဆိုခြင်းက ဦးနှောက်အတွင်းပိုင်း မှတ်စုများကို ကောင်းမွန်စွာ နေရာချပေးသည်။",
  39: "Autonomic Balance - နှာခေါင်းမှတစ်ဆင့် ဖြည်းညှင်းစွာ ရှူသွင်းရှူထုတ်ခြင်းက နှလုံးခုန်နှုန်းကို တွန်းညှိပြီး စိတ်အနားရစနစ်ကို တက်ကြွစေသည်။",
  40: "Noradrenaline Threshold Training - စိန်ခေါ်မှုများကို ကျော်ဖြတ်ခြင်းက Locus Coeruleus ကို ခိုင်မာစေပြီး စိတ်လှုပ်ရှားစရာ အခြေအနေများကို လွယ်ကူစွာ ကိုင်တွယ်စေနိုင်သည်။",
  41: "Nucleus Accumbens Stability - ပြင်ပချီးမွမ်းဝေဖန်မှုများအပေါ် သီးခြားရပ်တည်နိုင်ခြင်းက စိတ်ဓာတ်ခိုင်မာမှုကို စဉ်ဆက်မပြတ်လုံခြုံစေသည်။",
  42: "Cognitive Resource Management - အသေးအဖွဲ ဆုံးဖြတ်ချက်များကို လျှော့ချခြင်းဖြင့် ဦးနှောက်ရှေ့ပိုင်းရှိ ရေဂလူးကို့စ်ကို ပိုမိုထိရောက်စွာ သုံးစွဲစေသည်။",
  43: "Glutamatergic Excitability Suppression - ကိုယ်စိတ်နှစ်ပါးလုံး ငြိမ်သက်ခြင်းက ဦးနှောက်ပင်ပန်းနွမ်းနယ်ခြင်းနှင့် စိတ်ရှုပ်ထွေးခြင်းများမှ ကာကွယ်ပေးသည်။",
  44: "De-escalation of Conflict Circuits - ဒေါသတုံ့ပြန်မှုများကို တားဆီးခြင်းက Amygdala ရည်ရွယ်ချက်များကို ပိတ်ဆို့ပြီး ခွဲခြမ်းစိတ်ဖြာနိုင်စွမ်းကို ထိန်းသိမ်းပေးသည်။",
  45: "Anti-Comparison Adaptation - မနာလိုစိတ်ကို ထိန်းချုပ်ခြင်းက စိတ်ဖိစီးမှုများကို လျှော့ချပေးပြီး နှလုံးနှင့် အစာခြေစနစ်ကို ကျန်းမာစေသည်။",
  46: "Prefrontal Cortical Integrity - တမင်ထိန်းချုပ်မှုများ ပြုလုပ်ခြင်းဖြင့် ဦးနှောက်ရှေ့ပိုင်းရှိ မီးခိုးရောင်ဆဲလ်ထုထည်ကို မြင့်မားစေသည်။",
  47: "Dopamine Homeostasis Achievement - စည်းကမ်းဖြင့် နေထိုင်ခြင်းက ဦးနှောက်၏ ဆုလာဘ်လမ်းကြောင်းများကို ကာကွယ်ပေးပြီး ယုံကြည်မှုကို တိုးမြှင့်စေသည်။",
  48: "Anterior Insula Calm - မဖြစ်သေးသောအဆိုးကို ကြိုမတွေးခြင်းက အာရုံခံစားမှု ဦးနှောက်ပိုင်းကို တည်ငြိမ်အနားရစေသည်။",
  49: "Vagal Tone Strengthening - သည်းခံခြင်းသည် Vagus အာရုံကြောကို ကောင်းမွန်စေပြီး ကိုယ်ခံစွမ်းအားကို မြှင့်တင်ပေးသည်။",
  50: "Parietal Lobe Calibration - ပစ္စုပ္ပန်ကို အာရုံစိုက်ခြင်းက အတွေးလွင့်ခြင်းများကို လျှော့ချလျက် လုပ်ဆောင်ချက်များကို သန့်ရှင်းစနစ်ကျစေသည်။",
  51: "Salience Network Balance - အကဲမဖြတ်ဘဲ သတိတရားဖြင့် စောင့်ကြည့်ခြင်းက တောင့်တမှုနှင့် လုပ်ဆောင်ချက်များကို သီးခြားခွဲထုတ်ပေးသည်။",
  52: "Dopamine Prediction Overrides - လတ်တလော တွန်းအားများကို သိမြင်ကျော်လွှားခြင်းက ဦးနှောက်မှားယွင်းစနက်များကို ရှောင်ရှားစေသည်။"
};

function getEnrichedQuote(index: number): Required<Quote> & { category: string; categoryBurmese: string } {
  const rawQuote = OFF_LINE_WISDOM[index] || OFF_LINE_WISDOM[0];
  const isBuddhist = rawQuote.teaching.toUpperCase().includes("BUDDHIST");
  const category = isBuddhist ? "BUDHIST TEACHING" : "STOIC TEACHING";
  const categoryBurmese = isBuddhist ? "ဗုဒ္ဓဒေသနာတော်" : "တွေးခေါ်ရှင်၏ အဆိုအမိန့်";

  const quoteBurmese = rawQuote.quoteBurmese || MM_QUOTES[rawQuote.id] || rawQuote.quote;
  const scienceLabelBurmese = rawQuote.scienceLabelBurmese || "ဦးနှောက်နှင့် အာရုံကြောဆိုင်ရာ အကျိုးကျေးဇူး";
  const scienceFactBurmese = rawQuote.scienceFactBurmese || MM_FACTS[rawQuote.id] || rawQuote.scienceFact;

  return {
    ...rawQuote,
    teaching: rawQuote.teaching,
    quoteBurmese,
    scienceLabel: rawQuote.scienceLabel,
    scienceLabelBurmese,
    scienceFactBurmese,
    category,
    categoryBurmese
  };
}

function useTheme() {
  const [colorMode, setColorMode] = useState<'light' | 'dark'>(() => {
    const cached = localStorage.getItem('vanguard_theme');
    if (cached === 'light' || cached === 'dark') {
      return cached;
    }
    return 'dark'; // Default are dark mode
  });

  const toggleTheme = (val: 'light' | 'dark') => {
    setColorMode(val);
  };

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('vanguard_theme', colorMode);
      const root = window.document.documentElement;
      if (colorMode === 'dark') {
        root.classList.add('dark');
        root.style.backgroundColor = '#000000';
      } else {
        root.classList.remove('dark');
        root.style.backgroundColor = '#ffffff';
      }
    }
  }, [colorMode]);

  return { colorMode, toggleTheme };
}

export default function VanguardCitadelApp() {
  // --- STATE PERSISTENCE ---
  const { colorMode, toggleTheme } = useTheme();
  const [activeTab, setActiveTab ] = useState<'home' | 'calendar' | 'citadel' | 'profile'>('home');
  
  const [themeId, setThemeId] = useState<ThemeId>(() => {
    const cached = localStorage.getItem('vanguard_accent');
    if (cached === 'stone' || cached === 'forest' || cached === 'ocean') {
      return cached;
    }
    return 'ocean';
  });

  // Sync theme to localStorage
  useEffect(() => {
    localStorage.setItem('vanguard_accent', themeId);
  }, [themeId]);

  const activeTheme = THEMES[themeId] || THEMES.ocean;
  
  // History representation: key is YYYY-MM-DD, value is DayLog
  const [history, setHistory] = useState<Record<string, DayLog>>(() => {
    const cached = localStorage.getItem('vanguard_history');
    if (cached) {
      try {
        return JSON.parse(cached);
      } catch (e) {
        // Fallback below
      }
    }
    // Default initial mock history to matching user request
    return {
      '2026-05-21': { status: 'slip', journal: 'Experienced severe fatigue, need to sleep earlier.' },
      '2026-05-22': { status: 'clean', journal: 'First positive step. Meditated for 15 minutes.' },
      '2026-05-23': { status: 'clean', journal: 'Read philosophy, stayed offline past 9 PM.' },
    };
  });

  // Sobriety Start Date: timestamp (as string or number)
  const [sobrietyStart, setSobrietyStart] = useState<number>(() => {
    const cached = localStorage.getItem('vanguard_sobriety_start');
    if (cached) {
      const idx = Number(cached);
      if (!isNaN(idx)) return idx;
    }
    // Default initial starts around 31500 seconds ago (approx 8.75 hours)
    const initialDefault = Date.now() - 31500 * 1000;
    return initialDefault;
  });

  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [currentPureSeconds, setCurrentPureSeconds] = useState<number>(0);
  const [quoteIndex, setQuoteIndex] = useState<number>(0);
  const [wisdomLanguage, setWisdomLanguage] = useState<'en' | 'my'>(() => {
    const cached = localStorage.getItem('vanguard_lang');
    if (cached === 'en' || cached === 'my') return cached as 'en' | 'my';
    return 'en';
  });

  const [hapticEnabled, setHapticEnabled] = useState<boolean>(() => {
    const cached = localStorage.getItem('vanguard_haptic_enabled');
    return cached === null ? true : cached === 'true';
  });

  const [hapticIntensity, setHapticIntensity] = useState<'low' | 'medium' | 'high'>(() => {
    const cached = localStorage.getItem('vanguard_haptic_intensity');
    return (cached as 'low' | 'medium' | 'high') || 'medium';
  });

  const [weekOffset, setWeekOffset] = useState<number>(0);

  // Sync language to localStorage
  useEffect(() => {
    localStorage.setItem('vanguard_lang', wisdomLanguage);
  }, [wisdomLanguage]);

  useEffect(() => {
    localStorage.setItem('vanguard_haptic_enabled', String(hapticEnabled));
  }, [hapticEnabled]);

  useEffect(() => {
    localStorage.setItem('vanguard_haptic_intensity', hapticIntensity);
  }, [hapticIntensity]);

  // Typewriter effect states for Citadel Wisdom
  const [typedQuote, setTypedQuote] = useState<string>('');
  const [typedScienceFact, setTypedScienceFact] = useState<string>('');
  const [isScienceExpanded, setIsScienceExpanded] = useState<boolean>(false);

  useEffect(() => {
    setIsScienceExpanded(false);
    setTypedQuote('');
    setTypedScienceFact('');

    const enriched = getEnrichedQuote(quoteIndex);
    const targetQuote = (wisdomLanguage === 'my' && enriched.quoteBurmese) 
      ? enriched.quoteBurmese 
      : enriched.quote;
    const targetFact = (wisdomLanguage === 'my' && enriched.scienceFactBurmese)
      ? enriched.scienceFactBurmese
      : enriched.scienceFact;

    let quoteCharIndex = 0;
    let factCharIndex = 0;

    let quoteTimer: NodeJS.Timeout;
    let factTimer: NodeJS.Timeout;

    const typeQuote = () => {
      if (quoteCharIndex <= targetQuote.length) {
        setTypedQuote(targetQuote.substring(0, quoteCharIndex));
        quoteCharIndex++;
        quoteTimer = setTimeout(typeQuote, 30); // 30ms per character as requested
      }
    };

    const typeFact = () => {
      if (factCharIndex <= targetFact.length) {
        setTypedScienceFact(targetFact.substring(0, factCharIndex));
        factCharIndex++;
        factTimer = setTimeout(typeFact, 30); // 30ms per character as requested
      }
    };

    typeQuote();
    typeFact();

    return () => {
      clearTimeout(quoteTimer);
      clearTimeout(factTimer);
    };
  }, [quoteIndex, wisdomLanguage]);

  const language = wisdomLanguage === 'my' ? 'MM' : 'EN';
  const currentQuote = React.useMemo(() => {
    return getEnrichedQuote(quoteIndex);
  }, [quoteIndex]);
  
  // We center May 2026 by default as requested
  const [calendarYear, setCalendarYear] = useState<number>(2026);
  const [calendarMonth, setCalendarMonth] = useState<number>(4); // May (0-indexed represents May if 4, since Jan is 0)
  
  const [selectedCalendarDate, setSelectedCalendarDate] = useState<string | null>(null);
  
  // Custom dialogs inputs
  const [journalInput, setJournalInput] = useState<string>('');
  const [customStartInput, setCustomStartInput] = useState<string>('');



  // --- INSTANT HABIT CELLS LOGGING HELPERS ---
  const getPaginatedDays = (offset: number) => {
    const list = [];
    const localTodayStr = getTodayISO();
    const todayParts = localTodayStr.split('-');
    const year = parseInt(todayParts[0], 10);
    const month = parseInt(todayParts[1], 10) - 1;
    const day = parseInt(todayParts[2], 10);
    
    // Each offset represents 14 days (2 weeks)
    const baseSubtract = offset * 14;
    
    for (let i = 13; i >= 0; i--) {
      const d = new Date(year, month, day - baseSubtract - i);
      const yStr = d.getFullYear();
      const mStr = (d.getMonth() + 1).toString().padStart(2, '0');
      const dStr = d.getDate().toString().padStart(2, '0');
      list.push(`${yStr}-${mStr}-${dStr}`);
    }
    return list;
  };



  const getPaginatedMonthLabel = (offset: number) => {
    const localTodayStr = getTodayISO();
    const parts = localTodayStr.split('-');
    const year = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10) - 1;
    const day = parseInt(parts[2], 10);
    
    // Calculate the start date of the 14-day window
    const baseSubtract = offset * 14;
    const startDate = new Date(year, month, day - baseSubtract);
    
    return startDate.toLocaleDateString('en-US', { month: 'short', year: 'numeric' }).toUpperCase();
  };

  const getDayCellLabel = (dateStr: string) => {
    const parts = dateStr.split('-');
    const d = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
    const weekdays = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
    return {
      dayNum: d.getDate(),
      weekday: weekdays[d.getDay()],
    };
  };

  // Particle state for interactive habits grid
  const [habitParticles, setHabitParticles] = useState<Array<{
    id: number;
    x: number;
    y: number;
    color: string;
    size: number;
    angle: number;
    distance: number;
  }>>([]);

  const spawnHabitParticles = (e: React.MouseEvent<HTMLButtonElement>) => {
    const container = document.getElementById('habit-loop-streak');
    if (!container) return;

    const containerRect = container.getBoundingClientRect();
    const buttonRect = e.currentTarget.getBoundingClientRect();
    
    const x = buttonRect.left - containerRect.left + buttonRect.width / 2;
    const y = buttonRect.top - containerRect.top + buttonRect.height / 2;

    const colors = [
      '#10b981', // emerald-500
      '#34d399', // emerald-400
      '#6ee7b7', // emerald-300
      '#a7f3d0', // emerald-200
      '#06b6d4', // cyan-500
      '#22d3ee'  // cyan-400
    ];

    const count = 14;
    const newParticles = Array.from({ length: count }).map((_, i) => {
      const angle = (2 * Math.PI * i) / count + (Math.random() * 0.4 - 0.2);
      const distance = 40 + Math.random() * 55;
      const size = 3.5 + Math.random() * 4.5;
      const color = colors[Math.floor(Math.random() * colors.length)];

      return {
        id: Date.now() + Math.random() + i,
        x,
        y,
        color,
        size,
        angle,
        distance,
      };
    });

    setHabitParticles((prev) => [...prev, ...newParticles]);

    setTimeout(() => {
      setHabitParticles((prev) => prev.filter((p) => !newParticles.some((np) => np.id === p.id)));
    }, 900);
  };

  const triggerHaptic = (type: 'clean' | 'slip' | 'unmarked') => {
    if (!hapticEnabled) return;
    if (typeof navigator === 'undefined' || typeof navigator.vibrate !== 'function') return;

    try {
      if (hapticIntensity === 'low') {
        if (type === 'clean') {
          navigator.vibrate([6, 30, 6]);
        } else if (type === 'slip') {
          navigator.vibrate(10);
        } else {
          navigator.vibrate(4);
        }
      } else if (hapticIntensity === 'high') {
        if (type === 'clean') {
          navigator.vibrate([25, 45, 20]);
        } else if (type === 'slip') {
          navigator.vibrate(45);
        } else {
          navigator.vibrate(15);
        }
      } else {
        // medium
        if (type === 'clean') {
          navigator.vibrate([15, 35, 12]);
        } else if (type === 'slip') {
          navigator.vibrate(25);
        } else {
          navigator.vibrate(8);
        }
      }
    } catch (err) {
      // Safe fallback
    }
  };

  const handleToggleHabitCell = (dateStr: string, e: React.MouseEvent<HTMLButtonElement>) => {
    const currentStatus = history[dateStr]?.status;
    
    // Trigger tactile haptic feedback
    if (!currentStatus) {
      triggerHaptic('clean');
    } else if (currentStatus === 'clean') {
      triggerHaptic('slip');
    } else {
      triggerHaptic('unmarked');
    }

    // Trigger particle reward loop if marking as clean (since no log/slip/deleted transitions back to empty, then pure)
    if (!currentStatus) {
      spawnHabitParticles(e);
    }

    setHistory((prev: Record<string, DayLog>) => {
      const updated = { ...prev };
      const status = updated[dateStr]?.status;
      
      if (!status) {
        updated[dateStr] = { status: 'clean' };
      } else if (status === 'clean') {
        updated[dateStr] = { status: 'slip' };
      } else {
        delete updated[dateStr];
      }
      return updated;
    });
  };
  
  // Custom dialog state for iFrame compatibility
  const [customModal, setCustomModal] = useState<{
    isOpen: boolean;
    type: 'confirm' | 'alert';
    title: string;
    message: string;
    onConfirm?: () => void;
    confirmText?: string;
    cancelText?: string;
  }>({
    isOpen: false,
    type: 'confirm',
    title: '',
    message: '',
  });

  const triggerAlert = (title: string, message: string) => {
    setCustomModal({
      isOpen: true,
      type: 'alert',
      title,
      message,
      confirmText: 'Acknowledge',
    });
  };

  const triggerConfirm = (title: string, message: string, onConfirm: () => void, confirmText = 'Confirm', cancelText = 'Cancel') => {
    setCustomModal({
      isOpen: true,
      type: 'confirm',
      title,
      message,
      onConfirm,
      confirmText,
      cancelText,
    });
  };
  
  // Backup / Restore message indicators
  const [backupStatus, setBackupStatus] = useState<string | null>(null);
  
  // Toast overlay notification for back button double-tap signal
  const [toastNotice, setToastNotice] = useState<string | null>(null);

  // Auto-dismiss toast notice after 2s
  useEffect(() => {
    if (toastNotice) {
      const timer = setTimeout(() => {
        setToastNotice(null);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [toastNotice]);

  // 1. Scroll-to-Top Behavior: resets viewport of both document window and app main content container
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    const mainEl = document.getElementById('app-main-content');
    if (mainEl) {
      mainEl.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [activeTab]);

  // 2. Hardware Back Button & Popstate Listener Navigation Handler
  useEffect(() => {
    let lastTap = 0;

    const onBackPress = () => {
      // 1. If customModal is open, close it
      if (customModal.isOpen) {
        setCustomModal(prev => ({ ...prev, isOpen: false }));
        return;
      }
      // 2. If calendar modal selected (selectedCalendarDate) is open, close it
      if (selectedCalendarDate !== null) {
        setSelectedCalendarDate(null);
        return;
      }
      // 3. If settings profile, award, or calendar layout (any tab that is not home), revert to home smoothly
      if (activeTab !== 'home') {
        setActiveTab('home');
        return;
      }

      // 4. Double-Tap Exit Strategy: if resting on primary home tab, prompt first tap
      const now = Date.now();
      if (now - lastTap < 2000) {
        // Exit app gracefully
        const navigatorApp = (navigator as any).app;
        if (navigatorApp && typeof navigatorApp.exitApp === 'function') {
          navigatorApp.exitApp();
        } else {
          window.close();
        }
      } else {
        lastTap = now;
        setToastNotice("Press back again to exit");
      }
    };

    const handlePopState = () => {
      onBackPress();
      // Keep pushing state to secure popstate action on consecutive backpresses
      const isNested = customModal.isOpen || selectedCalendarDate !== null || activeTab !== 'home';
      window.history.pushState({ nested: isNested }, "");
    };

    const handleCordovaBack = (e: Event) => {
      e.preventDefault();
      onBackPress();
    };

    window.addEventListener("popstate", handlePopState);
    document.addEventListener("backbutton", handleCordovaBack);

    // Initial push to anchor popstate listener block
    window.history.pushState({ nested: false }, "");

    return () => {
      window.removeEventListener("popstate", handlePopState);
      document.removeEventListener("backbutton", handleCordovaBack);
    };
  }, [customModal.isOpen, selectedCalendarDate, activeTab]);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('vanguard_history', JSON.stringify(history));
  }, [history]);

  useEffect(() => {
    localStorage.setItem('vanguard_sobriety_start', sobrietyStart.toString());
  }, [sobrietyStart]);



  // Sobriety timer update
  useEffect(() => {
    const updateCountdown = () => {
      const diffSecs = Math.max(0, Math.floor((Date.now() - sobrietyStart) / 1000));
      setCurrentPureSeconds(diffSecs);
    };
    
    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [sobrietyStart]);

  // Format Sobriety details
  const currentPureDays = Math.floor(currentPureSeconds / 86400);

  const currentStreak = React.useMemo(() => {
    let streak = 0;
    const checkDate = new Date();
    
    // Helper to get YYYY-MM-DD from Date object using local time
    const toISO = (d: Date) => {
      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
    };

    let dateStr = toISO(checkDate);
    
    // If today is a slip, the streak is immediately zero
    if (history[dateStr]?.status === 'slip') {
      return 0;
    }

    // If today is clean, count it and proceed backwards
    if (history[dateStr]?.status === 'clean') {
      streak++;
    }
    
    // Check consecutive days backwards
    while (true) {
      checkDate.setDate(checkDate.getDate() - 1);
      dateStr = toISO(checkDate);
      if (history[dateStr]?.status === 'clean') {
        streak++;
      } else {
        // Break on first non-clean day encountered
        break;
      }
    }

    return streak;
  }, [history]);

  // Helper to find the longest consecutive clean streak in history
  const calculateMaxStreakFromHistory = (historyObj: Record<string, DayLog>) => {
    const cleanDates = Object.entries(historyObj)
      .filter(([_, log]) => log?.status === 'clean')
      .map(([dateStr]) => dateStr)
      .sort(); // sorted alphabetically YYYY-MM-DD

    if (cleanDates.length === 0) return 0;

    let maxStreak = 0;
    let currentStreakTemp = 0;
    let prevTime: number | null = null;

    for (const dateStr of cleanDates) {
      const parts = dateStr.split('-');
      const dateObj = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
      const currentTime = dateObj.getTime();

      if (prevTime === null) {
        currentStreakTemp = 1;
      } else {
        const diffDays = Math.round((currentTime - prevTime) / 86400000);
        if (diffDays === 1) {
          currentStreakTemp++;
        } else if (diffDays > 0) {
          currentStreakTemp = 1;
        }
      }
      prevTime = currentTime;
      if (currentStreakTemp > maxStreak) {
        maxStreak = currentStreakTemp;
      }
    }
    return maxStreak;
  };

  const bestStreak = React.useMemo(() => {
    const histMax = calculateMaxStreakFromHistory(history);
    return Math.max(currentPureDays, currentStreak, histMax);
  }, [currentPureDays, currentStreak, history]);

  const achievedDays = bestStreak;

  // Keep sobrietyStart and currentStreak in sync automatically
  useEffect(() => {
    const S = currentStreak;
    const currentDiff = Date.now() - sobrietyStart;
    const currentDays = Math.max(0, Math.floor(currentDiff / (1000 * 60 * 60 * 24)));
    
    if (currentDays !== S) {
      if (S === 0) {
        // Reset sobrietyStart to now since we have no active streak
        const now = Date.now();
        if (Math.abs(sobrietyStart - now) > 1000 * 60) {
          setSobrietyStart(now);
        }
      } else {
        const startObj = new Date(sobrietyStart);
        const nowObj = new Date();
        
        let targetStart = new Date(
          nowObj.getFullYear(),
          nowObj.getMonth(),
          nowObj.getDate() - S,
          startObj.getHours(),
          startObj.getMinutes(),
          startObj.getSeconds(),
          startObj.getMilliseconds()
        );
        
        if (targetStart.getTime() > Date.now()) {
          targetStart = new Date(Date.now() - S * 86400000);
        }
        
        const targetTime = targetStart.getTime();
        if (!isNaN(targetTime)) {
          if (Math.abs(sobrietyStart - targetTime) > 2000) {
            setSobrietyStart(targetTime);
          }
        }
      }
    }
  }, [currentStreak, sobrietyStart]);

  useEffect(() => {
    localStorage.setItem('vanguard_best_streak', bestStreak.toString());
  }, [bestStreak]);
  
  const formatCountdown = (totalSecs: number) => {
    const hours = Math.floor((totalSecs % 86400) / 3600).toString().padStart(2, '0');
    const minutes = Math.floor((totalSecs % 3600) / 60).toString().padStart(2, '0');
    const seconds = Math.floor(totalSecs % 60).toString().padStart(2, '0');
    return `${hours} : ${minutes} : ${seconds}`;
  };

  // --- CALENDAR MANAGEMENT ---
  const handleMonthPrev = () => {
    setCalendarMonth((prev: number) => {
      if (prev === 0) {
        setCalendarYear((y: number) => y - 1);
        return 11;
      }
      return prev - 1;
    });
    setSelectedCalendarDate(null);
  };

  const handleMonthNext = () => {
    setCalendarMonth((prev: number) => {
      if (prev === 11) {
        setCalendarYear((y: number) => y + 1);
        return 0;
      }
      return prev + 1;
    });
    setSelectedCalendarDate(null);
  };

  // Generate days in active calendar month
  const daysInMonth = () => {
    const date = new Date(calendarYear, calendarMonth, 1);
    const days: string[] = [];
    while (date.getMonth() === calendarMonth) {
      const yearStr = date.getFullYear();
      const monthStr = (date.getMonth() + 1).toString().padStart(2, '0');
      const dayStr = date.getDate().toString().padStart(2, '0');
      days.push(`${yearStr}-${monthStr}-${dayStr}`);
      date.setDate(date.getDate() + 1);
    }
    return days;
  };

  // May 1st 2026 starts on Friday (5 empty days before in Sunday-first layout)
  const getFirstDayOffset = () => {
    return new Date(calendarYear, calendarMonth, 1).getDay();
  };

  // --- LOG ACTIONS ---
  const handleDayAction = (date: string, action: 'clean' | 'slip' | 'undo') => {
    setHistory((prev: Record<string, DayLog>) => {
      const updated = { ...prev };
      if (action === 'undo') {
        delete updated[date];
      } else {
        const existingLog = updated[date] || {};
        updated[date] = {
          ...existingLog,
          status: action,
        };
      }
      return updated;
    });
  };

  const handleSaveJournal = (date: string) => {
    setHistory((prev: Record<string, DayLog>) => {
      const updated = { ...prev };
      const existing = updated[date] || { status: 'clean' };
      updated[date] = {
        ...existing,
        journal: journalInput
      };
      return updated;
    });
    setSelectedCalendarDate(null);
  };

  // Select calendar date to inspect/edit
  const handleSelectDate = (dateStr: string) => {
    setSelectedCalendarDate(dateStr);
    const existing = history[dateStr];
    setJournalInput(existing?.journal || '');
  };

  // Today ISO String
  const getTodayISO = () => {
    const tzOffset = (new Date()).getTimezoneOffset() * 60000; // offset in milliseconds
    const localISOTime = (new Date(Date.now() - tzOffset)).toISOString().slice(0, 10);
    return localISOTime;
  };

  // Reset core countdown
  const resetSobrietyToNow = () => {
    triggerConfirm(
      "Log a slip and reset timer?",
      "Are you sure you want to log a slip and restart your purity timer? This will write a slip log for today.",
      () => {
        const todayStr = getTodayISO();
        setHistory((prev: Record<string, DayLog>) => ({
          ...prev,
          [todayStr]: { status: 'slip', journal: 'Restarted purity timer due to slip.' }
        }));
        setSobrietyStart(Date.now());
        setActiveTab('home');
        setCustomModal(prev => ({ ...prev, isOpen: false }));
        setBackupStatus("Purity timer successfully reset with a logged slip.");
        setTimeout(() => setBackupStatus(null), 4000);
      },
      "Confirm Reset",
      "Cancel"
    );
  };

  // Manually edit sobriety start timestamp
  const saveCustomStart = () => {
    if (!customStartInput) return;
    const parsed = Date.parse(customStartInput);
    if (!isNaN(parsed)) {
      setSobrietyStart(parsed);
      
      // Update calendar history to match the newly selected start date!
      // Any days between the new start date and today should be marked as 'clean'.
      setHistory((prev: Record<string, DayLog>) => {
        const updated = { ...prev };
        const startDate = new Date(parsed);
        const endDate = new Date();
        
        // Normalize dates to local midnight for comparison/iteration
        const sDate = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate());
        const eDate = new Date(endDate.getFullYear(), endDate.getMonth(), endDate.getDate());
        
        const temp = new Date(sDate);
        while (temp <= eDate) {
          const yearStr = temp.getFullYear();
          const monthStr = (temp.getMonth() + 1).toString().padStart(2, '0');
          const dayStr = temp.getDate().toString().padStart(2, '0');
          const dateStr = `${yearStr}-${monthStr}-${dayStr}`;
          
          if (updated[dateStr]?.status !== 'clean') {
            updated[dateStr] = {
              ...updated[dateStr],
              status: 'clean'
            };
          }
          temp.setDate(temp.getDate() + 1);
        }
        return updated;
      });

      setIsSaving(true);
      setBackupStatus("Sanctuary timeline synchronized.");
      setTimeout(() => {
        setIsSaving(false);
        setBackupStatus(null);
      }, 1500);
    } else {
      triggerAlert("Invalid Date", "Please select or input a valid date and time matching the YYYY-MM-DDTHH:MM format.");
    }
  };

  // --- STATS & ANALYTICS ---
  const totalCleanDays = (Object.values(history) as DayLog[]).filter(item => item.status === 'clean').length;
  const totalSlips = (Object.values(history) as DayLog[]).filter(item => item.status === 'slip').length;

  // --- DATA WIPE CONTROL ---

  const clearDatabase = () => {
    triggerConfirm(
      "PERMANENTLY WIPE DATABASE?",
      "Are you sure? This will wipe all logged history and reset your purity timer. This action cannot be undone.",
      () => {
        localStorage.clear();
        setHistory({});
        setSobrietyStart(Date.now());
        setActiveTab('home');
        setCustomModal(prev => ({ ...prev, isOpen: false }));
        setBackupStatus("Sanctuary database reset back to zero.");
        setTimeout(() => setBackupStatus(null), 4000);
      },
      "Yes, Wipe Everything",
      "Cancel"
    );
  };

  // --- MONTH CONSTANTS ---
  const MONTHS = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  return (
    <div 
      id="vanguard-app-root" 
      className={`h-screen h-[100dvh] max-h-screen font-sans flex flex-col justify-between max-w-md mx-auto antialiased select-none shadow-[0_0_100px_rgba(0,0,0,0.5)] relative transition-colors duration-500 border-x overflow-hidden ${
        colorMode === 'dark' 
          ? 'bg-[#050505] text-gray-100 border-white/5' 
          : 'bg-neutral-50 text-neutral-800 border-neutral-200'
      }`}
    >
      
      {/* Mesh Gradient Background for Dark Mode */}
      {colorMode === 'dark' && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 opacity-40">
          <div className={`absolute -top-[10%] -left-[10%] w-[60%] h-[60%] rounded-full opacity-30 blur-[120px] animate-pulse ${activeTheme.progressColorBg}`} />
          <div className={`absolute bottom-[10%] -right-[10%] w-[50%] h-[50%] rounded-full opacity-20 blur-[100px] ${activeTheme.progressColorBg} delay-1000`} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay" />
        </div>
      )}
      
      {/* GLOBAL TOP APP BAR */}
      <header id="app-header" className={`px-6 pt-6 pb-4 flex flex-col items-center z-10 gap-3 border-b border-transparent transition-all duration-300 ${
        colorMode === 'dark' 
          ? 'bg-neutral-950/60 backdrop-blur-xl' 
          : 'bg-white/80 backdrop-blur-md'
      }`}>
        <div className="flex items-center gap-2 opacity-80 group">
          <Shield className={`w-4 h-4 ${activeTheme.textAccent} transition-transform duration-500 group-hover:rotate-12 stroke-[2]`} />
          <span className={`text-[11px] font-bold tracking-[0.3em] uppercase font-sans ${
            colorMode === 'dark' ? 'text-white/90' : 'text-neutral-600'
          }`}>Vanguard Citadel</span>
        </div>
        <div 
          id="cyber-capsule-banner" 
          className={`inline-flex items-center gap-3 px-4 py-1.5 rounded-full text-[11px] leading-none transition-all duration-500 shadow-md ${
            colorMode === 'dark'
              ? 'bg-neutral-900/40 backdrop-blur-lg border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.5)] text-gray-100'
              : 'bg-white/40 backdrop-blur-lg border border-neutral-200/50 shadow-[0_8px_32px_rgba(0,0,0,0.05)] text-neutral-800'
          }`}
        >
          {/* Main Pure Days Metric */}
          <div className="flex items-center gap-1.5">
            {/* Pulsing Hardware Glow Indicator */}
            <div className="relative flex h-2 w-2">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${activeTheme.progressColorBg}`} />
              <span className={`relative inline-flex rounded-full h-2 w-2 ${activeTheme.dotBg}`} />
            </div>
            <span className="font-bold font-sans tracking-wide">{currentPureDays}d Pure</span>
          </div>

          {/* Divider */}
          <span className="w-[1px] h-3.5 bg-black/10 dark:bg-white/10" />

          {/* Best Streak Metric */}
          <div className="flex items-center gap-1 text-[10px] uppercase font-sans tracking-wider opacity-85">
            <span className="text-neutral-500 dark:text-neutral-400 font-medium">BEST:</span>
            <span className={`font-bold font-mono ${activeTheme.textAccent}`}>{bestStreak}d</span>
          </div>

          {/* Divider */}
          <span className="w-[1px] h-3.5 bg-black/10 dark:bg-white/10" />

          {/* Running Clock Countdown */}
          <div className="flex items-center gap-1.5">
            <Clock className={`w-3.5 h-3.5 stroke-[2] ${colorMode === 'dark' ? 'text-white/40' : 'text-neutral-400'}`} />
            <span className="font-mono font-medium tracking-wide text-[11px] tabular-nums">
              {formatCountdown(currentPureSeconds)}
            </span>
          </div>
        </div>
      </header>

      {/* CORE CONTENT REGION */}
      <main id="app-main-content" className="flex-1 px-5 py-3.5 overflow-y-auto [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-thumb]:bg-neutral-800/60 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-track]:bg-transparent">
        
        {/* ================= TAB 1: HOME (DASHBOARD) ================= */}
        {activeTab === 'home' && (
          <div className="space-y-6 animate-fadeIn">
            
            {/* INSTANT HABIT CELL STREAK TRACKER */}
            <div id="habit-loop-streak" className={`relative overflow-hidden rounded-3xl p-5 space-y-4 animate-fadeIn transition-all duration-500 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] ${
              colorMode === 'dark'
                ? 'bg-white/[0.03] backdrop-blur-2xl border border-white/10'
                : 'bg-white/70 backdrop-blur-md border border-neutral-200'
            }`}>
              
              {/* Particles Overlay */}
              {habitParticles.map((p) => {
                const targetX = Math.cos(p.angle) * p.distance;
                const targetY = Math.sin(p.angle) * p.distance;

                return (
                  <motion.div
                    key={p.id}
                    className="absolute rounded-full pointer-events-none mix-blend-screen shadow-[0_0_8px_currentColor]"
                    style={{
                      left: p.x,
                      top: p.y,
                      width: p.size,
                      height: p.size,
                      backgroundColor: p.color,
                      color: p.color,
                      zIndex: 30,
                    }}
                    initial={{ x: -p.size / 2, y: -p.size / 2, opacity: 1, scale: 1 }}
                    animate={{
                      x: targetX - p.size / 2,
                      y: targetY - p.size / 2,
                      opacity: 0,
                      scale: [1, 1.4, 0.2],
                    }}
                    transition={{
                      duration: 0.8,
                      ease: "easeOut",
                    }}
                  />
                );
              })}

              <div className="flex items-center justify-between relative z-10">
                <div className="flex items-center gap-2.5">
                  <div className={`w-5 h-5 rounded-lg flex items-center justify-center ${
                    colorMode === 'dark' 
                      ? `${activeTheme.bgAccentMuted} border border-white/5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.08)]` 
                      : 'bg-white border border-neutral-200 shadow-sm'
                  }`}>
                    <Check className={`w-3 h-3 ${activeTheme.textAccent} stroke-[2.5]`} />
                  </div>
                  <span className={`text-xs font-medium tracking-wide font-sans ${
                    colorMode === 'dark' ? 'text-gray-300' : 'text-neutral-800'
                  }`}>
                    Habit Progress
                  </span>
                </div>
                
                {/* Pagination Controls */}
                <div className="flex items-center gap-1.5">
                  <button 
                    onClick={() => setWeekOffset(prev => prev + 1)}
                    className={`p-1 rounded-lg transition-all opacity-40 hover:opacity-100 ${colorMode === 'dark' ? 'hover:bg-white/5 text-neutral-400' : 'hover:bg-neutral-100 text-neutral-500'}`}
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-[9px] font-mono font-bold uppercase tracking-[0.15em] text-neutral-500/80 min-w-[75px] text-center">
                    {getPaginatedMonthLabel(weekOffset)}
                  </span>
                  <button 
                    onClick={() => setWeekOffset(prev => Math.max(0, prev - 1))}
                    disabled={weekOffset === 0}
                    className={`p-1 rounded-lg transition-all opacity-40 hover:opacity-100 disabled:hidden ${colorMode === 'dark' ? 'hover:bg-white/5 text-neutral-400' : 'hover:bg-neutral-100 text-neutral-500'}`}
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* PRIMARY ACTION CTA (Hidden if viewing older weeks) */}
              <AnimatePresence>
                {weekOffset === 0 && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="relative z-10 py-1 overflow-hidden"
                  >
                    {(() => {
                      const todayStr = getTodayISO();
                      const todayStatus = history[todayStr]?.status;

                      if (!todayStatus) {
                        return (
                          <motion.button
                            onClick={(e) => handleToggleHabitCell(todayStr, e)}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className={`w-full py-4 rounded-2xl flex items-center justify-center gap-3 transition-all duration-300 border shadow-lg ${
                              colorMode === 'dark'
                                ? `bg-emerald-500/10 border-emerald-400/30 text-emerald-300 hover:bg-emerald-500/20 shadow-emerald-500/10`
                                : `bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100 shadow-emerald-700/5`
                            }`}
                          >
                            <Check className="w-5 h-5 stroke-[2.5]" />
                            <span className="text-sm font-bold tracking-tight">Log Today as Pure</span>
                          </motion.button>
                        );
                      } else if (todayStatus === 'clean') {
                        return (
                          <div className={`w-full py-4 rounded-2xl flex items-center justify-center gap-3 border ${
                            colorMode === 'dark'
                              ? 'bg-white/[0.02] border-emerald-400/20 text-emerald-400/80'
                              : 'bg-emerald-50/30 border-emerald-100 text-emerald-600/80'
                          }`}>
                            <Shield className="w-5 h-5 stroke-[2]" />
                            <span className="text-sm font-medium italic">Today remains Pure. Hold the line.</span>
                          </div>
                        );
                      } else {
                        return (
                          <button 
                            onClick={(e) => handleToggleHabitCell(todayStr, e)}
                            className={`w-full py-4 rounded-2xl flex items-center justify-center gap-3 border ${
                            colorMode === 'dark'
                              ? 'bg-red-500/10 border-red-400/30 text-red-300'
                              : 'bg-red-50 border-red-100 text-red-700'
                          }`}>
                            <X className="w-5 h-5 stroke-[2.5]" />
                            <span className="text-xs font-bold uppercase tracking-widest">Slipped. Re-center.</span>
                          </button>
                        );
                      }
                    })()}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* 7-column grid layout for 14 cells with swipe detection */}
              <div className="relative overflow-hidden pt-1 min-h-[100px]">
                <AnimatePresence mode="wait">
                  <motion.div 
                    key={weekOffset}
                    initial={{ x: 50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -50, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 350, damping: 25 }}
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.4}
                    onDragEnd={(_e, info) => {
                      const threshold = 50;
                      if (info.offset.x > threshold) {
                        setWeekOffset(prev => prev + 1);
                      } else if (info.offset.x < -threshold && weekOffset > 0) {
                        setWeekOffset(prev => prev - 1);
                      }
                    }}
                    className="grid grid-cols-7 gap-1.5 relative z-10 cursor-grab active:cursor-grabbing"
                  >
                  {getPaginatedDays(weekOffset).map((dateStr) => {
                    const isToday = dateStr === getTodayISO();
                  const log = history[dateStr];
                  const status = log?.status;
                  const { dayNum, weekday } = getDayCellLabel(dateStr);

                  let cellBg = colorMode === 'dark'
                    ? "bg-white/[0.02] border border-white/5 hover:border-white/10 hover:bg-white/[0.05] text-neutral-500"
                    : "bg-white border border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50 text-neutral-400";

                  if (status === 'clean') {
                    cellBg = colorMode === 'dark'
                      ? "bg-emerald-500/10 border-emerald-400/40 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.1)] ring-1 ring-emerald-500/10"
                      : "bg-emerald-50/80 border-emerald-400/60 text-emerald-600 shadow-[0_2px_10px_rgba(16,185,129,0.1)]";
                  } else if (status === 'slip') {
                    cellBg = colorMode === 'dark'
                      ? "bg-red-500/10 border-red-400/40 text-red-400 shadow-[0_0_15px_rgba(239,68,68,0.1)] ring-1 ring-red-500/10"
                      : "bg-red-50/80 border-red-400/60 text-red-600 shadow-[0_2px_10px_rgba(239,68,68,0.1)]";
                  }

                  return (
                    <motion.button
                      key={dateStr}
                      type="button"
                      onClick={(e) => handleToggleHabitCell(dateStr, e)}
                      whileHover={{ scale: 1.1, translateY: -2 }}
                      whileTap={{ scale: 0.92 }}
                      transition={{ type: "spring", stiffness: 400, damping: 15 }}
                      className={`aspect-square flex flex-col items-center justify-center rounded-xl transition-all cursor-pointer relative ${cellBg} ${
                        isToday 
                          ? `ring-1.5 ring-offset-[3px] ${colorMode === 'dark' ? 'ring-offset-black' : 'ring-offset-white'} ${activeTheme.ringToday} shadow-[0_0_15px_rgba(255,255,255,0.1)]` 
                          : ''
                      }`}
                      title={`${dateStr}: ${status || 'unmarked'}`}
                    >
                      {isToday && (
                        <motion.div 
                          animate={{ opacity: [0.3, 0.6, 0.3] }}
                          transition={{ repeat: Infinity, duration: 2 }}
                          className={`absolute inset-0 rounded-xl ring-2 ${activeTheme.progressColorBg} opacity-20`}
                        />
                      )}
                      <span className={`text-[7px] font-black tracking-[0.1em] uppercase block mb-0.5 ${status ? 'opacity-100' : 'opacity-40'}`}>
                        {weekday.substring(0, 3)}
                      </span>
                      <div className="relative flex items-center justify-center">
                        <span className={`text-xs font-bold ${status ? 'scale-0 opacity-0' : 'scale-100 opacity-100'} transition-all duration-300`}>
                          {dayNum}
                        </span>
                        {status === 'clean' && (
                          <motion.div 
                            initial={{ scale: 0, opacity: 0 }} 
                            animate={{ scale: 1, opacity: 1 }} 
                            className="absolute inset-0 flex items-center justify-center"
                          >
                            <Check className="w-4 h-4 stroke-[3]" />
                          </motion.div>
                        )}
                        {status === 'slip' && (
                          <motion.div 
                            initial={{ scale: 0, opacity: 0 }} 
                            animate={{ scale: 1, opacity: 1 }} 
                            className="absolute inset-0 flex items-center justify-center"
                          >
                            <X className="w-4 h-4 stroke-[3]" />
                          </motion.div>
                        )}
                      </div>
                    </motion.button>
                  );
                })}
                </motion.div>
                </AnimatePresence>
              </div>

              {/* Grid Legend metadata in container layout */}
              <div className={`flex flex-wrap justify-center items-center gap-x-4 gap-y-1.5 text-[9px] font-sans tracking-wide text-neutral-500 pt-3 relative z-10 border-t ${
                colorMode === 'dark' ? 'border-neutral-900/10' : 'border-neutral-200'
              }`}>
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>Pure</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                  <span>Slip</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className={`w-1.5 h-1.5 rounded-full ${colorMode === 'dark' ? 'bg-neutral-700' : 'bg-neutral-300'}`} />
                  <span>Unlogged</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className={`w-1.5 h-1.5 rounded-full bg-transparent border ${colorMode === 'dark' ? 'border-neutral-700' : 'border-neutral-300'}`} />
                  <span>Today</span>
                </div>
              </div>
            </div>


            {/* DAILY CITADEL WISDOM CAROUSEL */}
            <div id="wisdom-box" className={`rounded-3xl p-6 relative transition-all duration-500 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] ${
              colorMode === 'dark'
                ? 'bg-white/[0.03] backdrop-blur-2xl border border-white/10'
                : 'bg-white/70 backdrop-blur-md border border-neutral-200'
            }`}>
              <div className="flex justify-between items-center pb-2 border-b border-dashed border-neutral-850/10 dark:border-white/5 mb-3">
                <span className={`text-[10px] font-bold tracking-widest uppercase ${activeTheme.textAccentMuted}`}>
                  {language === 'MM' ? 'Citadel ဉာဏ်ပညာတော်စု' : 'Citadel Mastery Wisdom'}
                </span>
                <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
                  <button 
                    onClick={() => setWisdomLanguage(prev => prev === 'en' ? 'my' : 'en')}
                    className={`text-[9px] font-bold px-1.5 py-0.5 rounded transition-all duration-300 border ${
                      wisdomLanguage === 'my'
                        ? colorMode === 'dark' ? 'bg-amber-400 text-black border-amber-400' : 'bg-amber-600 text-white border-amber-600'
                        : colorMode === 'dark' ? 'bg-transparent text-gray-500 border-white/10 hover:text-gray-300' : 'bg-transparent text-neutral-400 border-neutral-200 hover:text-neutral-600'
                    }`}
                  >
                    {wisdomLanguage === 'en' ? 'EN / MM' : 'MM / EN'}
                  </button>
                  <button 
                    onClick={() => setQuoteIndex((prev: number) => (prev + 1) % OFF_LINE_WISDOM.length)}
                    className={`hover:${activeTheme.textAccent} active:rotate-180 transition-all duration-300 flex items-center justify-center p-1 rounded-md ${
                      colorMode === 'dark' ? 'text-gray-400 hover:text-white' : 'text-neutral-500 hover:text-neutral-900'
                    }`}
                    aria-label="Cycle quotes"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Buddhist/Stoic Section (Interactive quote text area) */}
              <div 
                onClick={() => setIsScienceExpanded(prev => !prev)}
                className={`group cursor-pointer rounded-xl p-3.5 -mx-3.5 -my-2 transition-all duration-300 select-none ${
                  colorMode === 'dark' 
                    ? 'hover:bg-white/5 active:bg-white/10' 
                    : 'hover:bg-neutral-100/50 active:bg-neutral-100 shadow-sm border border-transparent hover:border-neutral-200/40'
                }`}
                title={language === 'MM' ? 'ဦးနှောက်နှင့် အာရုံကြောဆိုင်ရာ အကျိုးကျေးဇူးကို ကြည့်ရန်နှိပ်ပါ' : 'Tap to reveal scientific neurobiological benefit'}
              >
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2.5 mb-2.5 pb-2 sm:pb-0 border-b border-dashed border-neutral-200/10 sm:border-0">
                  <span className={`self-start text-[9px] font-mono font-semibold tracking-wider px-2 py-0.5 rounded-full uppercase ${
                    colorMode === 'dark' ? 'bg-amber-950/30 text-amber-400 border border-amber-900/40' : 'bg-amber-50 text-amber-700 border border-amber-200'
                  }`}>
                    {language === 'MM' ? currentQuote.categoryBurmese : currentQuote.category}
                  </span>
                  
                  {/* Elegant interactive cue indicator */}
                  <div className={`flex items-center gap-1.5 text-[9px] font-medium tracking-wide transition-all ${
                    isScienceExpanded 
                      ? colorMode === 'dark' ? 'text-emerald-400/90' : 'text-emerald-600'
                      : colorMode === 'dark' ? 'text-neutral-500 group-hover:text-amber-400' : 'text-neutral-450 group-hover:text-amber-600'
                  }`}>
                    <span className="text-[8.5px] font-sans opacity-70 group-hover:opacity-100 transition-opacity duration-300 whitespace-normal leading-normal">
                      {isScienceExpanded 
                        ? (language === 'MM' ? "ပြန်ပိတ်ရန်" : "Hide science fact") 
                        : (language === 'MM' ? "ဦးနှောက်နှင့် အာရုံကြောဆိုင်ရာ အကျိုးကျေးဇူးကို ကြည့်ရန်နှိပ်ပါ" : "Tap for science truth")}
                    </span>
                    <ChevronDown className={`w-3.5 h-3.5 flex-shrink-0 transition-transform duration-300 ${isScienceExpanded ? 'rotate-180' : 'rotate-0'}`} />
                  </div>
                </div>

                <div className="min-h-[64px] sm:min-h-[52px]">
                  <p className={`text-xs font-serif italic leading-relaxed ${
                    colorMode === 'dark' ? 'text-gray-300' : 'text-neutral-800'
                  }`}>
                    {typedQuote}
                    {typedQuote.length < (language === 'MM' ? (currentQuote.quoteBurmese || '').length : currentQuote.quote.length) && (
                      <span className="inline-block w-1 h-3 bg-amber-400 ml-0.5 animate-pulse align-middle" />
                    )}
                  </p>
                </div>
              </div>

              {/* Neurobiological Section */}
              <div className={`grid transition-all duration-305 ease-in-out ${
                isScienceExpanded 
                  ? 'grid-rows-[1fr] opacity-100 border-t pt-2' 
                  : 'grid-rows-[0fr] opacity-0 pointer-events-none'
              } ${
                colorMode === 'dark' ? 'border-white/5' : 'border-neutral-150'
              }`}>
                <div className="overflow-hidden">
                  <div className="space-y-2 pt-2">
                    <div className="flex items-center gap-1.5">
                      <span className={`text-[9px] font-mono font-semibold tracking-wider px-2 py-0.5 rounded-full uppercase ${
                        colorMode === 'dark' ? 'bg-emerald-950/30 text-emerald-400 border border-emerald-900/40' : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      }`}>
                        {language === 'MM' ? currentQuote.scienceLabelBurmese : currentQuote.scienceLabel}
                      </span>
                    </div>
                    <div className="min-h-[80px] sm:min-h-[60px]">
                      <p className={`text-[11px] leading-relaxed ${
                        colorMode === 'dark' ? 'text-gray-400' : 'text-neutral-650'
                      }`}>
                        {typedScienceFact}
                        {typedScienceFact.length < (language === 'MM' ? (currentQuote.scienceFactBurmese || '').length : currentQuote.scienceFact.length) && (
                          <span className="inline-block w-1 h-3 bg-emerald-400 ml-0.5 animate-pulse align-middle" />
                        )}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        )}        {/* ================= TAB 2: CALENDAR & LOGS ================= */}
        {activeTab === 'calendar' && (
          <div className="space-y-4 animate-fadeIn">
            
            {/* MONTH TITLE AND NAVIGATION CONTROLS */}
            <div className={`rounded-3xl p-6 transition-all duration-500 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] ${
              colorMode === 'dark'
                ? 'bg-white/[0.03] backdrop-blur-2xl border border-white/10'
                : 'bg-white/70 backdrop-blur-md border border-neutral-200 shadow-sm'
            }`}>
              <div className="flex justify-between items-center mb-5">
                <button 
                  onClick={handleMonthPrev}
                  className={`p-1 px-2.5 rounded border transition-colors ${
                    colorMode === 'dark' 
                      ? 'bg-neutral-950 hover:bg-neutral-800 border-neutral-800/80 text-gray-400 hover:text-white' 
                      : 'bg-white hover:bg-neutral-100 border-neutral-200 text-neutral-600 hover:text-neutral-900'
                  }`}
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                
                <h3 className={`text-sm font-semibold tracking-widest uppercase ${
                  colorMode === 'dark' ? 'text-white' : 'text-neutral-900'
                }`}>
                  {MONTHS[calendarMonth]} {calendarYear}
                </h3>
                
                <button 
                  onClick={handleMonthNext}
                  className={`p-1 px-2.5 rounded border transition-colors ${
                    colorMode === 'dark' 
                      ? 'bg-neutral-950 hover:bg-neutral-800 border-neutral-800/80 text-gray-400 hover:text-white' 
                      : 'bg-white hover:bg-neutral-100 border-neutral-200 text-neutral-600 hover:text-neutral-900'
                  }`}
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Minimalist Legend for Day Logs */}
              <div className={`flex justify-between items-center mb-5 text-[10px] border-b pb-3 ${
                colorMode === 'dark' ? 'text-gray-400 border-neutral-900' : 'text-neutral-500 border-neutral-200'
              }`}>
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded bg-emerald-950 border border-emerald-500/50 animate-pulse" />
                  <span>Pure (Clean)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded bg-rose-950 border border-rose-500/50" />
                  <span>Slip</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className={`w-2.5 h-2.5 rounded border ${
                    colorMode === 'dark' ? 'bg-neutral-850 border-neutral-800' : 'bg-neutral-205 border-neutral-200 shadow-sm'
                  }`} />
                  <span>No Entry</span>
                </div>
              </div>

              {/* Grid System Layout for weekdays */}
              <div className="grid grid-cols-7 gap-y-3.5 gap-x-2 text-center text-xs">
                {['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'].map((wd, index) => (
                  <span 
                    key={wd} 
                    className={`text-[10px] font-bold tracking-widest ${
                      index === 0 ? 'text-red-500/80' : colorMode === 'dark' ? 'text-gray-500' : 'text-neutral-400'
                    }`}
                  >
                    {wd}
                  </span>
                ))}
                
                {/* Spacing empty grids beforehand */}
                {Array.from({ length: getFirstDayOffset() }).map((_, idx) => (
                  <div key={`empty-grid-offset-${idx}`} className="w-8 h-8" />
                ))}

                {/* Actual Days Loop */}
                {daysInMonth().map((dateStr) => {
                  const dayNum = Number(dateStr.split('-')[2]);
                  const dayStatusObj = history[dateStr];
                  const dayStatus = dayStatusObj?.status || 'none';
                  const isToday = dateStr === getTodayISO();
                  
                  let cellStyle = colorMode === 'dark' 
                    ? "text-gray-400 hover:bg-neutral-800 border border-transparent"
                    : "text-neutral-700 hover:bg-neutral-200 border border-transparent";
                  
                  if (dayStatus === 'clean') {
                    cellStyle = colorMode === 'dark'
                      ? "bg-emerald-500/10 border-emerald-400/40 text-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.1)] ring-1 ring-emerald-500/10 font-bold"
                      : "bg-emerald-50/80 border-emerald-400/60 text-emerald-600 font-bold shadow-[0_2px_8px_rgba(16,185,129,0.1)]";
                  } else if (dayStatus === 'slip') {
                    cellStyle = colorMode === 'dark'
                      ? "bg-red-500/10 border-red-400/40 text-red-400 shadow-[0_0_12px_rgba(239,68,68,0.1)] ring-1 ring-red-500/10 font-bold"
                      : "bg-red-50/80 border-red-400/60 text-red-600 font-bold shadow-[0_2px_8px_rgba(239,68,68,0.1)]";
                  } else {
                    cellStyle = colorMode === 'dark'
                      ? "bg-white/[0.02] border border-white/5 text-gray-500 hover:text-white hover:border-white/10 hover:bg-white/[0.05]"
                      : "bg-neutral-50/50 border border-neutral-200 text-neutral-450 hover:text-neutral-800 hover:bg-neutral-100 hover:border-neutral-300";
                  }

                  if (isToday) {
                    cellStyle += ` ring-2 ring-offset-2 ${colorMode === 'dark' ? 'ring-offset-black' : 'ring-offset-white'} ${activeTheme.ringToday}`;
                  }

                  const hasJournal = dayStatusObj?.journal && dayStatusObj.journal.trim().length > 0;

                  return (
                    <button
                      key={dateStr}
                      onClick={() => handleSelectDate(dateStr)}
                      className={`h-8 w-8 mx-auto flex flex-col items-center justify-center rounded-lg relative transition-all text-xs cursor-pointer ${cellStyle}`}
                    >
                      <span>{dayNum}</span>
                      
                      {/* Journal indicator dot */}
                      {hasJournal && (
                        <span className={`absolute bottom-0.5 w-1 h-1 ${activeTheme.journalDot} rounded-full`} />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* INTERACTIVE MODAL ACTION SHEET FOR SELECTED DATE */}
            {selectedCalendarDate && (
              <div className={`rounded-3xl p-6 space-y-5 animate-scaleUp transition-all duration-500 shadow-[0_8px_32px_0_rgba(0,0,0,0.4)] ${
                colorMode === 'dark' 
                  ? 'bg-neutral-900/80 backdrop-blur-2xl border border-white/10 text-gray-200' 
                  : 'bg-white/80 backdrop-blur-md border border-neutral-200 text-neutral-850 shadow-lg'
              }`}>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-1.5">
                    <Calendar className={`w-3.5 h-3.5 ${activeTheme.textAccent}`} />
                    <span className={`text-xs font-bold tracking-wider ${colorMode === 'dark' ? 'text-white' : 'text-neutral-900'}`}>
                      Audit Log: {selectedCalendarDate}
                    </span>
                  </div>
                  <button 
                    onClick={() => setSelectedCalendarDate(null)} 
                    className="text-gray-500 hover:text-red-500 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-2.5">
                  <button 
                    onClick={() => handleDayAction(selectedCalendarDate, 'clean')}
                    className={`flex flex-col items-center gap-1.5 p-3 rounded-2xl transition-all border ${
                      history[selectedCalendarDate]?.status === 'clean' 
                        ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/60 shadow-[0_0_15px_rgba(16,185,129,0.2)] ring-1 ring-emerald-500/20 scale-[1.02] font-bold' 
                        : colorMode === 'dark'
                          ? 'bg-white/[0.02] border-white/10 text-gray-400 hover:bg-white/[0.05] hover:border-white/20'
                          : 'bg-white border-neutral-200 text-neutral-500 hover:bg-neutral-50 hover:border-neutral-300 shadow-sm'
                    }`}
                  >
                    <Check className={`w-4 h-4 ${history[selectedCalendarDate]?.status === 'clean' ? 'stroke-[3]' : 'stroke-[2]'}`} />
                    <span className="text-[10px] font-bold tracking-wider uppercase">Pure</span>
                  </button>

                  <button 
                    onClick={() => handleDayAction(selectedCalendarDate, 'slip')}
                    className={`flex flex-col items-center gap-1.5 p-3 rounded-2xl transition-all border ${
                      history[selectedCalendarDate]?.status === 'slip' 
                        ? 'bg-red-500/15 text-red-300 border-red-500/60 shadow-[0_0_15px_rgba(239,68,68,0.2)] ring-1 ring-red-500/20 scale-[1.02] font-bold' 
                        : colorMode === 'dark'
                          ? 'bg-white/[0.02] border-white/10 text-gray-400 hover:bg-white/[0.05] hover:border-white/20'
                          : 'bg-white border-neutral-200 text-neutral-500 hover:bg-neutral-50 hover:border-neutral-300 shadow-sm'
                    }`}
                  >
                    <X className={`w-4 h-4 ${history[selectedCalendarDate]?.status === 'slip' ? 'stroke-[3]' : 'stroke-[2]'}`} />
                    <span className="text-[10px] font-bold tracking-wider uppercase">Slip</span>
                  </button>

                  <button 
                    onClick={() => handleDayAction(selectedCalendarDate, 'undo')}
                    className={`flex flex-col items-center gap-1.5 p-3 rounded-2xl border transition-colors ${
                      colorMode === 'dark'
                        ? 'bg-white/[0.01] border-white/5 text-gray-500 hover:bg-white/5 hover:text-gray-300'
                        : 'bg-neutral-50 border-neutral-200 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-600'
                    }`}
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span className="text-[10px] font-bold tracking-wider uppercase">Clear</span>
                  </button>
                </div>

                {/* Journal entry inside date audit */}
                <div className={`space-y-1.5 pt-2 border-t ${colorMode === 'dark' ? 'border-neutral-850' : 'border-neutral-200'}`}>
                  <div className="flex justify-between">
                    <label className={`text-[10px] uppercase font-mono tracking-wider ${
                      colorMode === 'dark' ? 'text-gray-400' : 'text-neutral-550'
                    }`}>Mindfulness Reflection / Audit notes:</label>
                    <span className="text-[9px] text-gray-500 font-mono">{journalInput.length} chars</span>
                  </div>
                  <textarea
                    rows={2}
                    className={`w-full border rounded-xl p-2.5 text-xs focus:outline-none transition-colors duration-300 ${activeTheme.focusBorder} ${
                      colorMode === 'dark' 
                        ? 'bg-neutral-950 border-neutral-850 text-white placeholder-gray-650' 
                        : 'bg-white border-neutral-200 text-neutral-900 placeholder-neutral-400'
                    }`}
                    placeholder="Write self reflections or notes triggers here..."
                    value={journalInput}
                    onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setJournalInput(e.target.value)}
                  />
                  <div className="flex justify-end pt-1">
                    <button 
                      onClick={() => handleSaveJournal(selectedCalendarDate)}
                      className={`px-4 py-1.5 ${activeTheme.bgButton} rounded-lg text-[11px] font-semibold text-white transition-colors cursor-pointer shadow-sm`}
                    >
                      Save Reflection & Log
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* SECURE DATABASE JOURNAL METRICS TRACKER */}
            <div className={`rounded-3xl p-6 space-y-5 transition-all duration-500 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] ${
              colorMode === 'dark'
                ? 'bg-white/[0.03] backdrop-blur-2xl border border-white/10'
                : 'bg-white/70 backdrop-blur-md border border-neutral-200 shadow-sm'
            }`}>
              <h4 className={`text-xs font-semibold tracking-widest uppercase mb-1 ${
                colorMode === 'dark' ? 'text-white' : 'text-neutral-905'
              }`}>
                Sanctuary History Metrics
              </h4>
              <div className="grid grid-cols-2 gap-4">
                <div className={`border p-4 rounded-xl text-center ${
                  colorMode === 'dark' ? 'bg-neutral-900/40 border-neutral-850' : 'bg-white border-neutral-200/60 shadow-sm'
                }`}>
                  <div className="text-xl font-semibold text-emerald-400 font-mono">
                    {totalCleanDays}
                  </div>
                  <div className="text-[10px] tracking-wider text-gray-500 uppercase mt-1">Confirmed Pure</div>
                </div>
                <div className={`border p-4 rounded-xl text-center ${
                  colorMode === 'dark' ? 'bg-neutral-900/40 border-neutral-850' : 'bg-white border-neutral-200/60 shadow-sm'
                }`}>
                  <div className="text-xl font-semibold text-rose-400 font-mono">
                    {totalSlips}
                  </div>
                  <div className="text-[10px] tracking-wider text-gray-500 uppercase mt-1">Slips Tracked</div>
                </div>
              </div>
              
              <div className={`border-t pt-3 ${colorMode === 'dark' ? 'border-neutral-900' : 'border-neutral-250/70'}`}>
                <span className={`text-[10px] font-bold tracking-widest uppercase block mb-2 ${
                  colorMode === 'dark' ? 'text-gray-400' : 'text-neutral-800'
                }`}>Logged Mentations / Notes Feed</span>
                <div className="max-h-48 overflow-y-auto space-y-2.5 pr-1 [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-thumb]:bg-neutral-700/65 [&::-webkit-scrollbar-thumb]:rounded-full">
                  {Object.keys(history).length === 0 ? (
                    <p className="text-[11px] text-gray-650 italic">No notes logged yet. Use the calendar above to log days and reflections.</p>
                  ) : (
                    (Object.entries(history) as [string, DayLog][])
                      .filter(([_, log]) => log && log.journal && log.journal.trim().length > 0)
                      .sort((a, b) => Date.parse(b[0]) - Date.parse(a[0]))
                      .map(([date, log]) => (
                        <div key={date} className={`p-2.5 rounded-lg border space-y-1 transition-all duration-300 ${
                          colorMode === 'dark' ? 'bg-neutral-900/50 border-neutral-850/60' : 'bg-white border-neutral-200 shadow-[0_1px_3px_rgba(0,0,0,0.01)]'
                        }`}>
                          <div className="flex justify-between items-center">
                            <span className="font-mono text-[9px] text-gray-500 font-semibold">{date}</span>
                            <span className={`text-[8px] uppercase tracking-widest px-1.5 rounded-sm ${
                              log.status === 'clean' ? 'bg-emerald-900/40 text-emerald-400 border border-emerald-850/30' : 'bg-rose-950/40 text-rose-400 border border-rose-850/30'
                            }`}>
                              {log.status === 'clean' ? 'Pure' : 'Slip'}
                            </span>
                          </div>
                          <p className={`text-[11px] font-serif ${colorMode === 'dark' ? 'text-gray-300' : 'text-neutral-750'}`}>"{log.journal}"</p>
                        </div>
                      ))
                  )}
                </div>
              </div>

            </div>

          </div>
        )}

        {/* ================= TAB 3: ACHIEVEMENTS ================= */}
        {activeTab === 'citadel' && (
          <div className="space-y-4 animate-fadeIn">
            <div className="mb-2">
              <h3 className={`text-sm font-semibold tracking-widest uppercase ${
                colorMode === 'dark' ? 'text-white' : 'text-neutral-900'
              }`}>Citadel Achievements</h3>
              <p className={`text-xs ${
                colorMode === 'dark' ? 'text-gray-500' : 'text-neutral-500'
              }`}>Milestones verified locally using on-device trackers.</p>
            </div>

            {[
              { id: "1d", title: "First Step", desc: "Conquer your initial 24 hours Setup", days: 1, unlocked: achievedDays >= 1 },
              { id: "3d", title: "Three Pillars", desc: "Maintain conscious presence for 3 Days", days: 3, unlocked: achievedDays >= 3 },
              { id: "7d", title: "One Week Vanguard", desc: "Protect your inner thoughts for 7 Days", days: 7, unlocked: achievedDays >= 7 },
              { id: "14d", title: "Fortress of Solitude", desc: "Achieve complete sensory stillness (14 Days)", days: 14, unlocked: achievedDays >= 14 },
              { id: "30d", title: "Citadel Overlord", desc: "Command complete focus for 30 consecutive days", days: 30, unlocked: achievedDays >= 30 },
              { id: "90d", title: "Archon Sovereign", desc: "Transform your habits and achieve absolute mastery", days: 90, unlocked: achievedDays >= 90 }
            ].map(achievement => (
              <div 
                key={achievement.id}
                className={`flex items-center justify-between p-5 rounded-3xl transition-all duration-500 shadow-[0_8px_24px_rgba(0,0,0,0.2)] ${
                  achievement.unlocked 
                    ? colorMode === 'dark'
                      ? 'bg-white/[0.04] backdrop-blur-2xl border border-white/10 opacity-100' 
                      : 'bg-white/70 backdrop-blur-md border border-neutral-200 opacity-100 shadow-sm'
                    : colorMode === 'dark'
                      ? 'bg-white/[0.01] border-white/5 opacity-40'
                      : 'bg-white/40 border-neutral-200 opacity-50 shadow-none'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-lg border transition-colors ${
                    achievement.unlocked 
                      ? colorMode === 'dark'
                        ? 'bg-emerald-900/30 border-emerald-500/30 text-emerald-400' 
                        : 'bg-emerald-100/60 border-emerald-300 text-emerald-700'
                      : colorMode === 'dark'
                        ? 'bg-neutral-900 border-neutral-800 text-gray-600'
                        : 'bg-white border-neutral-200 text-neutral-400'
                  }`}>
                    <Award className={`w-4.5 h-4.5 stroke-[1.5] ${achievement.unlocked ? 'animate-bounce' : ''}`} />
                  </div>
                  <div>
                    <h4 className={`text-xs font-semibold ${
                      achievement.unlocked 
                        ? colorMode === 'dark' ? 'text-gray-100' : 'text-neutral-900' 
                        : colorMode === 'dark' ? 'text-gray-400' : 'text-neutral-500'
                    }`}>
                      {achievement.title}
                    </h4>
                    <p className="text-[11px] text-gray-500 leading-normal">{achievement.desc}</p>
                    {achievement.unlocked ? (
                      <span className="text-[9px] text-emerald-400 font-bold block mt-0.5">UNLOCKED ✓</span>
                    ) : (
                      <div className="mt-1 flex items-center gap-1">
                        <div className={`w-16 h-1 rounded-full overflow-hidden ${colorMode === 'dark' ? 'bg-neutral-900' : 'bg-neutral-200'}`}>
                          <div 
                            style={{ width: `${Math.min(100, Math.round((achievedDays / achievement.days) * 100))}%` }}
                            className={`h-full ${activeTheme.progressColorBg}`}
                          />
                        </div>
                        <span className="text-[8px] text-gray-500">{achievedDays}/{achievement.days} days</span>
                      </div>
                    )}
                  </div>
                </div>
                <span className={`font-mono text-[10px] px-2.5 py-1 rounded-md border ${
                  achievement.unlocked 
                    ? colorMode === 'dark'
                      ? 'bg-emerald-900/20 border-emerald-800/40 text-emerald-300 font-semibold' 
                      : 'bg-emerald-100/60 border-emerald-250 text-emerald-700 font-semibold'
                    : colorMode === 'dark'
                      ? 'bg-neutral-900 border-neutral-800/60 text-gray-600'
                      : 'bg-white border-neutral-200 text-neutral-400'
                }`}>
                  {achievement.id.toUpperCase()}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* ================= TAB 4: PROFILE & SETTINGS ================= */}
        {activeTab === 'profile' && (
          <div className="space-y-4 animate-fadeIn pb-12">
            
            {/* MINIMAL HEADER & USER PROFILE */}
            <div className={`flex items-center gap-4 p-5 rounded-3xl transition-all duration-500 shadow-lg ${
              colorMode === 'dark'
                ? 'bg-white/[0.03] backdrop-blur-2xl border border-white/10 shadow-black/20'
                : 'bg-white/40 backdrop-blur-md border border-neutral-200 shadow-sm'
            }`}>
              <div className={`w-11 h-11 rounded-full flex items-center justify-center border transition-all duration-300 ${
                colorMode === 'dark' 
                  ? 'bg-neutral-900/60 border-neutral-800 text-amber-400' 
                  : 'bg-white border-neutral-200 text-amber-600 shadow-sm'
              }`}>
                <Shield className="w-5 h-5 stroke-[1.8]" />
              </div>
              <div className="flex-1">
                <h3 className={`text-xs font-bold tracking-widest uppercase ${
                  colorMode === 'dark' ? 'text-white' : 'text-neutral-900'
                }`}>Vanguard Guardian</h3>
                <div className="flex items-center gap-2 mt-1">
                  <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded uppercase tracking-wider ${
                    colorMode === 'dark' ? 'bg-amber-950/40 text-amber-400' : 'bg-amber-50 text-amber-700'
                  }`}>
                    LEVEL {achievedDays >= 30 ? 3 : (achievedDays >= 7 ? 2 : 1)}
                  </span>
                  <span className="text-[9px] text-neutral-500 uppercase tracking-tighter opacity-60">Session Validated</span>
                </div>
              </div>
            </div>

            {/* UNIFIED CONTROL CARD (Brightness + Theme) */}
            <div className={`rounded-3xl p-6 space-y-6 transition-all duration-500 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] ${
              colorMode === 'dark'
                ? 'bg-white/[0.03] backdrop-blur-2xl border border-white/10'
                : 'bg-white/70 backdrop-blur-md border border-neutral-200'
            }`}>
              {/* Brightness Controls */}
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => toggleTheme('dark')}
                    className={`relative py-3 rounded-xl border text-[10px] font-bold tracking-[0.2em] transition-all duration-300 cursor-pointer flex items-center justify-center gap-2.5 ${
                      colorMode === 'dark' 
                        ? 'bg-neutral-900/40 border-white/20 text-white shadow-[0_0_15px_rgba(255,255,255,0.05)] ring-1 ring-white/20' 
                        : 'bg-neutral-50/50 border-neutral-200/50 text-neutral-400 hover:text-neutral-600 hover:bg-neutral-100/50'
                    }`}
                  >
                    <Moon className="w-3.5 h-3.5" />
                    <span>BLACK</span>
                  </button>
                  <button
                    onClick={() => toggleTheme('light')}
                    className={`relative py-3 rounded-xl border text-[10px] font-bold tracking-[0.2em] transition-all duration-300 cursor-pointer flex items-center justify-center gap-2.5 ${
                      colorMode === 'light' 
                        ? 'bg-white border-neutral-900/10 text-neutral-900 shadow-sm ring-1 ring-neutral-900/10' 
                        : 'bg-neutral-950/20 border-white/5 text-neutral-500 hover:text-neutral-300'
                    }`}
                  >
                    <Sun className="w-3.5 h-3.5" />
                    <span>WHITE</span>
                  </button>
                </div>
              </div>

              {/* Theme Controls */}
              <div className="pt-5 border-t border-dashed border-neutral-500/10 dark:border-white/5 grid grid-cols-3 gap-2.5">
                {(Object.keys(THEMES) as ThemeId[]).map((id) => {
                  const isCurrent = themeId === id;
                  const t = THEMES[id];
                  return (
                    <button
                      key={id}
                      onClick={() => setThemeId(id)}
                      className={`py-2.5 rounded-xl border text-[9px] font-bold tracking-widest transition-all duration-300 cursor-pointer flex flex-col items-center gap-1.5 ${
                        isCurrent 
                          ? `bg-neutral-900/10 dark:bg-white/5 border-neutral-950/20 dark:border-white/20 text-neutral-900 dark:text-white ring-1 ring-neutral-950/10 dark:ring-white/10` 
                          : 'bg-transparent border-transparent text-neutral-450 hover:text-neutral-700 dark:hover:text-neutral-300'
                      }`}
                    >
                      <div className={`w-1.5 h-1.5 rounded-full ${t.dotBg}`} />
                      <span className="uppercase opacity-80">{t.name.split(' ')[1]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* SOBRIETY LOG CONFIGURATION CARDS */}
            <div className={`rounded-3xl p-6 space-y-5 transition-all duration-500 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] ${
              colorMode === 'dark'
                ? 'bg-white/[0.03] backdrop-blur-2xl border border-white/10'
                : 'bg-white/70 backdrop-blur-md border border-neutral-200'
            }`}>
              <div className="flex items-center gap-2">
                <Edit3 className={`w-3.5 h-3.5 ${activeTheme.textAccent}`} />
                <span className={`text-[10px] font-bold tracking-[0.2em] uppercase ${
                  colorMode === 'dark' ? 'text-white/80' : 'text-neutral-500'
                }`}>Sanctuary Timeline</span>
              </div>
              <div className="space-y-3">
                <input 
                  type="datetime-local" 
                  className={`w-full border rounded-xl px-4 py-3 text-[11px] focus:outline-none transition-all duration-300 ${
                    colorMode === 'dark' 
                      ? 'bg-neutral-950/40 border-white/10 text-white' 
                      : 'bg-neutral-50/50 border-neutral-200/50 text-neutral-900 shadow-inner'
                  } ${activeTheme.focusBorder}`}
                  value={customStartInput || new Date(sobrietyStart - (new Date()).getTimezoneOffset() * 60000).toISOString().slice(0, 16)} 
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCustomStartInput(e.target.value)}
                />
                <div className="flex gap-2.5">
                  <button 
                    onClick={saveCustomStart}
                    disabled={isSaving}
                    className={`flex-1 py-3 rounded-xl text-[10px] font-bold tracking-[0.2em] uppercase transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-sm active:scale-95 disabled:scale-100 disabled:cursor-default ${
                      isSaving 
                        ? colorMode === 'dark' ? 'bg-neutral-800 text-neutral-400' : 'bg-neutral-200 text-neutral-500'
                        : `${activeTheme.bgButton} text-white`
                    }`}
                  >
                    {isSaving ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        SAVED!
                      </>
                    ) : (
                      <>
                        <Check className="w-3.5 h-3.5" /> Save
                      </>
                    )}
                  </button>
                  <button 
                    onClick={resetSobrietyToNow}
                    className="flex-1 py-3 border border-rose-950/60 bg-rose-950/20 hover:bg-rose-950/40 text-rose-455 rounded-xl text-[10px] font-bold tracking-[0.2em] uppercase transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-sm active:scale-95"
                  >
                    <AlertTriangle className="w-3.5 h-3.5" /> Start Now
                  </button>
                </div>
              </div>
            </div>

            {/* HAPTIC / TACTILE FEEDBACK CONFIGURATION CARD */}
            <div className={`rounded-3xl p-6 space-y-5 transition-all duration-500 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] ${
              colorMode === 'dark'
                ? 'bg-white/[0.03] backdrop-blur-2xl border border-white/10'
                : 'bg-white/70 backdrop-blur-md border border-neutral-200'
            }`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Activity className={`w-3.5 h-3.5 ${activeTheme.textAccent}`} />
                  <span className={`text-[10px] font-bold tracking-[0.2em] uppercase ${
                    colorMode === 'dark' ? 'text-white/80' : 'text-neutral-500'
                  }`}>
                    {language === 'MM' ? 'တုန်ခါမှုဆိုင်ရာ စနစ်များ' : 'Tactile Feedback'}
                  </span>
                </div>
                
                {/* Enable/Disable Toggle Switch */}
                <button
                  onClick={() => {
                    const nextVal = !hapticEnabled;
                    setHapticEnabled(nextVal);
                    if (nextVal) {
                      if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
                        try {
                          navigator.vibrate(12);
                        } catch (e) {}
                      }
                    }
                  }}
                  className={`w-9 h-5 rounded-full p-0.5 transition-all duration-300 relative cursor-pointer ${
                    hapticEnabled 
                      ? colorMode === 'dark' ? 'bg-amber-400' : 'bg-amber-600'
                      : colorMode === 'dark' ? 'bg-neutral-800' : 'bg-neutral-200'
                  }`}
                  aria-label="Toggle haptic feedback"
                >
                  <div className={`w-4 h-4 rounded-full bg-white transition-all duration-300 shadow-sm ${
                    hapticEnabled ? 'translate-x-[16px]' : 'translate-x-0'
                  }`} />
                </button>
              </div>

              {hapticEnabled && (
                <div className="space-y-3 animate-fadeIn">
                  <div className="text-[10px] uppercase font-bold tracking-wider opacity-60 text-left">
                    {language === 'MM' ? 'တုန်ခါမှု အရှိန်အဝါ' : 'Vibration Intensity'}
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {(['low', 'medium', 'high'] as const).map((intensity) => {
                      const isSelected = hapticIntensity === intensity;
                      
                      const label = intensity === 'low' 
                        ? (language === 'MM' ? 'နိမ့်' : 'LOW')
                        : intensity === 'medium'
                          ? (language === 'MM' ? 'လတ်' : 'MED')
                          : (language === 'MM' ? 'မြင့်' : 'HIGH');

                      return (
                        <button
                          key={intensity}
                          onClick={() => {
                            setHapticIntensity(intensity);
                            if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
                              try {
                                if (intensity === 'low') {
                                  navigator.vibrate(5);
                                } else if (intensity === 'medium') {
                                  navigator.vibrate(15);
                                } else {
                                  navigator.vibrate(30);
                                }
                              } catch (e) {}
                            }
                          }}
                          className={`py-2 rounded-xl border text-[9px] font-bold tracking-widest transition-all duration-300 cursor-pointer flex items-center justify-center ${
                            isSelected 
                              ? colorMode === 'dark'
                                ? 'bg-amber-400/10 border-amber-400 text-amber-400'
                                : 'bg-amber-50/70 border-amber-600 text-amber-700'
                              : colorMode === 'dark'
                                ? 'bg-transparent border-white/5 text-neutral-500 hover:text-neutral-300'
                                : 'bg-transparent border-neutral-200 text-neutral-450 hover:text-neutral-700'
                          }`}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* INTERACTIVE ACTION ROWS */}
            <div className={`rounded-3xl overflow-hidden transition-all duration-500 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] ${
              colorMode === 'dark'
                ? 'bg-white/[0.03] backdrop-blur-2xl border border-white/10'
                : 'bg-white/70 backdrop-blur-md border border-neutral-200'
            }`}>
              <div className="flex flex-col">
                <button
                  onClick={clearDatabase}
                  className={`flex items-center justify-between p-5 group cursor-pointer transition-all duration-300 ${
                    colorMode === 'dark' ? 'hover:bg-red-950/20' : 'hover:bg-rose-50/50'
                  }`}
                >
                  <div className="flex items-center gap-4 overflow-hidden">
                    <Trash className="w-4 h-4 flex-shrink-0 text-rose-500 group-hover:scale-110 transition-transform" />
                    <div className="text-left overflow-hidden">
                      <span className={`text-[11px] font-bold block truncate ${colorMode === 'dark' ? 'text-rose-400/80' : 'text-rose-600'}`}>Clear History</span>
                      <span className="text-[9px] text-neutral-500/60 uppercase tracking-widest mt-0.5 block truncate">Permanent Wipe</span>
                    </div>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 flex-shrink-0 text-neutral-500 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            {/* MINIMALIST VERSION FOOTER */}
            <div className="pt-8 text-center animate-fadeIn">
              <p className="text-[10px] text-neutral-500 tracking-[0.25em] uppercase font-bold opacity-40">
                v1.2.4 &bull; offline-integrity validated &bull; local storage
              </p>
            </div>

            {backupStatus && (
              <div className={`mt-2 p-3 rounded-xl ${activeTheme.notificationBoxBg} text-center text-[10px] uppercase font-bold tracking-widest animate-scaleUp`}>
                {backupStatus}
              </div>
            )}

          </div>
        )}

      </main>

      {/* UNIVERSAL MINIMALIST BOTTOM NAVIGATION BAR */}
      <nav id="app-footer-navbar" className={`px-6 pb-8 pt-4 flex justify-around items-center z-10 transition-all duration-500 shadow-[0_-8px_32px_rgba(0,0,0,0.2)] ${
        colorMode === 'dark' 
          ? 'bg-neutral-950/80 backdrop-blur-2xl border-t border-white/5' 
          : 'bg-white/95 backdrop-blur-md border-t border-neutral-200'
      }`}>
        {[
          { id: 'home', icon: Shield },
          { id: 'calendar', icon: Calendar },
          { id: 'citadel', icon: Award },
          { id: 'profile', icon: User }
        ].map(tab => {
          const IconComponent = tab.icon;
          const isSelected = activeTab === tab.id;
          return (
            <button
              id={`nav-item-${tab.id}`}
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className="flex flex-col items-center py-2 px-4 transition-all duration-300 relative group cursor-pointer"
            >
              <IconComponent className={`w-5 h-5 transition-transform duration-200 group-hover:scale-115 ${
                isSelected 
                  ? activeTheme.navItemActive 
                  : colorMode === 'dark' 
                    ? 'text-neutral-500 stroke-[1.5]' 
                    : 'text-neutral-400 stroke-[1.5]'
              }`} />
              {isSelected && (
                <div className={`absolute bottom-0 w-1.5 h-1.5 rounded-full ${activeTheme.navActiveDot} animate-pulse shadow-[0_0_8px_currentColor]`} />
              )}
            </button>
          );
        })}
      </nav>

      {/* FLOAT TOAST FOR EXIT OPT-IN SIGNAL */}
      {toastNotice && (
        <div className={`fixed bottom-24 left-1/2 -translate-x-1/2 z-40 px-4.5 py-2.5 rounded-full shadow-2xl text-[11px] font-semibold tracking-wide border transition-all duration-300 animate-fadeIn ${
          colorMode === 'dark' 
            ? 'bg-neutral-900/90 border-neutral-800 text-neutral-200 backdrop-blur-md' 
            : 'bg-white/95 border-neutral-200 text-neutral-800 backdrop-blur-md shadow-neutral-900/5'
        }`}>
          {toastNotice}
        </div>
      )}

      {/* CUSTOM IN-APP DIALOG (ALERT/CONFIRM MODAL) */}
      {customModal.isOpen && (
        <div className="absolute inset-0 z-50 flex items-center justify-center p-6 bg-black/80 backdrop-blur-md animate-fadeIn">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className={`w-full max-w-xs rounded-3xl p-6 border shadow-[0_24px_64px_rgba(0,0,0,0.8)] space-y-5 transition-all duration-300 ${
              colorMode === 'dark' 
                ? 'bg-neutral-900/90 border-white/10 text-gray-200' 
                : 'bg-white border-neutral-200 text-neutral-800'
            }`}
          >
            <div className="flex items-start gap-3">
              <div className={`p-2 rounded-lg flex-shrink-0 ${
                customModal.type === 'confirm' 
                  ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20' 
                  : 'bg-rose-500/10 text-rose-500 border border-rose-500/20'
              }`}>
                <AlertTriangle className="w-4 h-4" />
              </div>
              <div className="space-y-1 flex-1 min-w-0">
                <h3 className={`text-xs font-bold uppercase tracking-wider ${
                  colorMode === 'dark' ? 'text-white' : 'text-neutral-900'
                }`}>
                  {customModal.title}
                </h3>
                <p className={`text-[11px] leading-relaxed font-sans ${
                  colorMode === 'dark' ? 'text-neutral-400' : 'text-neutral-500'
                }`}>
                  {customModal.message}
                </p>
              </div>
            </div>

            <div className="flex gap-2.5 pt-1">
              {customModal.type === 'confirm' && (
                <button
                  type="button"
                  onClick={() => setCustomModal(prev => ({ ...prev, isOpen: false }))}
                  className={`flex-1 py-2 rounded-xl text-[11px] font-bold tracking-wider uppercase transition-colors font-sans border cursor-pointer ${
                    colorMode === 'dark' 
                      ? 'bg-neutral-800 hover:bg-neutral-750 border-neutral-700 text-neutral-300' 
                      : 'bg-neutral-100 hover:bg-neutral-200 border-neutral-200 text-neutral-650'
                  }`}
                >
                  {customModal.cancelText || 'Cancel'}
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  if (customModal.type === 'confirm' && customModal.onConfirm) {
                    customModal.onConfirm();
                  } else {
                    setCustomModal(prev => ({ ...prev, isOpen: false }));
                  }
                }}
                className={`flex-1 py-2 rounded-xl text-[11px] font-bold tracking-wider uppercase text-white transition-colors font-sans shadow-sm cursor-pointer ${
                  customModal.type === 'confirm' 
                    ? 'bg-amber-600 hover:bg-amber-500' 
                    : 'bg-rose-600 hover:bg-rose-500'
                }`}
              >
                {customModal.confirmText || 'Confirm'}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
