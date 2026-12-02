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

interface FpsTableContextProps {
  featureFlags: FeatureFlagValue[];
  setFeatureFlags: React.Dispatch<React.SetStateAction<FeatureFlagValue[]>>;
}

const FpsTableContext = React.createContext<FpsTableContextProps>({
  featureFlags: [],
  setFeatureFlags: () => {},
});

export function useFpsTable() {
  const context = React.useContext(FpsTableContext);
  if (!context) {
    throw new Error('useFpsTable must be used within a FpsTableProvider');
  }
  return context;
}

export function FpsTableProvider({ children }: React.PropsWithChildren) {
  const [featureFlags, setFeatureFlags] = React.useState<FeatureFlagValue[]>(
    []
  );

  return (
    <FpsTableContext.Provider
      value={{
        featureFlags,
        setFeatureFlags,
      }}
    >
      {children}
    </FpsTableContext.Provider>
  );
}
