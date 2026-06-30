import { useState, useEffect, useRef, useCallback } from 'react';

export function useTextSplit(text: string, enabled: boolean = true) {
  const [lines, setLines] = useState<string[]>([]);
  const measureRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const splitIntoLines = useCallback(() => {
    if (!measureRef.current || !enabled) return;

    const measureEl = measureRef.current;
    const computedStyle = window.getComputedStyle(measureEl);
    const containerWidth = measureEl.clientWidth;

    if (containerWidth === 0) return;

    // Create a temporary span to measure text
    const tempSpan = document.createElement('span');
    tempSpan.style.cssText = `
      font-family: ${computedStyle.fontFamily};
      font-size: ${computedStyle.fontSize};
      font-weight: ${computedStyle.fontWeight};
      font-style: ${computedStyle.fontStyle};
      letter-spacing: ${computedStyle.letterSpacing};
      line-height: ${computedStyle.lineHeight};
      text-transform: ${computedStyle.textTransform};
      white-space: nowrap;
      position: absolute;
      visibility: hidden;
      pointer-events: none;
    `;
    document.body.appendChild(tempSpan);

    const words = text.split(' ');
    const newLines: string[] = [];
    let currentLine = '';

    for (let i = 0; i < words.length; i++) {
      const testLine = currentLine ? currentLine + ' ' + words[i] : words[i];
      tempSpan.textContent = testLine;
      const lineWidth = tempSpan.offsetWidth;

      if (lineWidth > containerWidth && currentLine) {
        newLines.push(currentLine);
        currentLine = words[i];
      } else {
        currentLine = testLine;
      }
    }

    if (currentLine) {
      newLines.push(currentLine);
    }

    document.body.removeChild(tempSpan);
    setLines(newLines.length > 0 ? newLines : [text]);
  }, [text, enabled]);

  useEffect(() => {
    if (!enabled) {
      setLines([text]);
      return;
    }

    const handleResize = () => {
      splitIntoLines();
    };

    // Wait for fonts to load before measuring
    document.fonts.ready.then(() => {
      splitIntoLines();
    });

    let resizeTimer: ReturnType<typeof setTimeout>;
    const debouncedResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(handleResize, 200);
    };

    window.addEventListener('resize', debouncedResize);
    return () => {
      window.removeEventListener('resize', debouncedResize);
      clearTimeout(resizeTimer);
    };
  }, [splitIntoLines, enabled, text]);

  return { lines, measureRef, containerRef };
}
