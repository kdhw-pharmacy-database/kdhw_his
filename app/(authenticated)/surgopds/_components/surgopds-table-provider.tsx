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

interface SurgopdsTableContextProps {
  featureFlags: FeatureFlagValue[];
  setFeatureFlags: React.Dispatch<React.SetStateAction<FeatureFlagValue[]>>;
}

const SurgopdsTableContext = React.createContext<SurgopdsTableContextProps>({
  featureFlags: [],
  setFeatureFlags: () => {},
});

export function useSurgopdsTable() {
  const context = React.useContext(SurgopdsTableContext);
  if (!context) {
    throw new Error(
      'useSurgopdsTable must be used within a SurgopdsTableProvider'
    );
  }
  return context;
}

export function SurgopdsTableProvider({ children }: React.PropsWithChildren) {
  const [featureFlags, setFeatureFlags] = React.useState<FeatureFlagValue[]>(
    []
  );

  return (
    <SurgopdsTableContext.Provider
      value={{
        featureFlags,
        setFeatureFlags,
      }}
    >
      {children}
    </SurgopdsTableContext.Provider>
  );
}
