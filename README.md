# Reputation Sandbox 🛡️

**Know how you'll land before you send.**

Reputation Sandbox is an AI-powered message simulation engine designed to help you identify hidden risks and opportunities in your communications. By leveraging a multi-persona analysis framework, the application predicts how different key audiences—from skeptics to HR managers—will react to your words.

![ReputationSandbox Architecture](docs/architecture.svg)

<details>
<summary>Technical Architecture &amp; Audit Flowchart (Mermaid)</summary>

```mermaid
flowchart TB
    subgraph Entry["1. Entry & Interface (TypeScript/CSS)"]
        UI["package.json, index.html"]
    end
    subgraph Core["2. Audited Code Modules"]
        Logic["HeatmapPanel, PersonaCard"]
    end
    subgraph Data["3. State, Assets & Integrations"]
        Store["React, Supabase"]
        Audit["[AUDIT] No CI/CD workflow (.github/workflows)"]
    end
    UI -->|"Invokes / Events"| Logic
    Logic -->|"Reads / Writes"| Store
    Logic -.->|"Audit Finding"| Audit
```

</details>

## ✨ Features

- **Premium UI/UX**: A state-of-the-art glassmorphic design system with smooth micro-animations and staggered entries.
- **Multi-Persona Simulation**: 6 distinct AI agents (`Skeptic`, `Enthusiast`, `HR Manager`, `Stranger`, `Close Friend`, `Journalist`) analyze your text simultaneously.
- **Input Guardrails**: Integrated validation requiring a minimum of 10 words (paragraph length) and a character limit of 2000 for high-quality results.
- **Composite Analytics**:
  - **Risk Index**: A weighted score identifying potential public relations or interpersonal exposure.
  - **Perception Heatmap**: A deep-dive matrix comparing Tone, Trust, Clarity, Risk, and Intent across all personas.
- **Fully Responsive**: Optimized for everything from iPhone SE (320px) to 4K desktops.

## 🚀 Tech Stack

- **Frontend**: React 18, Vite, TypeScript (`tsconfig.app.json`, `tsconfig.node.json`)
- **Styling**: Tailwind CSS (`tailwind.config.js`, `postcss.config.js`)
- **State Management**: Zustand
- **Icons**: Lucide React
- **Data Visualization**: Recharts (Dynamic Radar Charts)
- **AI Engine**: Groq LPU™ (Llama 3 70B via `groq-sdk`)
- **Database**: Supabase (`supabase/` — Analysis History Tracking)

## 🛠️ Getting Started

### Prerequisites
- Node.js (v18+)
- A [Groq API Key](https://console.groq.com/)
- A [Supabase Project](https://supabase.com/) (Optional for history)

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Abhisheksinha1506/ReputationSandbox.git
   cd ReputationSandbox
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env` file in the root directory:

   | Variable | Required | Example Value | Description |
   | :--- | :--- | :--- | :--- |
   | `VITE_GROQ_API_KEY` | Yes | `gsk_your_groq_api_key_here` | Groq API key used by `groq-sdk` for multi-persona LLM inference |
   | `VITE_SUPABASE_URL` | Optional | `https://your-project.supabase.co` | Supabase project URL for storing analysis history |
   | `VITE_SUPABASE_ANON_KEY` | Optional | `your_supabase_anon_key` | Supabase anonymous/public key |

4. **Launch Development Server**:
   ```bash
   npm run dev
   ```

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the production bundle (`vite build`) |
| `npm run preview` | Preview the production build locally (`vite preview`) |
| `npm run lint` | Run ESLint across the repository (`eslint .`) |
| `npm run typecheck` | Run TypeScript type checking (`tsc --noEmit -p tsconfig.app.json`) |

## 📊 Methodology

The "Sandbox" uses an orchestrated prompting strategy. Your input is dispatched to a cluster of specialized LLM agents. Each agent acts as a specific stakeholder, evaluating 30+ linguistic dimensions before condensing them into the 5 core metrics displayed in the dashboard.

## ⚖️ License

MIT License (add a `LICENSE` file to the repository root if distributing publicly).

---
*Built with ❤️ for effective communication.*
