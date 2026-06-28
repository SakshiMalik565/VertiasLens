import { StateGraph } from '@langchain/langgraph';
import { VeritasState } from './state';
import { 
  inputNode, 
  companyProfileNode, 
  newsNode, 
  financialDataNode, 
  competitorAnalysisNode, 
  marketPositionNode, 
  growthNode, 
  riskNode, 
  decisionNode, 
  reportNode 
} from './nodes';

/**
 * Construct and compile the LangGraph execution flow.
 * Implements a parallel branching structure to optimize performance.
 */
const workflow = new StateGraph(VeritasState)
  // Register all specialist analysis agents
  .addNode('InputNode', inputNode)
  .addNode('CompanyProfileNode', companyProfileNode)
  .addNode('NewsNode', newsNode)
  .addNode('FinancialDataNode', financialDataNode)
  .addNode('CompetitorAnalysisNode', competitorAnalysisNode)
  .addNode('MarketPositionNode', marketPositionNode)
  .addNode('GrowthNode', growthNode)
  .addNode('RiskNode', riskNode)
  .addNode('DecisionNode', decisionNode)
  .addNode('ReportNode', reportNode);

// 1. Establish the entry point and initial normalization
workflow.addEdge('__start__', 'InputNode');
workflow.addEdge('InputNode', 'CompanyProfileNode');

// 2. Parallel Fan-Out: Branch from CompanyProfileNode into three independent specialist tracks
workflow.addEdge('CompanyProfileNode', 'FinancialDataNode');
workflow.addEdge('CompanyProfileNode', 'NewsNode');
workflow.addEdge('CompanyProfileNode', 'CompetitorAnalysisNode');

// 3. Parallel Fan-In / Synchronization:
// MarketPositionNode requires Financial, Competitor, and News details to run its moat evaluation
workflow.addEdge('FinancialDataNode', 'MarketPositionNode');
workflow.addEdge('CompetitorAnalysisNode', 'MarketPositionNode');
workflow.addEdge('NewsNode', 'MarketPositionNode');

// GrowthNode requires news trends and competitor gaps to identify expansion vectors
workflow.addEdge('NewsNode', 'GrowthNode');
workflow.addEdge('CompetitorAnalysisNode', 'GrowthNode');

// 4. Downstream Join: Merge Moat and Growth analysis into Risk evaluation
workflow.addEdge('MarketPositionNode', 'RiskNode');
workflow.addEdge('GrowthNode', 'RiskNode');

// 5. Final Sequential Compilation
workflow.addEdge('RiskNode', 'DecisionNode');
workflow.addEdge('DecisionNode', 'ReportNode');
workflow.addEdge('ReportNode', '__end__');

// Compile the state graph into a runnable instance
export const veritasGraph = workflow.compile();
