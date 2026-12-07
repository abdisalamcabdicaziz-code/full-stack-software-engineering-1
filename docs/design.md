# Core Design Document

## User Stories
1. As a user, I can view all communities so I can discover groups to join.
2. As a user, I can search communities by name using a query parameter.
3. As a user, I can view details of a specific community by ID.
4. As a user, I can create a new community with valid details.
5. As a user, I can view posts within a community.
6. As a user, I can create a new post inside a community.

## Roles
- **Member / User**: Can browse communities, search by name, view community details, and create posts.
- **Admin / Moderator**: Can manage communities and moderate content.

## Entities
1. **Community**: `id`, `name`, `description`, `type`, `createdAt`
2. **Post**: `id`, `communityId`, `title`, `content`, `createdAt`
3. **User**: `id`, `name`, `email`, `role`, `createdAt`
4. **Membership**: `id`, `userId`, `communityId`, `role`, `joinedAt`
5. **Comment**: `id`, `postId`, `authorId`, `body`, `createdAt`

## API
| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/communities` | List communities (optional `?search=` query) |
| GET | `/api/communities/:id` | Get a single community by ID (404 if missing) |
| POST | `/api/communities` | Create a new community |
| GET | `/api/posts` | List posts |
| GET | `/api/posts/:id` | Get a single post by ID |
| POST | `/api/posts` | Create a new post |
