import axios from 'axios';
import { registeredAgents, AgentConfig } from '../config/agents';
import { sendDiscordAlert } from '../agents/discord-agent';

export class AgentDistributor {
    async distribute(payload: any) {
        const type = payload.type;
        const data = payload;
        console.log(`[Agent Hub] Received task of type: ${type}`);

        const targetAgent = this.findAgentByCapability(type) || registeredAgents[0]; // Fallback to first agent for now

        if (!targetAgent) {
            console.warn(`[Agent Hub] No agent configured.`);
            return { status: 'error', message: 'No agents configured' };
        }

        try {
            console.log(`[Agent Hub] Forwarding task to ${targetAgent.name} at ${targetAgent.endpoint}`);

            // Mission 13: เรียกใช้ Discord Agent
            await sendDiscordAlert(data);

            return { status: 'success', message: `Dispatched and notified agents`, data: payload };
        } catch (error: any) {
            console.error(`[Agent Hub] Error during distribution:`, error.message);
            return { status: 'error', message: `Failed to reach agent: ${targetAgent.name}` };
        }
    }

    private findAgentByCapability(capability: string): AgentConfig | undefined {
        return registeredAgents.find(agent => agent.capabilities.includes(capability));
    }
}

export const agentDistributor = new AgentDistributor();
