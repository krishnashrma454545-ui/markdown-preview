'use client';

import Link from 'next/link';
import {
  RotateCcw,
  Copy,
  Download,
  Link2,
  Moon,
  Sun,
  FileText,
  Check,
  PanelTopClose,
  PanelTopOpen,
} from 'lucide-react';

type ToolbarProps = {
  is: boolean,
  onToggleTheme: () => void;
  syncScroll: boolean;
  onToggleSyncScroll: (value: boolean) => void;
  onReset: () => void;
  onCopy: () => void;
  onExportPdf: () => void;
  copyLabel: string;
  exportPdfLabel?: string;
  wordCount: number;
  charCount: number;
  lineCount: number;
  navbarExpanded: boolean;
  onToggleNavbar: () => void;


};
