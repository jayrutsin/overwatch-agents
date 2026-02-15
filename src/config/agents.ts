export interface AgentConfig {
    id: string;
    name: string;
    endpoint: string;
    capabilities: string[];
}

export const registeredAgents: AgentConfig[] = [
    {
        id: 'security-agent',
        name: 'Security Analysis Agent',
        endpoint: 'http://localhost:4001/task',
        capabilities: ['threat-detection', 'log-analysis']
    },
    {
        id: 'tactical-agent',
        name: 'Tactical Deployment Agent',
        endpoint: 'http://localhost:4002/task',
        capabilities: ['deployment', 'resource-allocation']
    }
];
