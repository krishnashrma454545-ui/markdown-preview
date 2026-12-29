'use client'
import { MarkdownEditor } from "@/components/markdown-editor";
import { MarkdownPreview } from "@/components/markdown-priview";
import { Toolbar } from "@/components/toolbar";
import { ResizeableSplit } from "@/components/resizeable-split";
import { useCallback, useRef, useState, useEffect } from "react";
import Image from "next/image";
import {
  DEFAULT_MARKDOWN,
  GITHUB_REPO_URL,
  STORAGE_NAMESPACE,
  STORAGE_KEY_CONTENT,
  STORAGE_KEY_SYNC_SCROLL,
  STORAGE_KEY_THEME,
  STORAGE_NAVBAR_EXPANDED,
  CONFIRM_RESET_MESSAGE,
} from '@/lib/constant';
import { useLocalStorage } from '@/lib/use-local-storage';

const MD_BREAKPOINT = 768;

function useIsMobile(): boolean {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MD_BREAKPOINT - 1}px)`);
    setIsMobile(mql.matches);
    const handler = () => setIsMobile(mql.matches);
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, []);
  return isMobile;
}

function getStoredContent(): string | null {
  if (typeof window == 'undefined') return null;
  try {
    return window.localStorage.getItem(`${STORAGE_NAMESPACE}: ${STORAGE_KEY_CONTENT}`);

  } catch {
    return null;
  }
}

function countWords(text: string): number {
  return text.trim() ? text.trim().split(/\s+/).filter(Boolean).length : 0;
}

function countLines(text: string): number {
  return text ? text.split('\n').length : 0;
}

export default function MarkdownLivePreviewPage()
{
  const [content, setContent] = useState(DEFAULT_MARKDOWN);
  const [syncScroll, setSyncScroll] = useLocalStorage(
    `${STORAGE_NAMESPACE}: ${STORAGE_KEY_SYNC_SCROLL}`,
    false
  );
  const [isDark, setDark] = useLocalStorage(
    `${STORAGE_NAMESPACE}:${STORAGE_KEY_NAVBAR_EXPANDED}`,
    true
  );
  const [copyLabel, setCopyLabel] = useState("CopyOutput");
  const [isPdfExporting, setPdfExporing] = useState(false);
  const [mobileView, setMobileView] = useState<'editor' | 'preview'>('editor');
  const isMobile = useIsMobile();
  const editorScrollRef = useRef<HTMLDivElement | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const isUserScrollRef = useRef(false);

  useEffect(() => {
    const stored = getStoredContent();
    if (stored) setContent(stored);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  const saveContent = useCallback((value: string) => {
    try {
      window.localStorage.setItem(`${STORAGE_NAMESPACE}: ${STORAGE_KEY_CONTENT}`, value);
    } catch {

    }
  }, []);

  const handleEditorChange = useCallback(
    (value: string) => {
      setContent(value);
      saveContent(value);
    }
  )
}
