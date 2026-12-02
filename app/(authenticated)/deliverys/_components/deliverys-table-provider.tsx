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

interface DeliverysTableContextProps {
  featureFlags: FeatureFlagValue[];
  setFeatureFlags: React.Dispatch<React.SetStateAction<FeatureFlagValue[]>>;
}

const DeliverysTableContext = React.createContext<DeliverysTableContextProps>({
  featureFlags: [],
  setFeatureFlags: () => {},
});

export function useDeliverysTable() {
  const context = React.useContext(DeliverysTableContext);
  if (!context) {
    throw new Error(
      'useDeliverysTable must be used within a DeliverysTableProvider'
    );
  }
  return context;
}

export function DeliverysTableProvider({ children }: React.PropsWithChildren) {
  const [featureFlags, setFeatureFlags] = React.useState<FeatureFlagValue[]>(
    []
  );

  return (
    <DeliverysTableContext.Provider
      value={{
        featureFlags,
        setFeatureFlags,
      }}
    >
      {children}
    </DeliverysTableContext.Provider>
  );
}
