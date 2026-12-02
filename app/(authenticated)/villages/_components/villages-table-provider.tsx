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

interface VillagesTableContextProps {
  featureFlags: FeatureFlagValue[];
  setFeatureFlags: React.Dispatch<React.SetStateAction<FeatureFlagValue[]>>;
}

const VillagesTableContext = React.createContext<VillagesTableContextProps>({
  featureFlags: [],
  setFeatureFlags: () => {},
});

export function useVillagesTable() {
  const context = React.useContext(VillagesTableContext);
  if (!context) {
    throw new Error(
      'useVillagesTable must be used within a VillagesTableProvider'
    );
  }
  return context;
}

export function VillagesTableProvider({ children }: React.PropsWithChildren) {
  const [featureFlags, setFeatureFlags] = React.useState<FeatureFlagValue[]>(
    []
  );

  return (
    <VillagesTableContext.Provider
      value={{
        featureFlags,
        setFeatureFlags,
      }}
    >
      {children}
    </VillagesTableContext.Provider>
  );
}
