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

interface ProjectsTableContextProps {
  featureFlags: FeatureFlagValue[];
  setFeatureFlags: React.Dispatch<React.SetStateAction<FeatureFlagValue[]>>;
}

const ProjectsTableContext = React.createContext<ProjectsTableContextProps>({
  featureFlags: [],
  setFeatureFlags: () => {},
});

export function useProjectsTable() {
  const context = React.useContext(ProjectsTableContext);
  if (!context) {
    throw new Error(
      'useProjectsTable must be used within a ProjectsTableProvider'
    );
  }
  return context;
}

export function ProjectsTableProvider({ children }: React.PropsWithChildren) {
  const [featureFlags, setFeatureFlags] = React.useState<FeatureFlagValue[]>(
    []
  );

  return (
    <ProjectsTableContext.Provider
      value={{
        featureFlags,
        setFeatureFlags,
      }}
    >
      {children}
    </ProjectsTableContext.Provider>
  );
}
