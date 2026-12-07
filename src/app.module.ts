import { Module } from "@nestjs/common";
import { AppController } from "./app.controller.js";
import { AppService } from "./app.service.js";
import { CommunitiesModule } from "./core/communities/communities.module.js";
import { PostsModule } from "./core/posts/posts.module.js";

@Module({
  imports: [CommunitiesModule, PostsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
