import { Injectable, NotFoundException } from "@nestjs/common";
import { CreatePostDto } from "./create-post.dto.js";
import { Post } from "./post.type.js";

@Injectable()
export class PostsService {
  private readonly posts: Post[] = [];

  findAll(communityId?: string, search?: string): Post[] {
    return this.posts.filter((post) => {
      const matchesCommunity = communityId ? post.communityId === communityId : true;
      const matchesSearch = search
        ? post.title.toLowerCase().includes(search.toLowerCase()) ||
          post.content.toLowerCase().includes(search.toLowerCase())
        : true;
      return matchesCommunity && matchesSearch;
    });
  }

  findOne(id: string): Post {
    const post = this.posts.find((item) => item.id === id);
    if (!post) {
      throw new NotFoundException(`Post with id ${id} not found`);
    }
    return post;
  }

  create(dto: CreatePostDto): Post {
    const newPost: Post = {
      id: Date.now().toString(),
      communityId: dto.communityId,
      title: dto.title,
      content: dto.content,
      createdAt: new Date().toISOString(),
    };
    this.posts.push(newPost);
    return newPost;
  }
}
