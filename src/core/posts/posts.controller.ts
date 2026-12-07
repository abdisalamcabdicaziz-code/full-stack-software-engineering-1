import { Body, Controller, Get, Param, Post, Query } from "@nestjs/common";
import { CreatePostDto } from "./create-post.dto.js";
import { PostsService } from "./posts.service.js";

@Controller("posts")
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @Get()
  findAll(@Query("communityId") communityId?: string, @Query("search") search?: string) {
    return this.postsService.findAll(communityId, search);
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.postsService.findOne(id);
  }

  @Post()
  create(@Body() body: CreatePostDto) {
    return this.postsService.create(body);
  }
}
