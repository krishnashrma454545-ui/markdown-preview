'use client'
import { useRef, useEffect, useCallback, useMemo } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { markdown } from '@codemirror/lang-markdown';
import { githubLight, githubDark } from '@uiw/codemirror-theme-github';

type MarkdownEditorProps = {
  value: string,
  onChange?: (value: string) => void;
  onScroll?: () => void;
  isDark: boolean;
  scrollContainerRef?: React.RefObject<HTMLDivElement | null>;
  className?: string;
};

export function MarkdownEditor({
  value, onChange, onScroll, isDark, scrollContainerRef, className = '',

}: MarkdownEditorProps)
{
  const wrapperRef = useRef<HTMLDivElement>(null);
  const extension = useMemo(
    () => [markdown(), isDark ? githubDark : githubLight],
    [isDark]
  );

  useEffect(() => {
      if (!scrollContainerRef || !wrapperRef.current) return;
      const scroller = wrapperRef.current.querySelector('.cm-scroller');
      if (!scroller) return;
      scrollContainerRef.current = scroller as HTMLDivElement;
      const handleScroll = () => onScroll?.();
      scroller.addEventListener('scroll', handleScroll);
      return () => {
        scroller.removeEventListener('scroll', handleScroll);
        scrollContainerRef.current = null;
      };
  }, [scrollContainerRef, onScroll]);

  const handleChange = useCallback(
    (val : string) => {
    onChange?.(val);
  },
  [onChange]
  );

  return (
    <div ref={wrapperRef} className=
      {`h-full overflow-hidden editor-pane ${
              isDark ? 'editor-pane-dark' : ''
            } ${className}`}>
                 <CodeMirror
                   value = {value}
                   height = "100%"
                   theme="none"
                   extensions = {extension}
                   onChange={handleChange}
                   basicSetup={{
                     lineNumbers : true,
                     highlightActiveLineGutter: true,
                     highlightActiveLine:true,
                     foldGutter: false,
                     dropCursor: true,
                     allowMultipleSelections: false,
                     indentOnInput: true,
                     bracketMatching: true,
                     closeBrackets: true,
                     autocompletion: false,
                     rectangularSelection: false,
                     crosshairCursor:false,
                     highlightSelectionMatches: false,
                     searchKeymap: false,
                     tabSize:2
                   }}
                      style={{height:'100%'}}
                      />
      </div>
  );
}
