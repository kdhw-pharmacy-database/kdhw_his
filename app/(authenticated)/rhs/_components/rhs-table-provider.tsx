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

interface RhsTableContextProps {
  featureFlags: FeatureFlagValue[];
  setFeatureFlags: React.Dispatch<React.SetStateAction<FeatureFlagValue[]>>;
}

const RhsTableContext = React.createContext<RhsTableContextProps>({
  featureFlags: [],
  setFeatureFlags: () => {},
});

export function useRhsTable() {
  const context = React.useContext(RhsTableContext);
  if (!context) {
    throw new Error('useRhsTable must be used within a RhsTableProvider');
  }
  return context;
}

export function RhsTableProvider({ children }: React.PropsWithChildren) {
  const [featureFlags, setFeatureFlags] = React.useState<FeatureFlagValue[]>(
    []
  );

  return (
    <RhsTableContext.Provider
      value={{
        featureFlags,
        setFeatureFlags,
      }}
    >
      {children}
    </RhsTableContext.Provider>
  );
}
