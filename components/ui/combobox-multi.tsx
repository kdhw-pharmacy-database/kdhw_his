'use client';

import * as React from 'react';
import { X, ChevronsUpDown, Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from '@/components/ui/command';
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover';

export interface ComboboxMultiOption {
    value: string;
    label: string;
}

interface ComboboxMultiProps {
    options: ComboboxMultiOption[];
    value?: string[];
    defaultValue?: string[];
    onValueChange: (values: string[]) => void;
    placeholder?: string;
    searchPlaceholder?: string;
    emptyText?: string;
    maxCount?: number;
    disabled?: boolean;
    className?: string;
}

export function ComboboxMulti({
    options,
    value,
    defaultValue,
    onValueChange,
    placeholder = 'Select options...',
    searchPlaceholder = 'Search...',
    emptyText = 'No option found.',
    maxCount = 3,
    disabled = false,
    className,
}: ComboboxMultiProps) {
    const [open, setOpen] = React.useState(false);
    const selected = value ?? defaultValue ?? [];

    const handleToggle = (val: string) => {
        const newValues = selected.includes(val)
            ? selected.filter((v) => v !== val)
            : [...selected, val];
        onValueChange(newValues);
    };

    const handleRemove = (val: string, e: React.MouseEvent) => {
        e.stopPropagation();
        onValueChange(selected.filter((v) => v !== val));
    };

    const handleClearAll = (e: React.MouseEvent) => {
        e.stopPropagation();
        onValueChange([]);
    };

    const selectedLabels = selected
        .map((val) => options.find((o) => o.value === val)?.label)
        .filter(Boolean);

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <Button
                    variant="outline"
                    role="combobox"
                    aria-expanded={open}
                    disabled={disabled}
                    className={cn(
                        'w-full justify-between min-h-10 h-auto',
                        !selected.length && 'text-muted-foreground',
                        className
                    )}
                >
                    <div className="flex flex-wrap gap-1 flex-1">
                        {selected.length === 0 ? (
                            <span>{placeholder}</span>
                        ) : selected.length <= maxCount ? (
                            selectedLabels.map((label, i) => (
                                <Badge
                                    key={selected[i]}
                                    variant="secondary"
                                    className="text-xs font-normal"
                                >
                                    {label}
                                    <span
                                        role="button"
                                        className="ml-1 rounded-full outline-none hover:bg-muted-foreground/20 cursor-pointer"
                                        onClick={(e) => handleRemove(selected[i], e)}
                                    >
                                        <X className="h-3 w-3" />
                                    </span>
                                </Badge>
                            ))
                        ) : (
                            <Badge variant="secondary" className="text-xs font-normal">
                                {selected.length} selected
                            </Badge>
                        )}
                    </div>
                    <div className="flex items-center gap-1 ml-2">
                        {selected.length > 0 && (
                            <span
                                role="button"
                                className="rounded-full p-0.5 hover:bg-muted cursor-pointer"
                                onClick={handleClearAll}
                            >
                                <X className="h-3.5 w-3.5 text-muted-foreground" />
                            </span>
                        )}
                        <ChevronsUpDown className="h-4 w-4 shrink-0 opacity-50" />
                    </div>
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-(--radix-popover-trigger-width) p-0" align="start">
                <Command>
                    <CommandInput placeholder={searchPlaceholder} />
                    <CommandList>
                        <CommandEmpty>{emptyText}</CommandEmpty>
                        <CommandGroup>
                            {options.map((option, idx) => {
                                const isSelected = selected.includes(option.value);
                                return (
                                    <CommandItem
                                        key={`${option.value}-${idx}`}
                                        value={option.label}
                                        onSelect={() => handleToggle(option.value)}
                                    >
                                        <div
                                            className={cn(
                                                'mr-2 flex h-4 w-4 items-center justify-center rounded-sm border border-primary',
                                                isSelected
                                                    ? 'bg-primary text-primary-foreground'
                                                    : 'opacity-50'
                                            )}
                                        >
                                            {isSelected && <Check className="h-3 w-3" />}
                                        </div>
                                        {option.label}
                                    </CommandItem>
                                );
                            })}
                        </CommandGroup>
                    </CommandList>
                </Command>
            </PopoverContent>
        </Popover>
    );
}
