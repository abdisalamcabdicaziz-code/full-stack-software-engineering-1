# Core Design Document
## User Stories
1. As a visitor, I can view all public communities so I can discover groups to join.
2. As a user, I can search communities by name so I can quickly find topics I care about.
3. As a user, I can view a single community's details by its ID so I can read its description and type.
4. As a user, i can create a new community so i can build a group a group around a shared interest.
5. As a member, I can create posts and comments inside a community so I can share knowledge.
6. As a community admin, I can manage community settings and member roles so the group stays organized.

## Roles
- **Member (User Level):** Can browse, search, view, and create communities, and participate in posts and comments.
- **Admin / Moderator (Management Level):** Can update or delete communities, manage member permissions, and moderate content.

## Entities
- **User:** id, name, email, role, createdAt
- **Community:** id, name, description, type, createdAt
- **Membership:** id, userId, communityId, role, joinedAt
- **Post:** id, communityId, authorId, title, content, createdAt
- **Comment:** id, postId, authorId, content, createdAt

## API
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| GET | `/api/communities` | Get all communities (supports optional `?search=` query matching `name`) |
| GET | `/api/communities/:id` | Get a single community by `id` (returns `404` if missing) |
| POST | `/api/communities` | Create a new community and store it in memory |
