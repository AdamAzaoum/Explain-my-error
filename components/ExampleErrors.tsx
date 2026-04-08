import React from 'react';

interface ExampleError {
  title: string;
  error: string;
  code?: string;
}

const EXAMPLE_ERRORS: ExampleError[] = [
  {
    title: 'Undefined Property',
    error: "TypeError: Cannot read property 'name' of undefined",
    code: 'const user = undefined;\nconsole.log(user.name);',
  },
  {
    title: 'Syntax Error',
    error: 'SyntaxError: Unexpected token }',
    code: 'const obj = {\n  key: "value"\n  key2: "value2"\n};',
  },
  {
    title: 'Async/Await Issue',
    error: 'Error: Unhandled promise rejection',
    code: 'async function fetchData() {\n  const data = await fetch("/api/data");\n  return data;\n}',
  },
];

interface ExampleErrorsProps {
  onSelectExample: (error: string, code?: string) => void;
}

export default function ExampleErrors({ onSelectExample }: ExampleErrorsProps) {
  return (
    <div className="mb-8">
      <h3 className="text-sm font-medium text-gray-400 mb-3">
        Try an example error:
      </h3>
      <div className="flex flex-wrap gap-2">
        {EXAMPLE_ERRORS.map((example, index) => (
          <button
            key={index}
            onClick={() => onSelectExample(example.error, example.code)}
            className="px-4 py-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg text-sm text-gray-300 transition-colors"
          >
            {example.title}
          </button>
        ))}
      </div>
    </div>
  );
}
