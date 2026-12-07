import { Injectable, NotFoundException } from "@nestjs/common";
import { Community } from "./community.type.js";

@Injectable()
export class CommunitiesService {
  private communities: Community[] = [];

  findAll(search?: string): Community[] {
    if (search === undefined || search === "") {
      return this.communities;
    }
    const term = search.toLowerCase();
    return this.communities.filter((community) => community.name?.toLowerCase().includes(term));
  }

  findOne(id: string): Community {
    const community = this.communities.find((item) => item.id === id);
    if (!community) {
      throw new NotFoundException(`Community with ID "${id}" not found`);
    }
    return community;
  }

  create(data: { name: string; description: string; type: string }): Community {
    const newCommunity: Community = {
      id: Date.now().toString(),
      name: data.name,
      description: data.description,
      type: data.type,
      createdAt: new Date(),
    };
    this.communities.push(newCommunity);
    return newCommunity;
  }
}
