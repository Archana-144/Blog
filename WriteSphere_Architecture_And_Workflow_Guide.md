# WriteSphere Blog: Complete Architecture & Feature Workflow Analysis

---

## 📑 Table of Contents
1. [Project Overview & Complete File Tree](#1-project-overview--complete-file-tree)
2. [Architectural Layers & Separation of Concerns](#2-architectural-layers--separation-of-concerns)
3. [Database Schema & Entity Relationships](#3-database-schema--entity-relationships)
4. [Master API Inventory](#4-master-api-inventory)
5. [The Standard 12-Step Data Lifecycle](#5-the-standard-12-step-data-lifecycle)
6. [Feature-by-Feature Deep Walkthroughs](#6-feature-by-feature-deep-walkthroughs)
7. [Visual Flow Diagrams (All Core Workflows)](#7-visual-flow-diagrams-all-core-workflows)
8. [React Routing & Page Navigation](#8-react-routing--page-navigation)
9. [React File-by-File Analysis](#9-react-file-by-file-analysis)
10. [React Component Hierarchy Tree](#10-react-component-hierarchy-tree)
11. [State Management & React Hooks](#11-state-management--react-hooks)
12. [UI Layout, Styling & Image Sizing Rules](#12-ui-layout-styling--image-sizing-rules)
13. [Metadata Pipeline & DTO Mapping](#13-metadata-pipeline--dto-mapping)
14. [Error Handling & Security Architecture](#14-error-handling--security-architecture)
15. [Authentication & LocalStorage Mechanics](#15-authentication--localstorage-mechanics)
16. [Complete Feature Matrix Table](#16-complete-feature-matrix-table)
17. [Architectural Tradeoffs & Alternative Approaches](#17-architectural-tradeoffs--alternative-approaches)
18. [Developer Cheat Sheet: "Who is Responsible for What?"](#18-developer-cheat-sheet-who-is-responsible-for-what)
19. [Beginner's Full-Stack Glossary](#19-beginners-full-stack-glossary)
20. [End-to-End Single-Request Trace (From Click to SQL & Back)](#20-end-to-end-single-request-trace-from-click-to-sql--back)

---

## 1. Project Overview & Complete File Tree

WriteSphere is a modern full-stack blogging web application built with **React 18 (TypeScript + Styled Components)** on the frontend, **ASP.NET Core (.NET 8 Web API)** on the backend, and **Microsoft SQL Server** leveraging stored procedures for high-performance, encapsulated database operations.

### Complete Repository File Tree (`D:\BLOG`)

```text
D:\BLOG\
│
├── WriteSphere.sql                                      # Master SQL script (Schema, Tables, Indexes, Stored Procedures, Seed Data)
│
├── WriteSphere.Api/                                     # Backend Root Solution (.NET 8 Web API)
│   │
│   ├── WriteSphere.Api/                                 # 1. API Presentation Layer (HTTP / REST Endpoints)
│   │   ├── Controllers/
│   │   │   ├── AdminController.cs                       # Moderation endpoints: users list, posts list, deactivate/reactivate user, remove/restore post
│   │   │   ├── CategoryController.cs                    # Category retrieval and addition endpoints
│   │   │   ├── ContentTypeController.cs                 # Content type retrieval and addition endpoints
│   │   │   ├── PostsController.cs                       # Random feed, following feed, search, post detail, post comments, create post, edit post, update state
│   │   │   └── UserController.cs                        # Register, login, OTP send/verify, follow/unfollow, like/unlike, bookmark/unbookmark, user profile
│   │   ├── ExceptionHandling/
│   │   │   └── GlobalExceptionHandler.cs                # Centralized middleware for capturing uncaught exceptions and returning uniform HTTP 500 JSON
│   │   ├── wwwroot/
│   │   │   └── uploads/                                 # Static file storage directory for uploaded blog cover images
│   │   ├── appsettings.json                             # Configuration: ConnectionStrings, SmtpSettings (host, port, user, pass)
│   │   ├── Program.cs                                   # Application entry point: DI registrations, CORS policy, Static Files middleware, Swagger, Routing pipeline
│   │   └── WriteSphere.Api.csproj                       # Project file: dependencies on Services, Common, ASP.NET Core SDK
│   │
│   ├── WriteSphere.Services/                            # 2. Business Logic Layer
│   │   ├── Abstraction/                                 # Service interfaces (contracts)
│   │   │   ├── IAdminService.cs                         # Contract for administrative business operations
│   │   │   ├── ICategoryService.cs                      # Contract for category operations
│   │   │   ├── IContentTypeService.cs                   # Contract for content type operations
│   │   │   ├── IEmailService.cs                         # Contract for email OTP delivery via SMTP
│   │   │   ├── IImageService.cs                         # Contract for disk image writing, file validation, and path generation
│   │   │   ├── IPostService.cs                          # Contract for feed logic, post CRUD, ownership validation, state changes
│   │   │   └── IUserService.cs                          # Contract for auth, OTP generation/validation, profile compilation, social actions
│   │   ├── Implementation/                              # Concrete service classes
│   │   │   ├── AdminService.cs                          # Business validations for admin moderation
│   │   │   ├── CategoryService.cs                       # Category business logic and Store delegation
│   │   │   ├── ContentTypeService.cs                    # Content type business logic and Store delegation
│   │   │   ├── EmailService.cs                          # MailKit / System.Net.Mail SMTP transport for dispatching OTPs
│   │   │   ├── ImageService.cs                          # Saves IFormFile to wwwroot/uploads/ with unique GUID prefixes and returns relative URLs
│   │   │   ├── PostService.cs                           # Orchestrates image saving + post persistence, permissions checking, feed aggregation
│   │   │   └── UserService.cs                           # OTP code generation (6 random digits), expiration rules, credential checks, follow/like/bookmark logic
│   │   └── WriteSphere.Services.csproj                  # Project file: references Store, Common, MailKit
│   │
│   ├── WriteSphere.Store/                               # 3. Data Access Layer (ADO.NET / Direct SP Execution)
│   │   ├── Abstraction/                                 # Store interfaces (contracts)
│   │   │   ├── IAdminStore.cs                           # Contract for admin database procedures
│   │   │   ├── ICategoryStore.cs                        # Contract for category database procedures
│   │   │   ├── IContentStore.cs                         # Contract for content type database procedures
│   │   │   ├── IPostStore.cs                            # Contract for post CRUD, feeds, search, and detail procedures
│   │   │   └── IUserStore.cs                            # Contract for user auth, profile, social relations, bookmarks, reactions, comments procedures
│   │   ├── Implementation/                              # Concrete ADO.NET store classes
│   │   │   ├── AdminStore.cs                            # Executes uspAdminGetAllPosts, uspAdminGetAllUsers, uspAdminRemovePost, uspAdminRestorePost, etc.
│   │   │   ├── CategoryStore.cs                         # Executes uspGetAllCategories, uspAddCategory
│   │   │   ├── ContentTypeStore.cs                      # Executes uspGetAllContentTypes, uspAddContentType
│   │   │   ├── PostStore.cs                             # Executes uspGetRandomFeedPosts, uspGetFollowingFeedPosts, uspSearchPosts, uspGetPostByGuid, uspCreatePost, uspEditPost, uspUpdatePostState
│   │   │   └── UserStore.cs                             # Executes uspLoginUser, uspRegisterUser, uspSaveEmailOtp, uspVerifyEmailOtp, uspGetUserProfile, uspFollowUser, uspLikePost, uspBookmarkPost, uspAddComment, etc.
│   │   └── WriteSphere.Store.csproj                     # Project file: references Microsoft.Data.SqlClient, Common
│   │
│   └── WriteSphere.Common/                              # 4. Cross-Cutting Models & Data Transfer Objects
│       ├── DTOs/                                        # Data Transfer Objects used across network & internal layers
│       │   ├── AddCommentRequestDto.cs                  # Input: PostGuid, UserGuid, CommentText
│       │   ├── AdminPostDto.cs                          # Output: PostGuid, Title, Subtitle, AuthorName, AuthorEmail, Visibility, Status, CreatedOn, IsDeleted
│       │   ├── AdminUserDto.cs                          # Output: UserGuid, Name, Email, TotalPosts, IsActive, IsDeleted, CreatedOn
│       │   ├── CategoryResponseDto.cs                   # Output: CategoryGuid, CategoryName
│       │   ├── CommentResponseDto.cs                    # Output: CommentGuid, CommentText, AuthorGuid, AuthorName, CreatedOn, IsAuthor
│       │   ├── ContentTypeResponseDto.cs                # Output: ContentTypeGuid, ContentTypeName
│       │   ├── CreateCategoryRequestDto.cs              # Input: CategoryName
│       │   ├── CreateContentTypeRequestDto.cs           # Input: ContentTypeName
│       │   ├── CreatePostRequestDto.cs                  # Input: AuthorGuid, CategoryGuid, ContentTypeGuid, Title, Subtitle, Content, Visibility, Status, ImageFile
│       │   ├── EditCommentRequestDto.cs                 # Input: UserGuid, CommentText
│       │   ├── EditPostRequestDto.cs                    # Input: AuthorGuid, CategoryGuid, ContentTypeGuid, Title, Subtitle, Content, Visibility, Status, ImageFile
│       │   ├── FollowUserRequestDto.cs                  # Input: FollowerUserGuid, FollowingUserGuid
│       │   ├── LoginRequestDto.cs                       # Input: Email, Password, OtpCode
│       │   ├── LoginResponseDto.cs                      # Output: UserGuid, Name, Email, IsAdmin
│       │   ├── PostDetailDto.cs                         # Output: Full post data + Author info + Social flags (IsLiked, IsBookmarked, IsFollowingAuthor, LikesCount, CommentsCount)
│       │   ├── ProfileFollowUserDto.cs                  # Output: UserGuid, Name, Email, IsFollowing
│       │   ├── RandomFeedPostDto.cs                     # Output: Feed post card data (PostGuid, Title, Subtitle, ImageUrl, Category, Author, Likes, Bookmarked, etc.)
│       │   ├── RegisterResponseDto.cs                   # Output: Success, Message
│       │   ├── RegisterUserRequestDto.cs                # Input: Name, Email, Password, OtpCode
│       │   ├── UpdatePostStateRequestDto.cs             # Input: AuthorGuid, Visibility, Status
│       │   ├── UserBookmarkResponseDto.cs               # Output: Bookmarked post summary
│       │   ├── UserProfileDto.cs                        # Output: Stats (Followers, Following, Posts count), PublishedPosts, DraftPosts, PrivatePosts, SavedPosts
│       │   └── VerifyEmailOtpRequestDto.cs              # Input: Email, OtpCode
│       ├── Models/                                      # Domain entity classes
│       │   ├── Post.cs                                  # Entity representation of tblPosts
│       │   ├── PostContent.cs                           # Entity representation of tblPostContent
│       │   └── User.cs                                  # Entity representation of mstUsers
│       └── WriteSphere.Common.csproj                    # Standard .NET class library
│
└── Frontend/                                            # Client Single Page Application (React 18 + TypeScript + Vite)
    ├── index.html                                       # HTML template container
    ├── package.json                                     # NPM dependencies: react, react-dom, react-router-dom, styled-components, lucide-react
    ├── tsconfig.json                                    # TypeScript project compiler configuration
    ├── vite.config.ts                                   # Vite configuration: dev server port (5173), proxy settings
    └── src/
        ├── App.css                                      # App-level utility styles
        ├── index.css                                    # Reset styles, typography fonts, root CSS variables
        ├── main.tsx                                     # React root initialization (ReactDOM.createRoot)
        ├── App.tsx                                      # Route definitions, BrowserRouter, global layout wrapper
        ├── components/                                  # Reusable UI Components
        │   ├── AdminRoute.tsx                           # Route guard: validates if logged-in user has isAdmin: true, redirects to / if unauthorized
        │   ├── LoginRequiredModal.tsx                   # Modal dialog: prompts unauthenticated users to Log In / Register when clicking Like, Bookmark, Follow, or Write
        │   ├── Navbar.tsx                               # Sticky navigation bar: search bar, feed navigation, Write CTA, User greeting/profile link, Admin link, Logout
        │   └── PostCard.tsx                             # Feed & Profile card: cover image, title, author, category, like button, bookmark button, status badge, edit button
        ├── pages/                                       # Route-level View Components
        │   ├── AdminPage.tsx                            # Admin dashboard: moderation tabs (Posts, Users, Master Data), post removal/restore, user deactivation/reactivation
        │   ├── CreateBlogPage.tsx                       # Blog authoring form: title, subtitle, markdown/text body, category/content-type dropdowns, visibility/status selectors, image file picker
        │   ├── EditBlogPage.tsx                         # Blog editing form: pre-populates existing post data, image replacement, ownership checks, status updates
        │   ├── HomePage.tsx                             # Main landing: Explore feed, Following feed, category pill filtering, search query handling, pagination controls
        │   ├── LoginPage.tsx                            # User login: email input, "Send OTP" button, 6-digit OTP verification, password entry, admin detection
        │   ├── PostDetailPage.tsx                       # Full blog reader view: header image, author info, follow toggle, content body, like button, bookmark button, comment section
        │   ├── ProfilePage.tsx                          # Author profile view: avatar, name, email, follower/following stats, tabs for Published, Drafts, Private, Saved Posts
        │   └── RegisterPage.tsx                         # User signup: name, email, OTP verification, password creation, registration submission
        ├── services/                                    # Frontend API Client Layer
        │   ├── adminService.ts                          # Fetch calls for /api/Admin/*
        │   ├── authService.ts                           # Fetch calls for /api/User/login, /api/User/register, /api/User/send-otp, /api/User/verify-otp
        │   ├── categoryService.ts                       # Fetch calls for /api/Categories
        │   ├── contentTypeService.ts                    # Fetch calls for /api/ContentTypes
        │   ├── postService.ts                           # Fetch calls for /api/Posts/* (feeds, search, detail, create, edit, update state)
        │   └── userService.ts                           # Fetch calls for /api/User/* (profile, follow, like, bookmark, comments)
        └── types/                                       # TypeScript Type Definitions
            ├── Comment.ts                               # Interfaces: Comment, CommentResponse
            └── Post.ts                                  # Interfaces: Post, PostDetail, Category, ContentType, UserProfile, LoggedInUser
```

---

## 2. Architectural Layers & Separation of Concerns

WriteSphere strictly enforces an **N-Tier Layered Architecture**. Every incoming user action traverses downwards through well-defined abstraction boundaries, and every database result bubbles back up transformed into tailored Data Transfer Objects (DTOs).

```mermaid
graph TD
    UI["1. React UI Layer (Pages & Components)"] -->|"Event / Action"| FSERV["2. Frontend Service Layer (API Clients)"]
    FSERV -->|"HTTP REST Request (JSON / FormData)"| API["3. ASP.NET Core Controller Layer"]
    API -->|"DTO / Model"| SERV["4. Application Business Service Layer"]
    SERV -->|"Typed Parameters / DB Request"| STORE["5. Data Access Store Layer"]
    STORE -->|"SqlConnection & SqlCommand"| DB["6. SQL Server Database (Stored Procedures)"]
    
    DB -->|"SqlDataReader / Result Tables"| STORE
    STORE -->|"C# Entity / DTOs"| SERV
    SERV -->|"Business Processed DTOs"| API
    API -->|"HTTP 200/400/404 JSON Response"| FSERV
    FSERV -->|"Parsed Promise / TypeScript Objects"| UI
    UI -->|"React useState / setState"| RENDER["7. Virtual DOM Re-render"]
```

### Layer Responsibilities
1. **React UI Layer**: Manages views, responsive CSS-in-JS layouts, component lifecycles, and user interactions.
2. **Frontend Service Layer**: Encapsulates standard `fetch()` HTTP network calls with typed promises and error parsing.
3. **ASP.NET Core Controller Layer**: Handles endpoint routing, parameter model binding (`[FromBody]`, `[FromQuery]`, `[FromRoute]`, `[FromForm]`), and HTTP response wrapping (`Ok`, `BadRequest`, `NotFound`).
4. **Application Business Service Layer**: Implements core business logic, SHA256 password hashing, OTP generation/validation, SMTP email dispatching, image file writing to disk, and authorization ownership checks.
5. **Data Access Store Layer**: Connects via `Microsoft.Data.SqlClient`, manages connections and commands, binds typed `SqlParameter` values, executes stored procedures, and converts `SqlDataReader` rows into C# DTOs.
6. **SQL Database Layer**: Houses all tables, integrity constraints, and compiled stored procedures implementing transactions and query optimizations.

---

## 3. Database Schema & Entity Relationships

```mermaid
erDiagram
    mstUsers ||--o{ tblPosts : "Authors (1:N)"
    mstUsers ||--o{ tblUserFollows : "Follower (1:N)"
    mstUsers ||--o{ tblUserFollows : "Following (1:N)"
    mstUsers ||--o{ tblBookmarks : "Saves (1:N)"
    mstUsers ||--o{ tblReactions : "Likes (1:N)"
    mstUsers ||--o{ tblComments : "Writes (1:N)"
    mstUsers ||--o{ tblEmailOtps : "Generates (1:N)"

    mstCategories ||--o{ tblPosts : "Categorizes (1:N)"
    mstContentTypes ||--o{ tblPosts : "Formats (1:N)"

    tblPosts ||--|| tblPostContent : "Body & Visibility (1:1)"
    tblPosts ||--o{ tblBookmarks : "Saved In (1:N)"
    tblPosts ||--o{ tblReactions : "Reacted In (1:N)"
    tblPosts ||--o{ tblComments : "Commented In (1:N)"

    mstUsers {
        int UserId PK "IDENTITY(1,1)"
        varchar UserGuid UK "VARCHAR(32)"
        varchar Name "VARCHAR(100)"
        varchar Email UK "VARCHAR(250)"
        varchar PasswordHash "VARCHAR(500)"
        bit IsAdmin "DEFAULT 0"
        bit IsActive "DEFAULT 1"
        bit IsDeleted "DEFAULT 0"
        datetime2 CreatedOn "DEFAULT GETDATE()"
        int CreatedBy
        datetime2 UpdatedOn
        int UpdatedBy
    }

    mstCategories {
        int CategoryId PK "IDENTITY(1,1)"
        varchar CategoryGuid UK "VARCHAR(32)"
        varchar CategoryName UK "VARCHAR(100)"
        bit IsActive "DEFAULT 1"
        bit IsDeleted "DEFAULT 0"
        datetime2 CreatedOn
        int CreatedBy
        datetime2 UpdatedOn
        int UpdatedBy
    }

    mstContentTypes {
        int ContentTypeId PK "IDENTITY(1,1)"
        varchar ContentTypeGuid UK "VARCHAR(32)"
        varchar ContentTypeName UK "VARCHAR(100)"
        bit IsActive "DEFAULT 1"
        bit IsDeleted "DEFAULT 0"
        datetime2 CreatedOn
        int CreatedBy
        datetime2 UpdatedOn
        int UpdatedBy
    }

    tblPosts {
        int PostId PK "IDENTITY(1,1)"
        varchar PostGuid UK "VARCHAR(32)"
        int AuthorId FK "mstUsers.UserId"
        int CategoryId FK "mstCategories.CategoryId"
        int ContentTypeId FK "mstContentTypes.ContentTypeId"
        varchar Title "VARCHAR(255)"
        varchar Subtitle "VARCHAR(500)"
        bit IsActive "DEFAULT 1"
        bit IsDeleted "DEFAULT 0"
        datetime2 CreatedOn
        int CreatedBy
        datetime2 UpdatedOn
        int UpdatedBy
    }

    tblPostContent {
        int PostContentId PK "IDENTITY(1,1)"
        int PostId FK_UK "tblPosts.PostId (1:1)"
        nvarchar Content "NVARCHAR(MAX)"
        varchar ImageUrl "VARCHAR(1000)"
        varchar Visibility "Public | Private"
        varchar Status "Published | Draft | Removed"
        bit IsActive "DEFAULT 1"
        bit IsDeleted "DEFAULT 0"
        datetime2 CreatedOn
        int CreatedBy
        datetime2 UpdatedOn
        int UpdatedBy
    }

    tblUserFollows {
        int FollowId PK "IDENTITY(1,1)"
        int FollowerUserId FK "mstUsers.UserId"
        int FollowingUserId FK "mstUsers.UserId"
        bit IsActive "DEFAULT 1"
        bit IsDeleted "DEFAULT 0"
        datetime2 CreatedOn
        int CreatedBy
        datetime2 UpdatedOn
        int UpdatedBy
    }

    tblBookmarks {
        int BookmarkId PK "IDENTITY(1,1)"
        int UserId FK "mstUsers.UserId"
        int PostId FK "tblPosts.PostId"
        bit IsActive "DEFAULT 1"
        bit IsDeleted "DEFAULT 0"
        datetime2 CreatedOn
        int CreatedBy
        datetime2 UpdatedOn
        int UpdatedBy
    }

    tblReactions {
        int ReactionId PK "IDENTITY(1,1)"
        int UserId FK "mstUsers.UserId"
        int PostId FK "tblPosts.PostId"
        varchar ReactionType "VARCHAR(50) = 'Like'"
        bit IsActive "DEFAULT 1"
        bit IsDeleted "DEFAULT 0"
        datetime2 CreatedOn
        int CreatedBy
        datetime2 UpdatedOn
        int UpdatedBy
    }

    tblComments {
        int CommentId PK "IDENTITY(1,1)"
        varchar CommentGuid UK "VARCHAR(32)"
        int PostId FK "tblPosts.PostId"
        int UserId FK "mstUsers.UserId"
        nvarchar CommentText "NVARCHAR(2000)"
        bit IsActive "DEFAULT 1"
        bit IsDeleted "DEFAULT 0"
        datetime2 CreatedOn
        int CreatedBy
        datetime2 UpdatedOn
        int UpdatedBy
    }

    tblEmailOtps {
        int OtpId PK "IDENTITY(1,1)"
        varchar Email "VARCHAR(250)"
        varchar OtpCode "VARCHAR(6)"
        datetime2 ExpirationTime
        bit IsUsed "DEFAULT 0"
        bit IsActive "DEFAULT 1"
        bit IsDeleted "DEFAULT 0"
        datetime2 CreatedOn
        int CreatedBy
        datetime2 UpdatedOn
        int UpdatedBy
    }
```

---

## 4. Master API Inventory

| HTTP Method | Route | Controller | Controller Action | Request Source | DTO / Payload Type | Service Method | Store Method | Stored Procedure | Response Type |
|---|---|---|---|---|---|---|---|---|---|
| `POST` | `/api/User/register` | `UserController` | `RegisterUser` | Body | `RegisterUserRequestDto` | `IUserService.RegisterUserAsync` | `IUserStore.RegisterUserAsync` | `uspRegisterUser` | `bool` |
| `POST` | `/api/User/login` | `UserController` | `LoginUser` | Body | `LoginRequestDto` | `IUserService.LoginUserAsync` | `IUserStore.LoginUserAsync` | `uspLoginUser` | `LoginResponseDto` |
| `POST` | `/api/User/send-otp` | `UserController` | `SendOtp` | Query | `string email` | `IUserService.SendOtpAsync` | `IUserStore.SaveEmailOtpAsync` | `uspSaveEmailOtp` | `{ message: string }` |
| `POST` | `/api/User/verify-otp` | `UserController` | `VerifyOtp` | Body | `VerifyEmailOtpRequestDto` | `IUserService.VerifyOtpAsync` | `IUserStore.VerifyEmailOtpAsync` | `uspVerifyEmailOtp` | `bool` |
| `POST` | `/api/User/resend-otp` | `UserController` | `ResendOtp` | Query | `string email` | `IUserService.ResendOtpAsync` | `IUserStore.SaveEmailOtpAsync` | `uspSaveEmailOtp` | `{ message: string }` |
| `GET` | `/api/User/{profileUserGuid}/profile` | `UserController` | `GetUserProfile` | Route+Query | `profileUserGuid, currentUserGuid` | `IUserService.GetUserProfileAsync` | `IUserStore.GetUserProfileAsync` | `uspGetUserProfile`, `uspGetUserProfilePosts` | `UserProfileDto` |
| `POST` | `/api/User/follow` | `UserController` | `FollowUser` | Body | `FollowUserRequestDto` | `IUserService.FollowUserAsync` | `IUserStore.FollowUserAsync` | `uspFollowUser` | `bool` |
| `DELETE` | `/api/User/follow` | `UserController` | `UnfollowUser` | Query | `followerUserGuid, followingUserGuid` | `IUserService.UnfollowUserAsync` | `IUserStore.UnfollowUserAsync` | `uspUnfollowUser` | `bool` |
| `POST` | `/api/User/like/{postGuid}` | `UserController` | `LikePost` | Route+Query | `postGuid, userGuid` | `IUserService.LikePostAsync` | `IUserStore.LikePostAsync` | `uspLikePost` | `bool` |
| `DELETE` | `/api/User/like/{postGuid}` | `UserController` | `UnlikePost` | Route+Query | `postGuid, userGuid` | `IUserService.UnlikePostAsync` | `IUserStore.UnlikePostAsync` | `uspUnlikePost` | `bool` |
| `POST` | `/api/User/bookmark/{postGuid}` | `UserController` | `BookmarkPost` | Route+Query | `postGuid, userGuid` | `IUserService.BookmarkPostAsync` | `IUserStore.BookmarkPostAsync` | `uspBookmarkPost` | `bool` |
| `DELETE` | `/api/User/bookmark/{postGuid}` | `UserController` | `RemoveBookmark` | Route+Query | `postGuid, userGuid` | `IUserService.RemoveBookmarkAsync` | `IUserStore.RemoveBookmarkAsync` | `uspRemoveBookmark` | `bool` |
| `GET` | `/api/User/bookmarks` | `UserController` | `GetUserBookmarks` | Query | `userGuid` | `IUserService.GetUserBookmarksAsync` | `IUserStore.GetUserBookmarksAsync` | `uspGetUserBookmarks` | `List<RandomFeedPostDto>` |
| `POST` | `/api/User/comments` | `UserController` | `AddComment` | Body | `AddCommentRequestDto` | `IUserService.AddCommentAsync` | `IUserStore.AddCommentAsync` | `uspAddComment` | `CommentResponseDto` |
| `PUT` | `/api/User/comments/{commentGuid}` | `UserController` | `EditComment` | Route+Body | `commentGuid, EditCommentRequestDto` | `IUserService.EditCommentAsync` | `IUserStore.EditCommentAsync` | `uspEditComment` | `bool` |
| `DELETE` | `/api/User/comments/{commentGuid}` | `UserController` | `DeleteComment` | Route+Query | `commentGuid, userGuid` | `IUserService.DeleteCommentAsync` | `IUserStore.DeleteCommentAsync` | `uspDeleteComment` | `bool` |
| `GET` | `/api/Posts/random-feed` | `PostsController` | `GetRandomFeed` | Query | `currentUserGuid, categoryGuid, contentTypeGuid, page, pageSize` | `IPostService.GetRandomFeedAsync` | `IPostStore.GetRandomFeedAsync` | `uspGetRandomFeedPosts` | `List<RandomFeedPostDto>` |
| `GET` | `/api/Posts/following-feed` | `PostsController` | `GetFollowingFeed` | Query | `currentUserGuid, page, pageSize` | `IPostService.GetFollowingFeedAsync` | `IPostStore.GetFollowingFeedAsync` | `uspGetFollowingFeedPosts` | `List<RandomFeedPostDto>` |
| `GET` | `/api/Posts/search` | `PostsController` | `SearchPosts` | Query | `searchTerm, currentUserGuid, categoryGuid, contentTypeGuid` | `IPostService.SearchPostsAsync` | `IPostStore.SearchPostsAsync` | `uspSearchPosts` | `List<RandomFeedPostDto>` |
| `GET` | `/api/Posts/{postGuid}` | `PostsController` | `GetPostByGuid` | Route+Query | `postGuid, currentUserGuid` | `IPostService.GetPostByGuidAsync` | `IPostStore.GetPostByGuidAsync` | `uspGetPostByGuid` | `PostDetailDto` |
| `GET` | `/api/Posts/{postGuid}/comments` | `PostsController` | `GetCommentsByPost` | Route+Query | `postGuid, currentUserGuid` | `IPostService.GetCommentsByPostGuidAsync` | `IPostStore.GetCommentsByPostGuidAsync` | `uspGetCommentsByPostGuid` | `List<CommentResponseDto>` |
| `POST` | `/api/Posts/CreatePost` | `PostsController` | `CreatePost` | Form | `CreatePostRequestDto` | `IPostService.CreatePostAsync` | `IPostStore.CreatePostAsync` | `uspCreatePost` | `string (PostGuid)` |
| `PUT` | `/api/Posts/{postGuid}` | `PostsController` | `EditPost` | Route+Form | `postGuid, EditPostRequestDto` | `IPostService.EditPostAsync` | `IPostStore.EditPostAsync` | `uspEditPost` | `bool` |
| `PUT` | `/api/Posts/{postGuid}/state` | `PostsController` | `UpdatePostState` | Route+Body | `postGuid, UpdatePostStateRequestDto` | `IPostService.UpdatePostStateAsync` | `IPostStore.UpdatePostStateAsync` | `uspUpdatePostState` | `bool` |
| `GET` | `/api/Categories` | `CategoryController` | `GetAllCategories` | None | None | `ICategoryService.GetAllCategoriesAsync` | `ICategoryStore.GetAllCategoriesAsync` | `uspGetAllCategories` | `List<CategoryResponseDto>` |
| `POST` | `/api/Categories` | `CategoryController` | `AddCategory` | Body | `CreateCategoryRequestDto` | `ICategoryService.AddCategoryAsync` | `ICategoryStore.AddCategoryAsync` | `uspAddCategory` | `CategoryResponseDto` |
| `GET` | `/api/ContentTypes` | `ContentTypeController` | `GetAllContentTypes` | None | None | `IContentTypeService.GetAllContentTypesAsync` | `IContentTypeStore.GetAllContentTypesAsync` | `uspGetAllContentTypes` | `List<ContentTypeResponseDto>` |
| `POST` | `/api/ContentTypes` | `ContentTypeController` | `AddContentType` | Body | `CreateContentTypeRequestDto` | `IContentTypeService.AddContentTypeAsync` | `IContentTypeStore.AddContentTypeAsync` | `uspAddContentType` | `ContentTypeResponseDto` |
| `GET` | `/api/Admin/posts` | `AdminController` | `GetAllPosts` | None | None | `IAdminService.GetAllPostsAsync` | `IAdminStore.GetAllPostsAsync` | `uspAdminGetAllPosts` | `List<AdminPostDto>` |
| `GET` | `/api/Admin/users` | `AdminController` | `GetAllUsers` | None | None | `IAdminService.GetAllUsersAsync` | `IAdminStore.GetAllUsersAsync` | `uspAdminGetAllUsers` | `List<AdminUserDto>` |
| `PUT` | `/api/Admin/posts/{postGuid}/remove` | `AdminController` | `RemovePost` | Route | `postGuid` | `IAdminService.RemovePostAsync` | `IAdminStore.RemovePostAsync` | `uspAdminRemovePost` | `bool` |
| `PUT` | `/api/Admin/posts/{postGuid}/restore` | `AdminController` | `RestorePost` | Route | `postGuid` | `IAdminService.RestorePostAsync` | `IAdminStore.RestorePostAsync` | `uspAdminRestorePost` | `bool` |
| `PUT` | `/api/Admin/users/{userGuid}/deactivate` | `AdminController` | `DeactivateUser` | Route | `userGuid` | `IAdminService.DeactivateUserAsync` | `IAdminStore.DeactivateUserAsync` | `uspAdminDeactivateUser` | `bool` |
| `PUT` | `/api/Admin/users/{userGuid}/reactivate` | `AdminController` | `ReactivateUser` | Route | `userGuid` | `IAdminService.ReactivateUserAsync` | `IAdminStore.ReactivateUserAsync` | `uspAdminReactivateUser` | `bool` |

---

## 5. The Standard 12-Step Data Lifecycle

Every operation executed in WriteSphere traverses this standard execution pipeline:

```text
Step 1:  [React UI Element]        User clicks button, types text, or loads a page.
Step 2:  [React Event Handler]     onClick / onSubmit invokes an asynchronous event function.
Step 3:  [Frontend Service]        The event handler calls a service function (e.g. postService.ts).
Step 4:  [HTTP REST Call]          fetch() issues an HTTP request (GET/POST/PUT/DELETE) with JSON or FormData.
Step 5:  [ASP.NET Controller]      The Controller receives and validates route/query/body parameters.
Step 6:  [Business Service]        The Service executes business logic, file storage, or domain rules.
Step 7:  [Data Access Store]       The Store opens a SqlConnection, binds SqlParameters, and executes SqlCommand.
Step 8:  [SQL Stored Procedure]    MSSQL executes the Stored Procedure (joins, updates, inserts, filters).
Step 9:  [Result Reader & Mapping] Store reads SqlDataReader rows and maps them into C# DTO objects.
Step 10: [HTTP JSON Response]      Controller wraps the result in an ActionResult and returns JSON to the browser.
Step 11: [Promise Resolution]      Frontend service receives response, checks res.ok, and resolves typed data.
Step 12: [React State & Render]    setState() updates component state, causing React to re-render the DOM.
```

---

## 6. Feature-by-Feature Deep Walkthroughs

### 1. Feature: Email OTP Dispatch (Send & Resend OTP)
- **QUICK VIEW**: User clicks "Send OTP" $\to$ `LoginPage.tsx` / `RegisterPage.tsx` $\to$ `authService.sendOtp()` $\to$ `POST /api/User/send-otp` $\to$ `UserController.SendOtp()` $\to$ `UserService.SendOtpAsync()` $\to$ `UserStore.SaveEmailOtpAsync()` $\to$ `uspSaveEmailOtp` $\to$ `tblEmailOtps` $\to$ Returns `{ message: "OTP sent successfully" }` $\to$ State `otpSent = true` $\to$ OTP input renders.
- **DEEP DIVE**:
  - UI Element: `<OtpButton type="button" onClick={handleSendOtp}>Send OTP</OtpButton>`
  - Handler: `handleSendOtp()` in `LoginPage.tsx` / `RegisterPage.tsx`.
  - State: `email`, `otpSent`, `timer`, `loading`.
  - Backend Controller: `UserController.SendOtp([FromQuery] string email)`
  - Service: `UserService.SendOtpAsync(email)` generates 6 random digits, calls `UserStore.SaveEmailOtpAsync` (expires in 10 minutes), formats HTML email, and calls `EmailService.SendEmailAsync`.
  - SP: `uspSaveEmailOtp` inserts record into `tblEmailOtps`.

### 2. Feature: User Registration
- **QUICK VIEW**: User fills signup form $\to$ `RegisterPage.tsx` $\to$ `authService.register()` $\to$ `POST /api/User/register` $\to$ `UserController.RegisterUser()` $\to$ `UserService.RegisterUserAsync()` $\to$ `UserStore.RegisterUserAsync()` $\to$ `uspRegisterUser` $\to$ `mstUsers` $\to$ Returns `true` $\to$ Navigates to `/login`.
- **DEEP DIVE**:
  - Controller: `UserController.RegisterUser([FromBody] RegisterUserRequestDto request)`
  - Logic: Validates OTP via `VerifyEmailOtpAsync`, computes SHA256 password hash, invokes `uspRegisterUser`.
  - SP: `uspRegisterUser` validates email uniqueness, creates `UserGuid`, and inserts into `mstUsers` with `IsAdmin = 0`.

### 3. Feature: User Login & Admin Determination
- **QUICK VIEW**: User enters credentials + OTP $\to$ `LoginPage.tsx` $\to$ `authService.login()` $\to$ `POST /api/User/login` $\to$ `UserController.LoginUser()` $\to$ `UserService.LoginUserAsync()` $\to$ `UserStore.LoginUserAsync()` $\to$ `uspLoginUser` $\to$ `mstUsers` $\to$ Returns `LoginResponseDto` $\to$ Saves to `localStorage` $\to$ Redirects to `/` or `/admin`.
- **DEEP DIVE**:
  - Verifies OTP, checks user credentials against SHA256 hash.
  - Admin Email Check: Compares `email.ToLower()` against configured `AdminEmail` from `appsettings.json`. If matched, assigns `IsAdmin = true`.
  - Frontend: Saves `{ userGuid, name, email, isAdmin }` in `localStorage` under key `"writesphereUser"` and dispatches `authChange` event.

### 4. Feature: User Logout
- **QUICK VIEW**: User clicks "Logout" $\to$ `Navbar.tsx` $\to$ `authService.logout()` $\to$ `localStorage.removeItem('writesphereUser')` $\to$ Dispatches `authChange` $\to$ Redirects to `/login`.
- **DEEP DIVE**: Stateless client session clearance. Reverts Navbar and redirects guest to login page.

### 5. Feature: Random Feed (Explore Tab)
- **QUICK VIEW**: User visits Home $\to$ `HomePage.tsx` $\to$ `postService.getRandomFeed()` $\to$ `GET /api/Posts/random-feed` $\to$ `PostsController.GetRandomFeed()` $\to$ `PostService.GetRandomFeedAsync()` $\to$ `PostStore.GetRandomFeedAsync()` $\to$ `uspGetRandomFeedPosts` $\to$ Joins `tblPosts`, `tblPostContent`, `tblReactions`, `tblBookmarks` $\to$ Returns `List<RandomFeedPostDto>` $\to$ State `posts` updated $\to$ `<PostCard />` list renders.
- **DEEP DIVE**:
  - SP `uspGetRandomFeedPosts` joins tables and calculates `TotalLikes`, `TotalComments`, `IsLiked`, and `IsBookmarked`.
  - Enforces `WHERE pc.Visibility = 'Public' AND pc.Status = 'Published' AND p.IsDeleted = 0`.
  - Randomizes output with `ORDER BY NEWID()` and paginates using `OFFSET (@Page - 1) * @PageSize ROWS FETCH NEXT @PageSize ROWS ONLY`.

### 6. Feature: Following Feed (Following Tab)
- **QUICK VIEW**: User clicks "Following" $\to$ `HomePage.tsx` $\to$ `postService.getFollowingFeed()` $\to$ `GET /api/Posts/following-feed` $\to$ `PostsController.GetFollowingFeed()` $\to$ `PostService.GetFollowingFeedAsync()` $\to$ `PostStore.GetFollowingFeedAsync()` $\to$ `uspGetFollowingFeedPosts` $\to$ Joins `tblPosts` with `tblUserFollows` $\to$ Returns chronological posts $\to$ State `posts` updated $\to$ UI renders.
- **DEEP DIVE**:
  - Joins `tblPosts` with `tblUserFollows` where `FollowerUserId = CurrentUserId`.
  - Sorts chronologically: `ORDER BY p.CreatedOn DESC`.

### 7. Feature: Post Search
- **QUICK VIEW**: User types search query $\to$ `Navbar.tsx` $\to$ Navigates to `/?search=term` $\to$ `HomePage.tsx` $\to$ `postService.searchPosts()` $\to$ `GET /api/Posts/search` $\to$ `PostsController.SearchPosts()` $\to$ `PostService.SearchPostsAsync()` $\to$ `PostStore.SearchPostsAsync()` $\to$ `uspSearchPosts` $\to$ Full-text LIKE query $\to$ Returns matched posts $\to$ Feed renders results.
- **DEEP DIVE**:
  - Evaluates: `WHERE (p.Title LIKE '%' + @SearchTerm + '%' OR p.Subtitle LIKE '%' + @SearchTerm + '%' OR pc.Content LIKE '%' + @SearchTerm + '%')`.

### 8. Feature: Category & Content Type Filter Pills
- **QUICK VIEW**: User clicks category pill $\to$ `HomePage.tsx` $\to$ `setSelectedCategory(guid)` $\to$ `postService.getRandomFeed(categoryGuid)` $\to$ `GET /api/Posts/random-feed?categoryGuid=...` $\to$ SP filters by `CategoryGuid` $\to$ Filtered posts returned $\to$ UI updates.
- **DEEP DIVE**:
  - Categories loaded dynamically on mount via `categoryService.getAllCategories()`.
  - SP filters: `AND (@CategoryGuid IS NULL OR c.CategoryGuid = @CategoryGuid)`.

### 9. Feature: Sorting
- **Status**: Not currently implemented. Explore feed defaults to `NEWID()` (random discovery), and Following feed defaults to `CreatedOn DESC` (chronological).

### 10. Feature: Create Blog Post
- **QUICK VIEW**: User fills editor + uploads image $\to$ `CreateBlogPage.tsx` $\to$ `postService.createPost(formData)` $\to$ `POST /api/Posts/CreatePost` $\to$ `PostsController.CreatePost()` $\to$ `PostService.CreatePostAsync()` $\to$ `ImageService.SaveImageAsync()` $\to$ `PostStore.CreatePostAsync()` $\to$ `uspCreatePost` $\to$ `tblPosts` + `tblPostContent` $\to$ Returns `postGuid` $\to$ Navigates to `/post/:postGuid`.
- **DEEP DIVE**:
  - Sends `multipart/form-data`.
  - `ImageService` verifies file format/size, writes bytes to `wwwroot/uploads/{guid}_{filename}`, returns `/uploads/{guid}_{filename}`.
  - `uspCreatePost` runs atomic SQL transaction inserting `tblPosts` and `tblPostContent`.

### 11. Feature: Save Draft & Private Posts
- **QUICK VIEW**: User selects Status = 'Draft' or Visibility = 'Private' $\to$ Saved in `tblPostContent` $\to$ Hidden from public feeds $\to$ Only visible to author in `ProfilePage.tsx` under Drafts/Private tabs.
- **DEEP DIVE**:
  - Public feed queries enforce `Visibility = 'Public'` and `Status = 'Published'`.
  - Profile queries (`uspGetUserProfilePosts`) only select drafts and private posts when `profileUserGuid === currentUserGuid`.

### 12. Feature: Edit Blog Post
- **QUICK VIEW**: Author clicks "✏️ Edit" $\to$ `EditBlogPage.tsx` loads data $\to$ Author modifies fields/image $\to$ `postService.editPost(postGuid, formData)` $\to$ `PUT /api/Posts/{postGuid}` $\to$ `PostsController.EditPost()` $\to$ `PostService.EditPostAsync()` $\to$ `PostStore.EditPostAsync()` $\to$ `uspEditPost` $\to$ Updates `tblPosts` & `tblPostContent` $\to$ Navigates back to post.
- **DEEP DIVE**: Validates author ownership, optionally saves replacement cover image, updates both header and body tables in single query.

### 13. Feature: Like / Unlike a Post
- **QUICK VIEW**: User clicks ❤️ $\to$ `PostCard.tsx` / `PostDetailPage.tsx` $\to$ `userService.likePost()` / `unlikePost()` $\to$ `POST/DELETE /api/User/like/{postGuid}` $\to$ `UserController.LikePost()` / `UnlikePost()` $\to$ `UserService` $\to$ `UserStore` $\to$ `uspLikePost` / `uspUnlikePost` $\to$ `tblReactions` inserted/deleted $\to$ Returns `true` $\to$ Optimistic like counter updates.
- **DEEP DIVE**:
  - Atomic insert or delete in `tblReactions` with `ReactionType = 'Like'`.
  - Optimistic UI state updates immediately, confirmed upon HTTP 200 response.

### 14. Feature: Comments (Add, Edit, Delete)
- **QUICK VIEW**: User types comment $\to$ `PostDetailPage.tsx` $\to$ `userService.addComment()` $\to$ `POST /api/User/comments` $\to$ `UserController.AddComment()` $\to$ `UserService.AddCommentAsync()` $\to$ `UserStore.AddCommentAsync()` $\to$ `uspAddComment` $\to$ `tblComments` $\to$ Returns `CommentResponseDto` $\to$ Prepend to `comments` array $\to$ UI updates.
- **DEEP DIVE**:
  - `uspAddComment` inserts into `tblComments` and returns joined author name.
  - `uspDeleteComment` executes soft delete: `UPDATE tblComments SET IsDeleted = 1 WHERE CommentGuid = @CommentGuid AND UserId = @UserId`.

### 15. Feature: Bookmarks (Save & Saved Posts Tab)
- **QUICK VIEW**: User clicks Bookmark ribbon $\to$ `PostCard.tsx` / `PostDetailPage.tsx` $\to$ `userService.bookmarkPost()` / `removeBookmark()` $\to$ `POST/DELETE /api/User/bookmark/{postGuid}` $\to$ `UserController` $\to$ `UserStore` $\to$ `uspBookmarkPost` / `uspRemoveBookmark` $\to$ `tblBookmarks` $\to$ Returns `true` $\to$ State `isBookmarked` toggles $\to$ Post listed in Profile "Saved Posts" tab.
- **DEEP DIVE**:
  - Adds/removes mapping record in `tblBookmarks`.
  - Accessible via the "Saved Posts" tab in `ProfilePage.tsx`.

### 16. Feature: Follow / Unfollow & Follower Stats
- **QUICK VIEW**: User clicks "Follow" $\to$ `PostDetailPage.tsx` / `ProfilePage.tsx` $\to$ `userService.followUser()` / `unfollowUser()` $\to$ `POST/DELETE /api/User/follow` $\to$ `UserController` $\to$ `UserStore` $\to$ `uspFollowUser` / `uspUnfollowUser` $\to$ `tblUserFollows` $\to$ Returns `true` $\to$ Follower counter increments $\to$ Button switches to "Following".
- **DEEP DIVE**:
  - Manages junction records in `tblUserFollows`.
  - Directly powers the Following Feed selection logic.

### 17. Feature: User Profile Page
- **QUICK VIEW**: User opens Profile $\to$ `ProfilePage.tsx` $\to$ `userService.getUserProfile()` $\to$ `GET /api/User/{profileUserGuid}/profile` $\to$ `UserController.GetUserProfile()` $\to$ `UserService` $\to$ `UserStore` $\to$ `uspGetUserProfile` + `uspGetUserProfilePosts` $\to$ Returns `UserProfileDto` $\to$ State `profile` set $\to$ Header stats and tabs (Published, Drafts, Private, Saved) render.
- **DEEP DIVE**:
  - `uspGetUserProfile`: Aggregates total followers, following count, and post counts.
  - `uspGetUserProfilePosts`: Partitions user posts into Published, Drafts, Private, and Saved arrays.

### 18. Feature: Admin Moderation (Users, Posts, Master Data)
- **QUICK VIEW**: Admin opens `/admin` $\to$ `AdminRoute.tsx` checks `isAdmin` $\to$ `AdminPage.tsx` $\to$ `adminService.getAllPosts()` & `getAllUsers()` $\to$ `GET /api/Admin/posts` & `GET /api/Admin/users` $\to$ `AdminController` $\to$ `AdminStore` $\to$ `uspAdminGetAllPosts` & `uspAdminGetAllUsers` $\to$ Moderation tables render.
- **DEEP DIVE**:
  - Provides administrative post removal/restoration (`uspAdminRemovePost`, `uspAdminRestorePost`).
  - Provides user account deactivation/reactivation (`uspAdminDeactivateUser`, `uspAdminReactivateUser`).
  - Provides master data management (creating new Categories and Content Types).

### 19. Feature: Pagination
- **QUICK VIEW**: User clicks "Next" / "Page 2" $\to$ `HomePage.tsx` / `AdminPage.tsx` $\to$ `setPage(2)` $\to$ `fetchPosts()` $\to$ `GET /api/Posts/random-feed?page=2&pageSize=8` $\to$ SQL executes `OFFSET 8 ROWS FETCH NEXT 8 ROWS ONLY` $\to$ Page 2 posts render.
- **DEEP DIVE**:
  - Standardized `PAGE_SIZE = 8` across feeds and admin tables.

### 20. Feature: Login-Required Modal
- **QUICK VIEW**: Unauthenticated user clicks Like, Bookmark, Follow, or Write $\to$ `LoginRequiredModal.tsx` opens $\to$ User clicks "Log In" $\to$ Navigates to `/login`.
- **DEEP DIVE**: Intercepts unauthenticated engagement actions gracefully without full page transitions.

---

## 7. Visual Flow Diagrams (All Core Workflows)

### Login Flow
```mermaid
sequenceDiagram
    autonumber
    actor User
    participant LP as LoginPage.tsx
    participant AS as authService.ts
    participant UC as UserController.cs
    participant US as UserService.cs
    participant UST as UserStore.cs
    participant DB as SQL Server (uspLoginUser)

    User->>LP: Types Email, Password, OTP & clicks "Log In"
    LP->>AS: login({ email, password, otpCode })
    AS->>UC: POST /api/User/login (LoginRequestDto)
    UC->>US: LoginUserAsync(request)
    US->>UST: VerifyEmailOtpAsync(email, otp)
    UST->>DB: uspVerifyEmailOtp
    DB-->>UST: Valid (1)
    US->>US: Compute SHA256(password)
    US->>UST: LoginUserAsync(email, passwordHash)
    UST->>DB: uspLoginUser(@Email, @PasswordHash)
    DB-->>UST: SqlDataReader (UserGuid, Name, Email, IsAdmin)
    UST-->>US: User DTO
    US->>US: Check if Email == AdminEmail (appsettings.json)
    US-->>UC: LoginResponseDto
    UC-->>AS: HTTP 200 JSON
    AS-->>LP: Resolved User Object
    LP->>LP: localStorage.setItem('writesphereUser', JSON.stringify(user))
    LP->>LP: window.dispatchEvent(new Event('authChange'))
    LP->>User: navigate(user.isAdmin ? '/admin' : '/')
```

### Like / Unlike Flow
```mermaid
sequenceDiagram
    autonumber
    actor User
    participant PC as PostCard / PostDetail
    participant UServ as userService.ts
    participant UC as UserController.cs
    participant UST as UserStore.cs
    participant DB as SQL Server (tblReactions)

    User->>PC: Clicks ❤️ icon
    alt Liking Post
        PC->>UServ: likePost(postGuid, userGuid)
        UServ->>UC: POST /api/User/like/{postGuid}?userGuid=...
        UC->>UST: LikePostAsync(postGuid, userGuid)
        UST->>DB: uspLikePost (@PostGuid, @UserGuid)
        DB->>DB: INSERT INTO tblReactions (UserId, PostId, 'Like')
    else Unliking Post
        PC->>UServ: unlikePost(postGuid, userGuid)
        UServ->>UC: DELETE /api/User/like/{postGuid}?userGuid=...
        UC->>UST: UnlikePostAsync(postGuid, userGuid)
        UST->>DB: uspUnlikePost (@PostGuid, @UserGuid)
        DB->>DB: DELETE FROM tblReactions WHERE UserId = @UserId AND PostId = @PostId
    end
    DB-->>UST: 1 Row Affected
    UST-->>UC: true
    UC-->>PC: HTTP 200 true
    PC->>User: Optimistic like state confirmed
```

---

## 8. React Routing & Page Navigation

| Route | Component | Purpose | Permissions |
|---|---|---|---|
| `/` | `HomePage.tsx` | Content discovery: Explore feed, Following feed, Category pills, Search. | Public |
| `/login` | `LoginPage.tsx` | User login with Email, Password, and 6-digit Email OTP. | Public (Guests) |
| `/register` | `RegisterPage.tsx` | Account signup with Email OTP verification. | Public (Guests) |
| `/post/:postGuid` | `PostDetailPage.tsx` | Full article reader with likes, comments, bookmarks, and author follow. | Public (Drafts/Private: Author only) |
| `/create-blog` | `CreateBlogPage.tsx` | Blog authoring editor with cover image file upload and draft controls. | Authenticated Users |
| `/edit-blog/:postGuid` | `EditBlogPage.tsx` | Blog editor for existing articles (author ownership enforced). | Author Only |
| `/profile` | `ProfilePage.tsx` | Logged-in user's profile showing personal stats, Drafts, Private, and Saved posts. | Authenticated Users |
| `/profile/:userGuid` | `ProfilePage.tsx` | Author profile view showing published articles and follower stats. | Public |
| `/admin` | `AdminPage.tsx` (wrapped by `AdminRoute.tsx`) | Moderation dashboard for user accounts, post removal, and master data. | Admin Only (`isAdmin: true`) |
| `*` | Redirects to `/` | Fallback route for undefined paths. | Public |

---

## 9. React File-by-File Analysis

- **`Frontend/src/main.tsx`**: React entry point; boots application inside `#root`.
- **`Frontend/src/App.tsx`**: Configures `<BrowserRouter>`, sets up persistent `<Navbar />`, defines route paths, and standardizes max width layout.
- **`Frontend/src/components/Navbar.tsx`**: Top navigation header containing search input, navigation links, and login/profile/logout buttons.
- **`Frontend/src/components/PostCard.tsx`**: Reusable article card displaying cover image, category badge, author metadata, like/bookmark toggles, status badges, and an author edit button.
- **`Frontend/src/components/LoginRequiredModal.tsx`**: Modal dialog prompting guests to sign in when clicking restricted actions.
- **`Frontend/src/components/AdminRoute.tsx`**: Route guard checking `localStorage` for `isAdmin: true`.
- **`Frontend/src/pages/HomePage.tsx`**: Discovery hub featuring Explore and Following feeds, category pills, search query handling, and pagination.
- **`Frontend/src/pages/PostDetailPage.tsx`**: Full article reader with hero cover image, Markdown body, social action bar, and threaded comments.
- **`Frontend/src/pages/CreateBlogPage.tsx` & `EditBlogPage.tsx`**: Rich blog creation and editing forms supporting cover image uploads, category selection, and draft/visibility toggles.
- **`Frontend/src/pages/ProfilePage.tsx`**: Author dashboard displaying follower/following stats and partitioned tabs for Published, Drafts, Private, and Saved posts.
- **`Frontend/src/pages/AdminPage.tsx`**: System moderation center with tables for posts, users, and master data management.

---

## 10. React Component Hierarchy Tree

```text
App (BrowserRouter)
│
├── Navbar
│   ├── Logo ("WriteSphere")
│   ├── Search Input Form
│   ├── Navigation Links ("✍️ Write", "🛡️ Admin", "👤 Hi, Name")
│   └── Auth Buttons ("Log In", "Get Started", "Logout")
│
├── MainContent (Router Outlet)
│   ├── Route: "/" ──> HomePage (Tabs, FilterPills, PostCard Grid, Pagination)
│   ├── Route: "/post/:postGuid" ──> PostDetailPage (HeroImage, ArticleBody, Comments)
│   ├── Route: "/create-blog" ──> CreateBlogPage (ImageUpload, MetadataInputs, Editor)
│   ├── Route: "/edit-blog/:postGuid" ──> EditBlogPage (Pre-filled Editor)
│   ├── Route: "/profile/:userGuid?" ──> ProfilePage (HeaderStats, TabbedPostGrid)
│   ├── Route: "/admin" ──> AdminRoute ──> AdminPage (ModerationTables, MasterData)
│   ├── Route: "/login" ──> LoginPage
│   └── Route: "/register" ──> RegisterPage
│
└── LoginRequiredModal (Conditional Popup)
```

---

## 11. State Management & React Hooks

| Component | State Variable | Type | Purpose | Trigger for Change |
|---|---|---|---|---|
| `Navbar.tsx` | `currentUser` | `LoggedInUser \| null` | Controls user greeting, Admin link, and Logout display. | Initialized from `localStorage`; updated by `authChange` event. |
| `Navbar.tsx` | `searchQuery` | `string` | Tracks typed search term in the navbar. | User typing in search input. |
| `HomePage.tsx` | `posts` | `Post[]` | Array of articles rendered in feed. | API resolution from `fetchPosts()`. |
| `HomePage.tsx` | `activeTab` | `'explore' \| 'following'` | Toggles between Random and Following feeds. | Clicking feed tabs. |
| `HomePage.tsx` | `selectedCategory` | `string \| null` | Category GUID filter. | Clicking category filter pills. |
| `HomePage.tsx` | `page` | `number` | Active pagination page. | User clicking pagination controls. |
| `PostDetailPage.tsx` | `post` | `PostDetail \| null` | Full article data. | Fetched on mount via `getPostByGuid`. |
| `PostDetailPage.tsx` | `isLiked` | `boolean` | Tracks if viewer has liked the article. | Like toggle click & API response. |
| `PostDetailPage.tsx` | `likesCount` | `number` | Article like count. | Increments/decrements on like toggle. |
| `PostDetailPage.tsx` | `isBookmarked` | `boolean` | Tracks if viewer saved the post. | Bookmark toggle click & API response. |
| `PostDetailPage.tsx` | `isFollowing` | `boolean` | Tracks if viewer follows the author. | Follow toggle click & API response. |
| `PostDetailPage.tsx` | `comments` | `Comment[]` | Array of comments on article. | Fetched on mount; prepended on addition. |
| `ProfilePage.tsx` | `profile` | `UserProfile \| null` | Stats and partitioned post lists. | Fetched on mount via `getUserProfile`. |
| `ProfilePage.tsx` | `activeTab` | `'published' \| 'drafts' \| 'private' \| 'saved'` | Selects visible post partition. | User clicking profile tabs. |
| `AdminPage.tsx` | `posts` | `AdminPost[]` | Platform posts list. | Fetched on mount via `getAllPosts`. |
| `AdminPage.tsx` | `users` | `AdminUser[]` | Platform users list. | Fetched on mount via `getAllUsers`. |
| `AdminPage.tsx` | `filter` | `'all' \| 'active' \| 'removed'` | Moderation status filter. | User clicking filter buttons. |

---

## 12. UI Layout, Styling & Image Sizing Rules

### Styling Paradigm: Styled Components
WriteSphere uses **`styled-components`** for scoped CSS-in-JS styling without class name collisions.

### Layout Patterns
- **Centered Shell (`App.tsx`)**: `max-width: 1200px; margin: 0 auto; padding: 2rem 1.5rem;`
- **Sticky Navigation (`Navbar.tsx`)**: `position: sticky; top: 0; z-index: 1000; background: #ffffff;`
- **Responsive Grid (`HomePage.tsx`)**: `display: grid; grid-template-columns: repeat(auto-fill, minmax(340px, 1fr)); gap: 2rem;`

### Rigid Image Sizing Specifications
1. **Feed & Profile Card Cover Images (`PostCard.tsx`)**:
   - Container: `width: 100%; height: 200px; overflow: hidden; background-color: #f1f5f9;`
   - Image element: `width: 100%; height: 100%; object-fit: cover; display: block;`
   - Prevents layout shift and crops proportionally to fill the card header.
2. **Post Detail Hero Image (`PostDetailPage.tsx`)**:
   - Element: `width: 100%; max-height: 480px; object-fit: cover; border-radius: 12px; margin-bottom: 2rem;`
3. **User Avatar Circles (`Navbar.tsx`, `ProfilePage.tsx`)**:
   - Element: `width: 96px; height: 96px; border-radius: 50%;` (navbar uses `36px` $\times$ `36px`).

---

## 13. Metadata Pipeline & DTO Mapping

### End-to-End Metadata Journey

```text
SQL Tables (tblPosts, tblPostContent, mstUsers, mstCategories, tblReactions, tblComments)
   ↓
Stored Procedure (uspGetRandomFeedPosts calculates TotalLikes, TotalComments, IsLiked, IsBookmarked)
   ↓
Store Layer (PostStore.cs maps SqlDataReader columns into C# RandomFeedPostDto)
   ↓
ASP.NET Controller (Returns Ok(List<RandomFeedPostDto>))
   ↓
TypeScript Interface (Frontend/src/types/Post.ts defines Post interface)
   ↓
React Component (PostCard.tsx extracts properties and renders styled badges)
   ↓
Screen Display (Formatted dates, authors, categories, and interactive counters)
```

---

## 14. Error Handling & Security Architecture

1. **Global Exception Handling**:
   - `GlobalExceptionHandler.cs` captures unhandled backend exceptions and returns standardized HTTP 500 JSON payloads.
2. **Validation Errors**:
   - Controller actions validate model state and return HTTP 400 Bad Request with field-specific errors.
3. **Database Authorization Boundaries**:
   - Stored procedures like `uspGetPostByGuid` and `uspGetUserProfilePosts` restrict Draft and Private post access strictly to the author at the SQL query level:
     ```sql
     WHERE p.PostGuid = @PostGuid AND ( (pc.Visibility = 'Public' AND pc.Status = 'Published') OR p.AuthorId = @CurrentUserId )
     ```
4. **Client-Side Exception Handling**:
   - Services check `res.ok` and throw descriptive errors. Components catch exceptions and present user-facing error banners.

---

## 15. Authentication & LocalStorage Mechanics

- **Key Name**: `"writesphereUser"` in `localStorage`.
- **Payload**:
  ```json
  {
    "userGuid": "E3B0C44298FC1C149AFBF4C8996FB924",
    "name": "Archana",
    "email": "archana@gmail.com",
    "isAdmin": true
  }
  ```
- **Lifecycle**:
  - Written on login in `LoginPage.tsx`.
  - Read across the app to verify auth state and determine admin privileges.
  - Cleared on logout in `Navbar.tsx`.
  - Syncs across components and browser tabs via custom `window.dispatchEvent(new Event('authChange'))`.

---

## 16. Complete Feature Matrix Table

| Feature | React Page | React Function | Frontend Service | API Endpoint | Controller Method | Service Method | Store Method | Stored Procedure | Tables Affected |
|---|---|---|---|---|---|---|---|---|---|
| **Send OTP** | `LoginPage.tsx` / `RegisterPage.tsx` | `handleSendOtp` | `authService.sendOtp` | `POST /api/User/send-otp` | `UserController.SendOtp` | `UserService.SendOtpAsync` | `UserStore.SaveEmailOtpAsync` | `uspSaveEmailOtp` | `tblEmailOtps` |
| **Register** | `RegisterPage.tsx` | `handleRegister` | `authService.register` | `POST /api/User/register` | `UserController.RegisterUser` | `UserService.RegisterUserAsync` | `UserStore.RegisterUserAsync` | `uspRegisterUser` | `mstUsers`, `tblEmailOtps` |
| **Login** | `LoginPage.tsx` | `handleLogin` | `authService.login` | `POST /api/User/login` | `UserController.LoginUser` | `UserService.LoginUserAsync` | `UserStore.LoginUserAsync` | `uspLoginUser` | `mstUsers`, `tblEmailOtps` |
| **Logout** | `Navbar.tsx` | `handleLogout` | `authService.logout` | None (Client-side) | None | None | None | None | None |
| **Explore Feed** | `HomePage.tsx` | `fetchPosts` | `postService.getRandomFeed` | `GET /api/Posts/random-feed` | `PostsController.GetRandomFeed` | `PostService.GetRandomFeedAsync` | `PostStore.GetRandomFeedAsync` | `uspGetRandomFeedPosts` | `tblPosts`, `tblPostContent`, `mstUsers`, `tblReactions`, `tblBookmarks` |
| **Following Feed** | `HomePage.tsx` | `fetchPosts` | `postService.getFollowingFeed` | `GET /api/Posts/following-feed` | `PostsController.GetFollowingFeed` | `PostService.GetFollowingFeedAsync` | `PostStore.GetFollowingFeedAsync` | `uspGetFollowingFeedPosts` | `tblPosts`, `tblPostContent`, `tblUserFollows` |
| **Search** | `HomePage.tsx` | `fetchPosts` | `postService.searchPosts` | `GET /api/Posts/search` | `PostsController.SearchPosts` | `PostService.SearchPostsAsync` | `PostStore.SearchPostsAsync` | `uspSearchPosts` | `tblPosts`, `tblPostContent` |
| **Post Detail** | `PostDetailPage.tsx` | `loadPost` | `postService.getPostByGuid` | `GET /api/Posts/{postGuid}` | `PostsController.GetPostByGuid` | `PostService.GetPostByGuidAsync` | `PostStore.GetPostByGuidAsync` | `uspGetPostByGuid` | `tblPosts`, `tblPostContent`, `mstUsers` |
| **Create Post** | `CreateBlogPage.tsx` | `handlePublish` | `postService.createPost` | `POST /api/Posts/CreatePost` | `PostsController.CreatePost` | `PostService.CreatePostAsync` | `PostStore.CreatePostAsync` | `uspCreatePost` | `tblPosts`, `tblPostContent` |
| **Edit Post** | `EditBlogPage.tsx` | `handleSubmit` | `postService.editPost` | `PUT /api/Posts/{postGuid}` | `PostsController.EditPost` | `PostService.EditPostAsync` | `PostStore.EditPostAsync` | `uspEditPost` | `tblPosts`, `tblPostContent` |
| **Update State** | `EditBlogPage.tsx` | `handleStateChange` | `postService.updatePostState` | `PUT /api/Posts/{postGuid}/state` | `PostsController.UpdatePostState` | `PostService.UpdatePostStateAsync` | `PostStore.UpdatePostStateAsync` | `uspUpdatePostState` | `tblPostContent` |
| **Like Post** | `PostCard.tsx` / `PostDetailPage.tsx` | `handleLikeToggle` | `userService.likePost` | `POST /api/User/like/{guid}` | `UserController.LikePost` | `UserService.LikePostAsync` | `UserStore.LikePostAsync` | `uspLikePost` | `tblReactions` |
| **Unlike Post** | `PostCard.tsx` / `PostDetailPage.tsx` | `handleLikeToggle` | `userService.unlikePost` | `DELETE /api/User/like/{guid}` | `UserController.UnlikePost` | `UserService.UnlikePostAsync` | `UserStore.UnlikePostAsync` | `uspUnlikePost` | `tblReactions` |
| **Add Comment** | `PostDetailPage.tsx` | `handleAddComment` | `userService.addComment` | `POST /api/User/comments` | `UserController.AddComment` | `UserService.AddCommentAsync` | `UserStore.AddCommentAsync` | `uspAddComment` | `tblComments` |
| **Edit Comment** | `PostDetailPage.tsx` | `handleEditComment` | `userService.editComment` | `PUT /api/User/comments/{guid}` | `UserController.EditComment` | `UserService.EditCommentAsync` | `UserStore.EditCommentAsync` | `uspEditComment` | `tblComments` |
| **Delete Comment** | `PostDetailPage.tsx` | `handleDeleteComment` | `userService.deleteComment` | `DELETE /api/User/comments/{guid}` | `UserController.DeleteComment` | `UserService.DeleteCommentAsync` | `UserStore.DeleteCommentAsync` | `uspDeleteComment` | `tblComments` |
| **Bookmark** | `PostCard.tsx` / `PostDetailPage.tsx` | `handleBookmarkToggle` | `userService.bookmarkPost` | `POST /api/User/bookmark/{guid}` | `UserController.BookmarkPost` | `UserService.BookmarkPostAsync` | `UserStore.BookmarkPostAsync` | `uspBookmarkPost` | `tblBookmarks` |
| **Remove Bookmark** | `PostCard.tsx` / `PostDetailPage.tsx` | `handleBookmarkToggle` | `userService.removeBookmark` | `DELETE /api/User/bookmark/{guid}` | `UserController.RemoveBookmark` | `UserService.RemoveBookmarkAsync` | `UserStore.RemoveBookmarkAsync` | `uspRemoveBookmark` | `tblBookmarks` |
| **Follow User** | `ProfilePage.tsx` / `PostDetailPage.tsx` | `handleFollowToggle` | `userService.followUser` | `POST /api/User/follow` | `UserController.FollowUser` | `UserService.FollowUserAsync` | `UserStore.FollowUserAsync` | `uspFollowUser` | `tblUserFollows` |
| **Unfollow User** | `ProfilePage.tsx` / `PostDetailPage.tsx` | `handleFollowToggle` | `userService.unfollowUser` | `DELETE /api/User/follow` | `UserController.UnfollowUser` | `UserService.UnfollowUserAsync` | `UserStore.UnfollowUserAsync` | `uspUnfollowUser` | `tblUserFollows` |
| **View Profile** | `ProfilePage.tsx` | `loadProfile` | `userService.getUserProfile` | `GET /api/User/{guid}/profile` | `UserController.GetUserProfile` | `UserService.GetUserProfileAsync` | `UserStore.GetUserProfileAsync` | `uspGetUserProfile`, `uspGetUserProfilePosts` | `mstUsers`, `tblPosts`, `tblBookmarks`, `tblUserFollows` |
| **Admin Posts** | `AdminPage.tsx` | `loadPosts` | `adminService.getAllPosts` | `GET /api/Admin/posts` | `AdminController.GetAllPosts` | `AdminService.GetAllPostsAsync` | `AdminStore.GetAllPostsAsync` | `uspAdminGetAllPosts` | `tblPosts`, `tblPostContent`, `mstUsers` |
| **Admin Users** | `AdminPage.tsx` | `loadUsers` | `adminService.getAllUsers` | `GET /api/Admin/users` | `AdminController.GetAllUsers` | `AdminService.GetAllUsersAsync` | `AdminStore.GetAllUsersAsync` | `uspAdminGetAllUsers` | `mstUsers`, `tblPosts` |
| **Remove Post** | `AdminPage.tsx` | `handleRemovePost` | `adminService.removePost` | `PUT /api/Admin/posts/{guid}/remove` | `AdminController.RemovePost` | `AdminService.RemovePostAsync` | `AdminStore.RemovePostAsync` | `uspAdminRemovePost` | `tblPostContent` |
| **Restore Post** | `AdminPage.tsx` | `handleRestorePost` | `adminService.restorePost` | `PUT /api/Admin/posts/{guid}/restore` | `AdminController.RestorePost` | `AdminService.RestorePostAsync` | `AdminStore.RestorePostAsync` | `uspAdminRestorePost` | `tblPostContent` |
| **Deactivate User** | `AdminPage.tsx` | `handleDeactivate` | `adminService.deactivateUser` | `PUT /api/Admin/users/{guid}/deactivate` | `AdminController.DeactivateUser` | `AdminService.DeactivateUserAsync` | `AdminStore.DeactivateUserAsync` | `uspAdminDeactivateUser` | `mstUsers` |
| **Reactivate User** | `AdminPage.tsx` | `handleReactivate` | `adminService.reactivateUser` | `PUT /api/Admin/users/{guid}/reactivate` | `AdminController.ReactivateUser` | `AdminService.ReactivateUserAsync` | `AdminStore.ReactivateUserAsync` | `uspAdminReactivateUser` | `mstUsers` |

---

## 17. Architectural Tradeoffs & Alternative Approaches

| Architectural Area | Current Approach in WriteSphere | Alternative Approach | Tradeoffs & Rationale |
|---|---|---|---|
| **Data Access** | ADO.NET + Stored Procedures | Entity Framework Core (ORM) | Stored procedures offer granular execution plan control and strict database-level security. EF Core provides quicker rapid prototyping but can suffer from sub-optimal generated SQL on multi-table joins. |
| **Architecture Pattern** | Controller $\to$ Service $\to$ Store | Clean Architecture with MediatR (CQRS) | Current 3-tier layering avoids excessive abstraction layers while keeping presentation, business rules, and SQL operations strictly isolated. |
| **Client State** | `localStorage` + React `useState` / Custom Events | Redux Toolkit or Zustand | Zero-dependency approach keeps bundle size minimal and avoids complex reducer boilerplate for a blog application. |
| **Deletion Policy** | Soft Delete (`IsDeleted = 1`, `Status = 'Removed'`) | Hard Deletes (`DELETE FROM ...`) | Soft deleting maintains referential integrity, supports audit trails, and allows seamless administrative restoration of removed posts and users. |

---

## 18. Developer Cheat Sheet: "Who is Responsible for What?"

| Desired Change | Exact Files / Procedures to Modify |
|---|---|
| **1. Change Login button styling / colors** | `Frontend/src/pages/LoginPage.tsx` $\to$ `<SubmitButton>` Styled Component. |
| **2. Change Login API route or parameters** | `Frontend/src/services/authService.ts`, `WriteSphere.Api/Controllers/UserController.cs`, `WriteSphere.Common/DTOs/LoginRequestDto.cs`. |
| **3. Change Login password hashing algorithm** | `WriteSphere.Services/Implementation/UserService.cs` $\to$ `LoginUserAsync()`. |
| **4. Change Login SQL validation logic** | `WriteSphere.sql` $\to$ `uspLoginUser`. |
| **5. Change Feed card cover image dimensions** | `Frontend/src/components/PostCard.tsx` $\to$ `CardImageContainer` & `CardImage`. |
| **6. Change Feed pagination batch size (e.g. 8 to 12)** | `Frontend/src/pages/HomePage.tsx` (`PAGE_SIZE = 12`) and `WriteSphere.Api/Controllers/PostsController.cs`. |
| **7. Change Random Feed SQL ordering / selection** | `WriteSphere.sql` $\to$ `uspGetRandomFeedPosts`. |
| **8. Change Following Feed selection rules** | `WriteSphere.sql` $\to$ `uspGetFollowingFeedPosts`. |
| **9. Change Search columns (e.g. search author name)** | `WriteSphere.sql` $\to$ `uspSearchPosts` (add `OR u.Name LIKE '%' + @SearchTerm + '%'`). |
| **10. Change Admin email address** | `WriteSphere.Api/appsettings.json` $\to$ `"AdminEmail": "admin@domain.com"`. |
| **11. Change Admin moderation table layout** | `Frontend/src/pages/AdminPage.tsx` $\to$ `TableContainer`, `Table`, `FilterButtonsContainer`. |
| **12. Change Admin post removal behavior** | `WriteSphere.sql` $\to$ `uspAdminRemovePost` and `WriteSphere.Store/Implementation/AdminStore.cs`. |
| **13. Change Post cover image upload folder** | `WriteSphere.Services/Implementation/ImageService.cs` $\to$ `SaveImageAsync()`. |
| **14. Change Allowed cover image extensions / size limit** | `WriteSphere.Services/Implementation/ImageService.cs` $\to$ `SaveImageAsync()` validation checks. |
| **15. Change Post creation database transaction** | `WriteSphere.sql` $\to$ `uspCreatePost`. |
| **16. Change Post editing permission rules** | `WriteSphere.Services/Implementation/PostService.cs` $\to$ `EditPostAsync()`. |
| **17. Change Post status values (e.g. add 'Archived')** | `WriteSphere.sql` (check constraints on `tblPostContent`), `WriteSphere.Common/DTOs/UpdatePostStateRequestDto.cs`, `Frontend/src/pages/EditBlogPage.tsx`. |
| **18. Change Like button icon and animation** | `Frontend/src/components/PostCard.tsx` & `Frontend/src/pages/PostDetailPage.tsx` $\to$ `<LikeButton>`. |
| **19. Change Like database storage** | `WriteSphere.sql` $\to$ `uspLikePost` / `uspUnlikePost`. |
| **20. Change Comment character limit (e.g. 2000 chars)** | `WriteSphere.sql` (`tblComments.CommentText`), `WriteSphere.Common/DTOs/AddCommentRequestDto.cs`, `Frontend/src/pages/PostDetailPage.tsx`. |
| **21. Change Comment soft-delete vs hard-delete** | `WriteSphere.sql` $\to$ `uspDeleteComment`. |
| **22. Change Bookmark ribbon icon or colors** | `Frontend/src/components/PostCard.tsx` & `Frontend/src/pages/PostDetailPage.tsx` $\to$ `<BookmarkButton>`. |
| **23. Change Bookmark database storage** | `WriteSphere.sql` $\to$ `uspBookmarkPost` / `uspRemoveBookmark`. |
| **24. Change Saved Posts list query** | `WriteSphere.sql` $\to$ `uspGetUserProfilePosts` / `uspGetUserBookmarks`. |
| **25. Change Follow button text and toggle state** | `Frontend/src/pages/ProfilePage.tsx` & `Frontend/src/pages/PostDetailPage.tsx` $\to$ `<FollowButton>`. |
| **26. Change Social Graph follow queries** | `WriteSphere.sql` $\to$ `uspFollowUser` / `uspUnfollowUser`. |
| **27. Change Profile header statistics display** | `Frontend/src/pages/ProfilePage.tsx` $\to$ `StatsContainer`, `StatItem`. |
| **28. Change Profile posts partitioning (Drafts/Private)** | `WriteSphere.sql` $\to$ `uspGetUserProfilePosts` & `WriteSphere.Store/Implementation/UserStore.cs`. |
| **29. Change Email OTP expiration time (e.g. 10m to 15m)** | `WriteSphere.Services/Implementation/UserService.cs` $\to$ `DateTime.UtcNow.AddMinutes(15)`. |
| **30. Change Email SMTP sender credentials** | `WriteSphere.Api/appsettings.json` $\to$ `"SmtpSettings"`. |
| **31. Change Navbar brand logo and links** | `Frontend/src/components/Navbar.tsx` $\to$ `<Logo>` and `<NavLinks>`. |
| **32. Change Unauthenticated user modal dialog text** | `Frontend/src/components/LoginRequiredModal.tsx`. |
| **33. Change Category filter pill styling** | `Frontend/src/pages/HomePage.tsx` $\to$ `<FilterPill>`. |
| **34. Change Global font family and background colors** | `Frontend/src/index.css` & `Frontend/src/App.tsx`. |
| **35. Change Database connection string** | `WriteSphere.Api/appsettings.json` $\to$ `"ConnectionStrings": { "DefaultConnection": "..." }`. |

---

## 19. Beginner's Full-Stack Glossary

- **DTO (Data Transfer Object)**: A lightweight C# class containing only properties (no business logic) designed specifically to carry data between the client, API controllers, and database stores.
- **Component**: An independent, reusable piece of React UI (e.g. `Navbar.tsx`, `PostCard.tsx`) that renders HTML elements based on input properties and local state.
- **Props**: Inputs passed downwards from a parent component to a child component (e.g. `<PostCard post={p} />`).
- **State (`useState`)**: Data held inside a React component that triggers a DOM re-render whenever modified via its setter function.
- **`useEffect`**: A React hook used to execute asynchronous side effects (such as fetching data from the backend API) when a component mounts or when specific dependencies change.
- **Controller**: An ASP.NET Core class responsible for handling network routing, reading HTTP request headers/bodies, and returning HTTP responses (`200 OK`, `400 BadRequest`, `500 ServerError`).
- **Dependency Injection (DI)**: A design pattern where required classes (e.g. `IPostService`, `IUserStore`) are automatically instantiated and supplied to constructors by ASP.NET Core's runtime container configured in `Program.cs`.
- **Store**: The Data Access Layer class responsible for executing raw ADO.NET SQL commands against Microsoft SQL Server.
- **Stored Procedure**: A pre-compiled set of SQL statements stored directly inside the SQL database engine executed via `SqlCommand`.
- **`SqlDataReader`**: A fast, forward-only stream reader used in ADO.NET to read tabular rows returned by a SQL query.
- **Junction Table**: A database table (e.g. `tblBookmarks`, `tblReactions`, `tblUserFollows`) used to model Many-to-Many (N:N) relationships between two entities.
- **Soft Delete**: Setting an `IsDeleted = 1` or `Status = 'Removed'` flag rather than permanently wiping data from disk, allowing audit trails and recovery.
- **CORS (Cross-Origin Resource Sharing)**: Security headers configured in `Program.cs` that allow the browser on `http://localhost:5173` (Frontend) to issue HTTP requests to `http://localhost:5252` (Backend API).

---

## 20. End-to-End Single-Request Trace (From Click to SQL & Back)

Here is the exhaustive, step-by-step trace of a single user action: **User clicks Like (❤️) on an article.**

```text
Step 1:  [Browser Click Event]
         The user clicks the Heart icon <LikeButton onClick={handleLikeToggle}> on PostDetailPage.tsx.

Step 2:  [React Event Handler]
         handleLikeToggle(e) in PostDetailPage.tsx executes.
         - Reads user from localStorage.getItem('writesphereUser').
         - Evaluates isLiked (currently false).
         - Performs optimistic update: setIsLiked(true); setLikesCount(c => c + 1);

Step 3:  [Frontend Service Dispatch]
         handleLikeToggle calls userService.likePost(postGuid, user.userGuid).

Step 4:  [HTTP Network Request]
         The browser executes fetch():
         POST http://localhost:5252/api/User/like/3A8F9C12...78?userGuid=E3B0C442...924
         Headers: Content-Type: application/json

Step 5:  [ASP.NET Core Routing & Model Binding]
         Kestrel web server routes the request to UserController.cs:
         [HttpPost("like/{postGuid}")]
         public async Task<IActionResult> LikePost([FromRoute] string postGuid, [FromQuery] string userGuid)

Step 6:  [Business Service Layer]
         UserController calls _userService.LikePostAsync(postGuid, userGuid).
         UserService validates that postGuid and userGuid are non-empty 32-character strings.

Step 7:  [Data Access Store Layer]
         UserService calls _userStore.LikePostAsync(postGuid, userGuid).
         UserStore creates:
         using var connection = new SqlConnection(_connectionString);
         using var command = new SqlCommand("uspLikePost", connection);
         command.CommandType = CommandType.StoredProcedure;
         command.Parameters.Add(new SqlParameter("@PostGuid", SqlDbType.VarChar, 32) { Value = postGuid });
         command.Parameters.Add(new SqlParameter("@UserGuid", SqlDbType.VarChar, 32) { Value = userGuid });

Step 8:  [Database Execution]
         await connection.OpenAsync();
         await command.ExecuteNonQueryAsync();
         SQL Server executes uspLikePost:
         - Resolves @PostId = PostId FROM tblPosts WHERE PostGuid = @PostGuid
         - Resolves @UserId = UserId FROM mstUsers WHERE UserGuid = @UserGuid
         - Evaluates:
           IF NOT EXISTS (SELECT 1 FROM tblReactions WHERE UserId = @UserId AND PostId = @PostId AND IsDeleted = 0)
           BEGIN
               INSERT INTO tblReactions (UserId, PostId, ReactionType, IsActive, IsDeleted, CreatedOn, CreatedBy, UpdatedOn, UpdatedBy)
               VALUES (@UserId, @PostId, 'Like', 1, 0, GETDATE(), @UserId, GETDATE(), @UserId);
           END

Step 9:  [SQL Result & Return Path]
         SQL Server inserts 1 row into tblReactions and returns (1 row affected).
         UserStore completes and returns true to UserService.
         UserService returns true to UserController.

Step 10: [HTTP JSON Serialization]
         UserController returns Ok(true), producing HTTP response:
         Status: 200 OK
         Content-Type: application/json
         Body: true

Step 11: [Frontend Promise Resolution]
         userService.likePost receives HTTP 200, parses res.json(), and resolves true.

Step 12: [DOM Confirmation]
         PostDetailPage.tsx confirms success. The Heart icon remains filled crimson red, and the incremented like counter remains persisted on screen.
```
