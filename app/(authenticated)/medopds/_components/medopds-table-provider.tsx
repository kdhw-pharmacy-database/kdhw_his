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

interface MedopdsTableContextProps {
  featureFlags: FeatureFlagValue[];
  setFeatureFlags: React.Dispatch<React.SetStateAction<FeatureFlagValue[]>>;
}

const MedopdsTableContext = React.createContext<MedopdsTableContextProps>({
  featureFlags: [],
  setFeatureFlags: () => {},
});

export function useMedopdsTable() {
  const context = React.useContext(MedopdsTableContext);
  if (!context) {
    throw new Error(
      'useMedopdsTable must be used within a MedopdsTableProvider'
    );
  }
  return context;
}

export function MedopdsTableProvider({ children }: React.PropsWithChildren) {
  const [featureFlags, setFeatureFlags] = React.useState<FeatureFlagValue[]>(
    []
  );

  return (
    <MedopdsTableContext.Provider
      value={{
        featureFlags,
        setFeatureFlags,
      }}
    >
      {children}
    </MedopdsTableContext.Provider>
  );
}
