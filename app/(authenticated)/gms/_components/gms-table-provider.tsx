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

interface GmsTableContextProps {
  featureFlags: FeatureFlagValue[];
  setFeatureFlags: React.Dispatch<React.SetStateAction<FeatureFlagValue[]>>;
}

const GmsTableContext = React.createContext<GmsTableContextProps>({
  featureFlags: [],
  setFeatureFlags: () => {},
});

export function useGmsTable() {
  const context = React.useContext(GmsTableContext);
  if (!context) {
    throw new Error('useGmsTable must be used within a GmsTableProvider');
  }
  return context;
}

export function GmsTableProvider({ children }: React.PropsWithChildren) {
  const [featureFlags, setFeatureFlags] = React.useState<FeatureFlagValue[]>(
    []
  );

  return (
    <GmsTableContext.Provider
      value={{
        featureFlags,
        setFeatureFlags,
      }}
    >
      {children}
    </GmsTableContext.Provider>
  );
}
