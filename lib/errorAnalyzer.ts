export interface ErrorAnalysis {
  whatItMeans: string;
  whyItHappens: string;
  howToFix: string;
  preventionTips: string;
  correctedCode?: string;
}

export async function analyzeError(
  errorMessage: string,
  code?: string
): Promise<ErrorAnalysis> {
  const apiKey = process.env.OPENAI_API_KEY;

  // If no API key, use mock response
  if (!apiKey) {
    return getMockAnalysis(errorMessage, code);
  }

  try {
    const prompt = buildPrompt(errorMessage, code);

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are an expert programmer helping developers understand and fix errors. Provide clear, concise explanations.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        temperature: 0.7,
        max_tokens: 1000,
      }),
    });

    if (!response.ok) {
      throw new Error('API request failed');
    }

    const data = await response.json();
    const content = data.choices[0].message.content;

    return parseAnalysis(content);
  } catch (error) {
    console.error('Error calling AI API:', error);
    // Fallback to mock response
    return getMockAnalysis(errorMessage, code);
  }
}

function buildPrompt(errorMessage: string, code?: string): string {
  let prompt = `Please analyze this error and provide a structured response:\n\nError: ${errorMessage}`;

  if (code) {
    prompt += `\n\nCode:\n${code}`;
  }

  prompt += `\n\nProvide your response in the following format:

WHAT IT MEANS:
[Explain the error in simple terms]

WHY IT HAPPENS:
[Explain the root cause]

HOW TO FIX:
[Step-by-step fix instructions]

PREVENTION TIPS:
[How to avoid this error in the future]`;

  if (code) {
    prompt += `\n\nCORRECTED CODE:
[Show the corrected version of the code]`;
  }

  return prompt;
}

function parseAnalysis(content: string): ErrorAnalysis {
  const sections = {
    whatItMeans: '',
    whyItHappens: '',
    howToFix: '',
    preventionTips: '',
    correctedCode: undefined as string | undefined,
  };

  const whatMatch = content.match(/WHAT IT MEANS:(.*?)(?=WHY IT HAPPENS:|$)/s);
  const whyMatch = content.match(/WHY IT HAPPENS:(.*?)(?=HOW TO FIX:|$)/s);
  const howMatch = content.match(/HOW TO FIX:(.*?)(?=PREVENTION TIPS:|$)/s);
  const preventMatch = content.match(/PREVENTION TIPS:(.*?)(?=CORRECTED CODE:|$)/s);
  const codeMatch = content.match(/CORRECTED CODE:(.*?)$/s);

  if (whatMatch) sections.whatItMeans = whatMatch[1].trim();
  if (whyMatch) sections.whyItHappens = whyMatch[1].trim();
  if (howMatch) sections.howToFix = howMatch[1].trim();
  if (preventMatch) sections.preventionTips = preventMatch[1].trim();
  if (codeMatch) sections.correctedCode = codeMatch[1].trim();

  return sections;
}

function getMockAnalysis(errorMessage: string, code?: string): ErrorAnalysis {
  // Simple mock that tries to detect common error patterns
  const errorLower = errorMessage.toLowerCase();

  if (errorLower.includes('undefined') || errorLower.includes('cannot read property')) {
    return {
      whatItMeans: "You're trying to access a property or method on something that doesn't exist (undefined or null).",
      whyItHappens: "This typically happens when:\n• A variable hasn't been initialized\n• An API call hasn't returned data yet\n• An object doesn't have the expected property\n• A function didn't return what you expected",
      howToFix: "1. Check if the variable exists before using it\n2. Use optional chaining (?.) to safely access properties\n3. Add null/undefined checks\n4. Initialize variables with default values\n5. Ensure async operations complete before accessing their results",
      preventionTips: "• Always initialize variables\n• Use TypeScript for type safety\n• Add defensive checks before accessing nested properties\n• Use optional chaining and nullish coalescing operators\n• Handle loading states in async operations",
      correctedCode: code ? `// Add null check\nif (variable && variable.property) {\n  // Safe to use variable.property\n}\n\n// Or use optional chaining\nconst value = variable?.property;` : undefined,
    };
  }

  if (errorLower.includes('syntax') || errorLower.includes('unexpected token')) {
    return {
      whatItMeans: "There's a syntax error in your code - the code isn't written in valid JavaScript/TypeScript format.",
      whyItHappens: "Common causes:\n• Missing or extra brackets, parentheses, or braces\n• Missing semicolons or commas\n• Incorrect string quotes\n• Using reserved keywords incorrectly\n• Invalid characters in the code",
      howToFix: "1. Check for matching pairs of brackets, quotes, and parentheses\n2. Look at the line number in the error message\n3. Use a code formatter (Prettier) to identify formatting issues\n4. Check for missing commas in object/array literals\n5. Ensure all strings are properly quoted",
      preventionTips: "• Use a code editor with syntax highlighting\n• Enable linting (ESLint)\n• Use auto-formatting tools (Prettier)\n• Pay attention to editor warnings\n• Review code carefully before running",
      correctedCode: code ? `// Check for:\n// ✓ Matching brackets and quotes\n// ✓ Proper commas in objects/arrays\n// ✓ Valid JavaScript syntax\n\n// Example fix:\nconst obj = {\n  key: "value",  // ← comma needed\n  key2: "value2"\n};` : undefined,
    };
  }

  // Generic response for unknown errors
  return {
    whatItMeans: "An error occurred in your code. This is a demo response since no AI API key is configured.",
    whyItHappens: `The error "${errorMessage}" suggests there's an issue with your code logic or syntax. Common causes include:\n• Type mismatches\n• Incorrect function calls\n• Missing dependencies\n• Runtime errors`,
    howToFix: "1. Read the error message carefully - it usually points to the problem\n2. Check the line number mentioned in the error\n3. Review recent changes to your code\n4. Add console.log statements to debug\n5. Search for the error message online for specific solutions",
    preventionTips: "• Write tests for your code\n• Use TypeScript for type safety\n• Follow coding best practices\n• Keep functions small and focused\n• Handle edge cases and errors gracefully",
    correctedCode: code ? `// To get AI-powered analysis, configure an OpenAI API key\n// Add OPENAI_API_KEY to your .env.local file\n\n${code}` : undefined,
  };
}
