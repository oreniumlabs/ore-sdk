import { OreniumClient } from "../client/OreniumClient";

export class StakingModule {
  private client: OreniumClient;

  constructor(client: OreniumClient) {
    this.client = client;
  }

  async status(): Promise<{ enabled: boolean }> {
    return { enabled: false };
  }
}
