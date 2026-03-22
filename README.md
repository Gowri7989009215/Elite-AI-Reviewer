# ✦ Elite AI Code Reviewer ✦

A visually stunning, ultra-premium AI Code Reviewer tool inspired by world-class UI/UX design (Apple, Vercel, Linear). This platform delivers a next-generation developer experience, allowing you to instantly uncover issues, optimize complexity, and elevate your architecture to production-grade standards.

![Elite AI Reviewer Workflow](https://img.shields.io/badge/Status-Active-success) ![Tech Stack](https://img.shields.io/badge/Tech-Next.js%20%7C%20React%20%7C%20Tailwind%20%7C%20Framer%20Motion-blue)

---

## 🌟 Vision & Features

The project is driven by core design principles: **Minimal but powerful**, **Micro-interactions everywhere**, **Smooth physics-based animations**, and **Glassmorphism**.

### Key Highlights:
1. **Hero Experience**: Full-screen landing section with animated background gradients, glowing floating particles, and a customized typewriter effect.
2. **Code Input Panel**: A glassmorphic wrapper holding a customized **Monaco Editor**. It features soft shadows, border glow effects on focus, and seamless syntax highlighting.
3. **Action Buttons**: Ethereal gradient buttons using Framer Motion. They provide satisfying lift effects on hover and ripple animations on tap.
4. **Cinematic Loading State**: Wait for your results in style. A mesmerizing AI-thinking wave animation paired with sequential text transitions builds anticipation.
5. **Output Display (Masterpiece)**:
   - **Complexity Cards**: Emphasized, gradient-text counters for Time & Space complexity.
   - **Code Smells & Issues**: Animated stagger lists complete with urgency-colored icons.
   - **Suggestions Panel**: Expandable accordions offering deep-dive best practices.
   - **Optimized Output**: A read-only code editor displaying the final refactored code, complete with an animated "Copy" button.

---

## 🛠 Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router format)
- **UI Library**: [React](https://react.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) (using `@theme inline` features & modern CSS variables)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Editor**: [@monaco-editor/react](https://github.com/suren-atoyan/monaco-react) for a VS Code-like experience
- **Icons**: [Lucide React](https://lucide.dev/)

---

## 🚀 Getting Started

To run this project locally, ensure you have **Node.js** installed.

### 1. Install Dependencies
Navigate into the root of the project and install the packages:

```bash
npm install
```

### 2. Start the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure & Workflow

- **`app/page.tsx`**: The main orchestration file. It brings together the Hero, Code Input, Action Buttons, Loader, and Output modules. It handles the API call state and smooth window scrolling.
- **`app/globals.css`**: Defines the deep-black dark mode variables, specific gradient animations (like the floating particles and typewriter caret), and Tailwind directives.
- **`components/`**:
  - `Hero.tsx`: The landing visuals.
  - `CodeInputPanel.tsx`: The Monaco editor wrapper where users paste their code.
  - `ActionButtons.tsx`: The animated trigger buttons.
  - `LoadingState.tsx`: The Framer Motion component handling the 8-second sequential "analyzing" transition.
  - `OutputDisplay.tsx`: The layout engine for presenting the final Time/Space complexity, the suggestions layout, and the corrected code window.
- **`app/api/analyze/route.ts`**: The backend API endpoint. Currently, this endpoint contains highly advanced mocked Logic. If the input contains specific keywords (like `findDuplicates`), it realistically demonstrates the time complexity analysis (e.g. flagging `O(n²)` nested loops and suggesting a `Set`).

---

## 🔌 Connecting to a Real AI (OpenAI / Anthropic)

By default, the `app/api/analyze/route.ts` provides a hardcoded (but dynamic) mock response so you can experience the stunning UI immediately without API charges.

To make it fully functional with a real LLM:
1. Create a `.env.local` file in the root.
2. Add your API key: `OPENAI_API_KEY=your_key_here`
3. Modify `app/api/analyze/route.ts` to forward the `code` string in a prompt to the OpenAI SDK, and format the AI's response to match the existing `AnalysisResult` Typescript interface.

**Required AI Prompt Pattern**:
> *"Act as an expert senior software engineer and elite code reviewer. Analyze the given code deeply. Provide time and space complexity, formatting issues, naming improvements, and code smells. Suggest optimizations and rewrite the code in a cleaner and more efficient way. Maintain production-level quality and best practices. Return the output STRICTLY as a JSON object matching this interface: `{ complexity: { time: string, space: string }, issues: [{ type: 'error'|'warning'|'info', title: string, description: string }], suggestions: [{ title: string, details: string }], optimizedCode: string }`"*
