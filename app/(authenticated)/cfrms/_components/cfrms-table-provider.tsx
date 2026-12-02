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

interface CfrmsTableContextProps {
  featureFlags: FeatureFlagValue[];
  setFeatureFlags: React.Dispatch<React.SetStateAction<FeatureFlagValue[]>>;
}

const CfrmsTableContext = React.createContext<CfrmsTableContextProps>({
  featureFlags: [],
  setFeatureFlags: () => {},
});

export function useCfrmsTable() {
  const context = React.useContext(CfrmsTableContext);
  if (!context) {
    throw new Error('useCfrmsTable must be used within a CfrmsTableProvider');
  }
  return context;
}

export function CfrmsTableProvider({ children }: React.PropsWithChildren) {
  const [featureFlags, setFeatureFlags] = React.useState<FeatureFlagValue[]>(
    []
  );

  return (
    <CfrmsTableContext.Provider
      value={{
        featureFlags,
        setFeatureFlags,
      }}
    >
      {children}
    </CfrmsTableContext.Provider>
  );
}
