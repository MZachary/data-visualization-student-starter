import type { ComponentType } from 'react';
import { ResponsivePseudoScatterPlot } from './week-01/ResponsivePseudoScatterPlot';
import { LoadingAndSummarizingData } from './week-02/DatasetStats.tsx';
import { ElectricityGeneration } from './week-03/ElectricityGeneration';

import { ElectricityGenerationTimeline } from './week-04/ElectricityGeneration';

import { InteractiveElectricityGeneration } from './week-05/ElectricityGeneration';

import { ElectricityComparison } from './week-06/ElectricityComparison';

import { ReptileTree } from './week-07/ReptileTree';
import { ElectricityExplorer } from './week-08/ElectricityExplorer';

import { ElectricityExplorer as ElectricityExplorerWeek10 } from './week-10/ElectricityExplorer';

import { ElectricityExplorer as ElectricityExplorerWeek11 } from './week-11/ElectricityExplorer';

import { ElectricityTreemap } from './week-12/ElectricityTreemap';
import { ElectricityExplorer as ElectricityExplorerWeek13 } from './week-13/ElectricityExplorer';

export interface Assignment {
  id: string;
  name: string;
  component: ComponentType;
}

export const assignments: Assignment[] = [
  {
    id: '1',
    name: 'Week 1',
    component: ResponsivePseudoScatterPlot,
  },
  {
    id: '2',
    name: 'Week 2',
    component: LoadingAndSummarizingData,
  },
  {
    id: '3',
    name: 'Week 3',
    component: ElectricityGeneration,
  },
  { id: '4', name: 'Week 4', component: ElectricityGenerationTimeline },
  { id: '5', name: 'Week 5', component: InteractiveElectricityGeneration },
  { id: '6', name: 'Week 6', component: ElectricityComparison },
  { id: '7', name: 'Week 7', component: ReptileTree },
  { id: '8', name: 'Week 8', component: ElectricityExplorer },
  { id: '10', name: 'Week 10', component: ElectricityExplorerWeek10 },
  { id: '11', name: 'Week 11', component: ElectricityExplorerWeek11 },
  { id: '12', name: 'Week 12', component: ElectricityTreemap },
  { id: '13', name: 'Week 13', component: ElectricityExplorerWeek13 },
];

export const assignmentsMap = new Map(assignments.map((ex) => [ex.id, ex]));

export const defaultAssignment = '13';
