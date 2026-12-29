'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';

/** この行数までは畳まない。4 行の文を 3 行に畳むと、1 行のためにボタンを押すことになる */
const MAX_FULL_LINES = 4;
/** 測る前（事前描画の HTML）に、畳む長さかどうかを見積もる文字数 */
const LIKELY_LONG = 160;

/**
 * 長い説明文を 3 行で畳み、「More」で開閉する。
 * 行数は画面幅で変わるので実際の高さで判定し、短い文は全文を出してボタンを付けない。
 */
export function ClampedText({ text, subject }: { text: string; subject: string }) {
  const id = useId();
  const ref = useRef<HTMLParagraphElement>(null);
  const [open, setOpen] = useState(false);
  const [isLong, setIsLong] = useState(text.length > LIKELY_LONG);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // scrollHeight は畳んでいても全文の高さになる
    const measure = () => {
      const lineHeight = parseFloat(getComputedStyle(el).lineHeight);
      setIsLong(el.scrollHeight > lineHeight * MAX_FULL_LINES + 1);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [text]);

  return (
    <div className="clear-left">
      <p ref={ref} id={id} className={`menu-card-desc ${isLong && !open ? 'line-clamp-3' : ''}`}>
        {text}
      </p>
      {isLong && (
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((v) => !v)}
          className="menu-card-more"
        >
          {open ? 'Less' : 'More'}
          <span className="sr-only"> about {subject}</span>
          <ChevronDown
            className={`w-4 h-4 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
            aria-hidden="true"
          />
        </button>
      )}
    </div>
  );
}
