# PeopleCare Website - Implementation Plan

## 1. Project Setup & Architecture
```markdown
- **Tech Stack**: HTML5, Vanilla CSS, TypeScript, and Vite.
```
**Rationale**: Next.js is modern, fast, and excellent for scaling. Its built-in API routes make it incredibly easy to integrate authentication (via NextAuth) and LLM endpoints (via OpenAI or other AI SDKs) in the future. We will use plain CSS as requested to ensure maximum flexibility and bespoke styling, avoiding generic frameworks unless strictly needed.

## 2. Design System & Aesthetics
- **Colors**: Pastel Gradients incorporating Purple (#8B5CF6 / #A78BFA), Pink (#F472B6 / #F9A8D4), bright green/teal (#34D399 / #6EE7B7), and light blue (#60A5FA / #93C5FD).
- **Typography**: Inter / Outfit for modern, clean, and engaging readability.
- **Vibe**: Premium, humanized, modern, and engaging with micro-animations highlighting the brand's core message: "Transformando culturas que conectam pessoas e impulsionam resultados."

## 3. Core Pages / Components
### Landing Page
- **Hero Section**: Eyecatching gradient background, brand logo, and the bold statement "WECARE - A PEOPLECARE CHEGOU."
- **About the Owner (Lais Leite)**: Highlighting 15+ years of experience constructing people-centric companies (Facebook, Wildlife, Hash, etc.).
- **Services (Expertise)**:
  - Consultoria em Cultura Organizacional (criação e propagação)
  - Jornada do Colaborador (Employee Journey)
  - Impacto da Inteligência Artificial no RH
  - Recrutamento e Aquisição de Talentos
  - Onboarding e Offboarding Humanizado
  - Experiência do Colaborador e Bem-estar
  - Consultoria para Certificações (ex: Great Place to Work)

### Culture Score Generator (MVP)
- A dynamic, interactive React component providing a quiz.
- **Mechanism**: The user answers a few strategic multiple-choice questions. Each answer maps to a "Culture Archetype" (e.g., Remote-First & Flexible, Process-Driven, Empathy-Led, Innovation-Focused).
- **Future Scale**: This component is designed as a standalone piece that can later invoke an LLM API route for a more detailed, customized cultural diagnostic.

## 4. Execution Steps
1. Run Next.js CLI to initialize the application in the project directory.
2. Setup the global CSS (`globals.css` and `page.module.css`) to reflect the pastel gradient aesthetic.
3. Build the core components (Header, Hero, Expertise/Services, About Lais).
4. Implement the interactive `CultureGenerator` component.
5. Review, polish animations, and ensure perfect responsiveness.
