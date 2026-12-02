'use client';

import { useEffect, useState } from 'react';
import { Check, LayoutTemplate } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export const FORM_UI_KEY = 'kd-form-ui';

export type FormUiTheme = 'clinical' | 'minutes';

const options: { value: FormUiTheme; label: string }[] = [
  { value: 'clinical', label: 'Strong' },
  { value: 'minutes', label: 'Medium' },
];

function applyFormUi(theme: FormUiTheme) {
  document.documentElement.dataset.formUi = theme;
  localStorage.setItem(FORM_UI_KEY, theme);
}

export function FormUiToggle() {
  const [theme, setTheme] = useState<FormUiTheme>('clinical');

  useEffect(() => {
    const stored = localStorage.getItem(FORM_UI_KEY);
    if (stored === 'minutes' || stored === 'clinical') {
      setTheme(stored);
      document.documentElement.dataset.formUi = stored;
    }
  }, []);

  function choose(next: FormUiTheme) {
    setTheme(next);
    applyFormUi(next);
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="h-8 gap-1.5 px-2" title="Form style">
          <LayoutTemplate className="size-4" />
          <span>{options.find((option) => option.value === theme)?.label}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-52">
        <DropdownMenuLabel>Form style</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {options.map((option) => (
          <DropdownMenuItem
            key={option.value}
            onClick={() => choose(option.value)}
            className="gap-2"
          >
            <Check
              className={`size-4 shrink-0 ${
                theme === option.value ? 'opacity-100' : 'opacity-0'
              }`}
            />
            <span>{option.label}</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
