import React from 'react';

interface MathNotationProps {
  expression: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

/**
 * High-legibility math notation renderer for Surds and Algebraic Radicals
 * Parses custom syntax or basic LaTeX snippets:
 * - \sqrt{x} or √x -> Radical with continuous overbar
 * - \frac{a}{b} -> Clean fraction with horizontal divider
 * - a^2 or ² -> Superscripts
 * - \times or × -> Multiplication dot or cross
 */
export const MathNotation: React.FC<MathNotationProps> = ({
  expression,
  className = '',
  size = 'md'
}) => {
  const sizeClasses = {
    sm: 'text-sm',
    md: 'text-base sm:text-lg',
    lg: 'text-xl sm:text-2xl',
    xl: 'text-2xl sm:text-3xl'
  }[size];

  // If simple fraction format: \frac{num}{den} or num / den
  if (expression.includes('\\frac')) {
    const match = expression.match(/\\frac\{([^}]+)\}\{([^}]+)\}/);
    if (match) {
      const [, num, den] = match;
      return (
        <span className={`inline-flex flex-col items-center justify-center align-middle mx-1 font-math ${sizeClasses} ${className}`}>
          <span className="border-b border-current px-1 text-center leading-tight pb-0.5 w-full">
            <MathNotation expression={num} size={size} />
          </span>
          <span className="px-1 text-center leading-tight pt-0.5 w-full">
            <MathNotation expression={den} size={size} />
          </span>
        </span>
      );
    }
  }

  // Parse text segments and radicals
  // Look for \sqrt{content} or √{content} or √number
  const parts: React.ReactNode[] = [];
  const regex = /(\\sqrt\{([^}]+)\}|√([0-9a-zA-Z]+)|\^2|²|\\times|×|\\stackrel\{\?\}\{=\})/g;
  let lastIndex = 0;
  let match;

  while ((match = regex.exec(expression)) !== null) {
    if (match.index > lastIndex) {
      parts.push(
        <span key={`text-${lastIndex}`} className="font-math">
          {expression.substring(lastIndex, match.index)}
        </span>
      );
    }

    if (match[1] && match[1].startsWith('\\sqrt')) {
      const radicand = match[2];
      parts.push(
        <span key={`rad-${match.index}`} className="surd-root inline-flex items-baseline mx-0.5 font-math">
          <span className="text-[1.25em] leading-none select-none font-serif italic text-teal-400">√</span>
          <span className="surd-radicand border-t-[1.75px] border-teal-400 -ml-0.5 px-0.5 pt-px">
            <MathNotation expression={radicand} size={size} />
          </span>
        </span>
      );
    } else if (match[3]) {
      const radicand = match[3];
      parts.push(
        <span key={`rad-simple-${match.index}`} className="surd-root inline-flex items-baseline mx-0.5 font-math">
          <span className="text-[1.25em] leading-none select-none font-serif italic text-teal-400">√</span>
          <span className="surd-radicand border-t-[1.75px] border-teal-400 -ml-0.5 px-0.5 pt-px">
            {radicand}
          </span>
        </span>
      );
    } else if (match[0] === '^2' || match[0] === '²') {
      parts.push(
        <sup key={`sup-${match.index}`} className="text-xs font-math text-amber-300 font-bold ml-0.5">
          2
        </sup>
      );
    } else if (match[0] === '\\times' || match[0] === '×') {
      parts.push(
        <span key={`times-${match.index}`} className="mx-1.5 text-slate-400 select-none">
          ×
        </span>
      );
    } else if (match[0] === '\\stackrel{?}{=}') {
      parts.push(
        <span key={`quest-eq-${match.index}`} className="mx-2 font-math inline-flex flex-col items-center">
          <span className="text-[10px] text-amber-400 font-bold">?</span>
          <span>=</span>
        </span>
      );
    }

    lastIndex = regex.lastIndex;
  }

  if (lastIndex < expression.length) {
    // Replace LaTeX text commands if present
    const remaining = expression.substring(lastIndex).replace(/\\text\{([^}]+)\}/g, '$1');
    parts.push(
      <span key={`text-${lastIndex}`} className="font-math">
        {remaining}
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center flex-wrap leading-relaxed tracking-tight ${sizeClasses} ${className}`}>
      {parts.length > 0 ? parts : expression}
    </span>
  );
};
