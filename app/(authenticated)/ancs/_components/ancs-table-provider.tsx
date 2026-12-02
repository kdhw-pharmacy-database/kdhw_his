'use client';

import * as React from 'react';

import { dataTableConfig, type DataTableConfig } from '@/config/data-table';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';

type FeatureFlagValue = DataTableConfig['featureFlags'][number]['value'];

interface AncsTableContextProps {
  featureFlags: FeatureFlagValue[];
  setFeatureFlags: React.Dispatch<React.SetStateAction<FeatureFlagValue[]>>;
}

const AncsTableContext = React.createContext<AncsTableContextProps>({
  featureFlags: [],
  setFeatureFlags: () => {},
});

export function useAncsTable() {
  const context = React.useContext(AncsTableContext);
  if (!context) {
    throw new Error('useAncsTable must be used within a AncsTableProvider');
  }
  return context;
}

export function AncsTableProvider({ children }: React.PropsWithChildren) {
  const [featureFlags, setFeatureFlags] = React.useState<FeatureFlagValue[]>(
    []
  );

  return (
    <AncsTableContext.Provider
      value={{
        featureFlags,
        setFeatureFlags,
      }}
    >
      {children}
    </AncsTableContext.Provider>
  );
}
