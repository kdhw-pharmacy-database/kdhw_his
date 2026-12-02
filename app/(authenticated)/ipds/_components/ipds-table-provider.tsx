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

interface IpdsTableContextProps {
  featureFlags: FeatureFlagValue[];
  setFeatureFlags: React.Dispatch<React.SetStateAction<FeatureFlagValue[]>>;
}

const IpdsTableContext = React.createContext<IpdsTableContextProps>({
  featureFlags: [],
  setFeatureFlags: () => {},
});

export function useIpdsTable() {
  const context = React.useContext(IpdsTableContext);
  if (!context) {
    throw new Error('useIpdsTable must be used within a IpdsTableProvider');
  }
  return context;
}

export function IpdsTableProvider({ children }: React.PropsWithChildren) {
  const [featureFlags, setFeatureFlags] = React.useState<FeatureFlagValue[]>(
    []
  );

  return (
    <IpdsTableContext.Provider
      value={{
        featureFlags,
        setFeatureFlags,
      }}
    >
      {children}
    </IpdsTableContext.Provider>
  );
}
