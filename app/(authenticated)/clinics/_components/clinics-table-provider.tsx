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

interface ClinicsTableContextProps {
  featureFlags: FeatureFlagValue[];
  setFeatureFlags: React.Dispatch<React.SetStateAction<FeatureFlagValue[]>>;
}

const ClinicsTableContext = React.createContext<ClinicsTableContextProps>({
  featureFlags: [],
  setFeatureFlags: () => {},
});

export function useClinicsTable() {
  const context = React.useContext(ClinicsTableContext);
  if (!context) {
    throw new Error(
      'useClinicsTable must be used within a ClinicsTableProvider'
    );
  }
  return context;
}

export function ClinicsTableProvider({ children }: React.PropsWithChildren) {
  const [featureFlags, setFeatureFlags] = React.useState<FeatureFlagValue[]>(
    []
  );

  return (
    <ClinicsTableContext.Provider
      value={{
        featureFlags,
        setFeatureFlags,
      }}
    >
      {children}
    </ClinicsTableContext.Provider>
  );
}
