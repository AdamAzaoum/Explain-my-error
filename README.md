# 🔍 Explain My Code Error

> **Instantly understand and fix programming errors with AI-powered explanations**

A beautiful, developer-focused web app that helps you debug faster by providing clear explanations, root causes, and fixes for any programming error.

[![MIT License](https://img.shields.io/badge/License-MIT-green.svg)](https://choosealicense.com/licenses/mit/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue)](https://www.typescriptlang.org/)
[![Next.js](https://img.shields.io/badge/Next.js-14-black)](https://nextjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8)](https://tailwindcss.com/)

---

## ✨ Features

- 🎯 **Instant Error Analysis** - Paste any error message and get immediate insights
- 💡 **Clear Explanations** - Understand what the error means in simple terms
- 🔍 **Root Cause Analysis** - Learn why the error happens
- 🔧 **Step-by-Step Fixes** - Get actionable solutions to resolve the issue
- 🛡️ **Prevention Tips** - Learn how to avoid similar errors in the future
- ✨ **Corrected Code Examples** - See exactly how to fix your code
- 📋 **Copy to Clipboard** - Easily copy any section of the analysis
- 🎨 **Beautiful Dark UI** - Modern, minimalist developer-focused design
- 📱 **Fully Responsive** - Works perfectly on all devices
- 🚀 **Fast & Lightweight** - Built with Next.js for optimal performance
- 🤖 **AI-Powered** - Optional OpenAI integration with smart fallback
- 🎓 **Example Errors** - Quick-start with common error examples

---

## 🎥 Demo

![Explain My Code Error Demo](./demo.gif)

*Demo GIF coming soon - showing the app in action*

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/AdamAzaoum/Explain-my-error.git
   cd Explain-my-error
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up environment variables (Optional)**

   For AI-powered analysis, create a `.env.local` file:
   ```env
   OPENAI_API_KEY=your_openai_api_key_here
   ```

   > **Note:** The app works perfectly without an API key using smart mock responses for common errors!

4. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. **Open your browser**

   Navigate to [http://localhost:3000](http://localhost:3000)

---

## 💻 Usage

### Basic Usage

1. **Paste your error message** in the "Error Message" field
2. **Optionally add your code** for more context
3. **Click "Explain Error"** to get instant analysis
4. **Read the structured explanation**:
   - 💡 What the error means
   - 🔍 Why it happens
   - 🔧 How to fix it
   - 🛡️ Prevention tips
   - ✨ Corrected code (if applicable)
5. **Copy any section** by hovering and clicking the copy button

### Quick Examples

Try the built-in example errors to see the tool in action:
- Undefined Property Error
- Syntax Error
- Async/Await Issue

---

## 🛠️ Tech Stack

### Frontend
- **[Next.js](https://nextjs.org/)** - React framework with server-side rendering
- **[React](https://react.dev/)** - UI component library
- **[TypeScript](https://www.typescriptlang.org/)** - Type-safe JavaScript
- **[Tailwind CSS](https://tailwindcss.com/)** - Utility-first CSS framework

### Backend
- **Next.js API Routes** - Serverless API endpoints
- **Node.js** - Runtime environment

### AI Integration
- **OpenAI API** (optional) - GPT-3.5 for error analysis
- **Smart Fallback System** - Works without API key

---

## 📁 Project Structure

```
Explain-my-error/
├── pages/
│   ├── _app.tsx           # App wrapper with global config
│   ├── _document.tsx      # HTML document structure
│   ├── index.tsx          # Main landing page
│   └── api/
│       └── analyze.ts     # Error analysis API endpoint
├── components/
│   ├── ErrorInput.tsx     # Error message input component
│   ├── CodeInput.tsx      # Code snippet input component
│   ├── AnalysisOutput.tsx # Analysis results display
│   ├── LoadingSpinner.tsx # Loading state component
│   └── ExampleErrors.tsx  # Example error buttons
├── lib/
│   └── errorAnalyzer.ts   # AI analysis logic & mock fallback
├── styles/
│   └── globals.css        # Global styles & Tailwind config
├── public/                # Static assets
├── next.config.mjs        # Next.js configuration
├── tailwind.config.ts     # Tailwind CSS configuration
├── tsconfig.json          # TypeScript configuration
└── package.json           # Dependencies & scripts
```

---

## 🔧 Configuration

### AI Provider Setup

The app uses a flexible AI abstraction layer. To use OpenAI:

1. Get an API key from [OpenAI](https://platform.openai.com/)
2. Add it to `.env.local`:
   ```env
   OPENAI_API_KEY=sk-...
   ```

### Swapping AI Providers

To use a different AI provider, modify `/lib/errorAnalyzer.ts`:

```typescript
// Change the API endpoint and request format
const response = await fetch('YOUR_AI_PROVIDER_URL', {
  // Your provider's configuration
});
```

---

## 🎨 Customization

### Styling

The app uses Tailwind CSS. Customize the theme in `tailwind.config.ts`:

```typescript
theme: {
  extend: {
    colors: {
      // Add your custom colors
    },
  },
},
```

### Example Errors

Add more examples in `/components/ExampleErrors.tsx`:

```typescript
const EXAMPLE_ERRORS = [
  {
    title: 'Your Error',
    error: 'Error message',
    code: 'Optional code snippet',
  },
  // Add more...
];
```

---

## 🧪 Development

### Available Scripts

```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run start      # Start production server
npm run lint       # Run ESLint
npm run type-check # Run TypeScript type checking
```

### Building for Production

```bash
npm run build
npm start
```

---

## 🤝 Contributing

Contributions are always welcome! Here's how you can help:

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/AmazingFeature
   ```
3. **Commit your changes**
   ```bash
   git commit -m 'Add some AmazingFeature'
   ```
4. **Push to the branch**
   ```bash
   git push origin feature/AmazingFeature
   ```
5. **Open a Pull Request**

### Ideas for Contributions

- 🎨 Additional themes (light mode, custom colors)
- 🌐 Multi-language support
- 📊 Error statistics and tracking
- 🔌 More AI provider integrations
- 📚 Expanded example error library
- 🧪 Test coverage improvements
- 📝 Documentation enhancements

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- AI powered by [OpenAI](https://openai.com/) (optional)
- Icons and emojis from Unicode

---

## 🌟 Star History

If you find this project useful, please consider giving it a star! ⭐

---

## 📬 Contact

Have questions or suggestions? Feel free to:
- Open an issue
- Submit a pull request
- Star the project if you find it useful!

---

<div align="center">

**[⬆ Back to Top](#-explain-my-code-error)**

Made with ❤️ by developers, for developers

</div>