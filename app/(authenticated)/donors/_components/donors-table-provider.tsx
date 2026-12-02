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

interface DonorsTableContextProps {
  featureFlags: FeatureFlagValue[];
  setFeatureFlags: React.Dispatch<React.SetStateAction<FeatureFlagValue[]>>;
}

const DonorsTableContext = React.createContext<DonorsTableContextProps>({
  featureFlags: [],
  setFeatureFlags: () => {},
});

export function useDonorsTable() {
  const context = React.useContext(DonorsTableContext);
  if (!context) {
    throw new Error('useDonorsTable must be used within a DonorsTableProvider');
  }
  return context;
}

export function DonorsTableProvider({ children }: React.PropsWithChildren) {
  const [featureFlags, setFeatureFlags] = React.useState<FeatureFlagValue[]>(
    []
  );

  return (
    <DonorsTableContext.Provider
      value={{
        featureFlags,
        setFeatureFlags,
      }}
    >
      {children}
    </DonorsTableContext.Provider>
  );
}
