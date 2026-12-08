import { cn } from "@/lib/utils"
import { AudioLines, AudioWaveform, ChartLine, Database, Network, TreePine, type LucideIcon } from "lucide-react"
import {
  siBootstrap,
  siC,
  siCelery,
  siDocker,
  siFastapi,
  siFlask,
  siGit,
  siGradio,
  siHuggingface,
  siJavascript,
  siJsonwebtokens,
  siJupyter,
  siLinux,
  siNodedotjs,
  siNumpy,
  siOpenapiinitiative,
  siOpenjdk,
  siPandas,
  siPython,
  siPytorch,
  siRedis,
  siScikitlearn,
  siSqlalchemy,
  siSqlite,
  siUltralytics,
  siVuedotjs,
  type SimpleIcon,
} from "simple-icons"

// Brand logos from Simple Icons (CC0). Tech without a brand logo falls back to a Lucide icon.
const BRAND: Record<string, SimpleIcon> = {
  Python: siPython,
  JavaScript: siJavascript,
  Java: siOpenjdk,
  C: siC,
  "Node.js": siNodedotjs,
  Flask: siFlask,
  FastAPI: siFastapi,
  "Vue.js": siVuedotjs,
  SQLAlchemy: siSqlalchemy,
  Celery: siCelery,
  Redis: siRedis,
  JWT: siJsonwebtokens,
  OpenAPI: siOpenapiinitiative,
  PyTorch: siPytorch,
  "scikit-learn": siScikitlearn,
  NumPy: siNumpy,
  Pandas: siPandas,
  YOLOv8: siUltralytics,
  Gradio: siGradio,
  Git: siGit,
  Docker: siDocker,
  Linux: siLinux,
  Jupyter: siJupyter,
  SQLite: siSqlite,
  "Hugging Face Spaces": siHuggingface,
  Bootstrap: siBootstrap,
}

const FALLBACK: Record<string, LucideIcon> = {
  SQL: Database,
  "REST APIs": Network,
  LightGBM: TreePine,
  XGBoost: TreePine,
  Librosa: AudioWaveform,
  torchaudio: AudioLines,
  Matplotlib: ChartLine,
}

// Very dark brand colours disappear on the night background, so those switch to the text colour in dark mode.
function isDark(hex: string) {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 0.25
}

export function TechLogo({ name, className }: { name: string; className?: string }) {
  const brand = BRAND[name]
  if (brand) {
    return (
      <svg
        role="img"
        aria-label={brand.title}
        viewBox="0 0 24 24"
        style={{ "--brand": `#${brand.hex}` } as React.CSSProperties}
        className={cn("size-4 shrink-0 fill-(--brand)", isDark(brand.hex) && "dark:fill-foreground", className)}
      >
        <path d={brand.path} />
      </svg>
    )
  }
  const Icon = FALLBACK[name] ?? Database
  return <Icon aria-hidden className={cn("text-muted-foreground size-4 shrink-0", className)} />
}
