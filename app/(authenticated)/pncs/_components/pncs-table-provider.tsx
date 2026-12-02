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

interface PncsTableContextProps {
  featureFlags: FeatureFlagValue[];
  setFeatureFlags: React.Dispatch<React.SetStateAction<FeatureFlagValue[]>>;
}

const PncsTableContext = React.createContext<PncsTableContextProps>({
  featureFlags: [],
  setFeatureFlags: () => {},
});

export function usePncsTable() {
  const context = React.useContext(PncsTableContext);
  if (!context) {
    throw new Error('usePncsTable must be used within a PncsTableProvider');
  }
  return context;
}

export function PncsTableProvider({ children }: React.PropsWithChildren) {
  const [featureFlags, setFeatureFlags] = React.useState<FeatureFlagValue[]>(
    []
  );

  return (
    <PncsTableContext.Provider
      value={{
        featureFlags,
        setFeatureFlags,
      }}
    >
      {children}
    </PncsTableContext.Provider>
  );
}
