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

interface VillageOrgProjsTableContextProps {
  featureFlags: FeatureFlagValue[];
  setFeatureFlags: React.Dispatch<React.SetStateAction<FeatureFlagValue[]>>;
}

const VillageOrgProjsTableContext =
  React.createContext<VillageOrgProjsTableContextProps>({
    featureFlags: [],
    setFeatureFlags: () => {},
  });

export function useVillageOrgProjsTable() {
  const context = React.useContext(VillageOrgProjsTableContext);
  if (!context) {
    throw new Error(
      'useVillageOrgProjsTable must be used within a VillageOrgProjsTableProvider'
    );
  }
  return context;
}

export function VillageOrgProjsTableProvider({
  children,
}: React.PropsWithChildren) {
  const [featureFlags, setFeatureFlags] = React.useState<FeatureFlagValue[]>(
    []
  );

  return (
    <VillageOrgProjsTableContext.Provider
      value={{
        featureFlags,
        setFeatureFlags,
      }}
    >
      {children}
    </VillageOrgProjsTableContext.Provider>
  );
}
