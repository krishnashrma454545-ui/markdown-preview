'use client'
import { useRef, useEffect, useCallback, useMemo } from 'react';

type MarkdownEditorProps = {
  value: string,
  onChange: (value: string) => void;
  onScroll?: () => void;
  isDark: boolean;
  scrollContainerRef?: React.RefObject<HTMLDivElement | null>;
  className?: string;
};

export function MarkdownEditor({
  value, onChange, onScroll, isDark, scrollContainerRef, className = '',

}: MarkdownEditorProps)
{
  const wrapperRef = useRef<HTMLLDivElement>(null);
}
