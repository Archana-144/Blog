create database WriteSphere;
Go

use WriteSphere;
Go

select db_name() as CurrentDatabase;

create table mstUsers(
UserId int primary key identity(1,1),
UserGuid Varchar(32) not null unique,
Name Varchar(100) not null,
Email Varchar(250) not null ,

CreatedOn datetime2 not null default getdate(),
CreatedBy INT not null ,

UpdatedOn datetime2 not null default getdate(),
UpdatedBy INT not null,
IsActive bit not null default 1,
IsDeleted bit not null default 0


);

--unique non clustered index on UserGuid
Create unique nonclustered index IX_mst_Users_Email
On mstUsers(Email);

insert into mstUsers(UserGuid, Name, Email, CreatedBy, UpdatedBy, IsActive, IsDeleted)
values(Upper(replace(convert(varchar(36), newid()),'-','')),'Archana','archana@gmail.com',1,1,1,0),
(Upper(replace(convert(varchar(36), newid()),'-','')),'Teju','teju@gmail.com',1,1,1,0),
(Upper(replace(convert(varchar(36), newid()),'-','')),'Ithin','ithin@gmail.com',1,1,1,0),
(upper(Replace(convert(varchar(36), newid()),'-','')),'Radha','radha@gmail.com',1,1,1,0),
(upper(replace(convert(varchar(36),newid()),'-','')),'Yathish','yathish@gmail.com',1,1,1,0);

select * from mstUsers;

create table mstCategories(
CategoryId int primary key identity(1,1),
CategoryGuid Varchar(32) not null unique,
CategoryName Varchar(100) not null,
 CreatedOn datetime2 not null default getdate(),
 CreatedBy int not null,
 UpdatedOn datetime2 not null default getdate(),
 UpdatedBy int not null,
IsActive bit not null default 1,
IsDeleted bit not null default 0
);

insert into mstCategories(CategoryGuid, CategoryName, CreatedBy, UpdatedBy, IsActive, IsDeleted)
values(Upper(replace(convert(varchar(36),newid()),'-','')),'Technology',1,1,1,0),
(upper(replace(convert(varchar(36),newid()),'-','')),'Programming',1,1,1,0),
(upper(replace(convert(varchar(36),newid()),'-','')),'Travel',1,1,1,0),
(
    UPPER(REPLACE(CONVERT(VARCHAR(36), NEWID()), '-', '')),
    'Lifestyle',
    1,
    1,
    1,
    0
),
(
    UPPER(REPLACE(CONVERT(VARCHAR(36), NEWID()), '-', '')),
    'Education',
    1,
    1,
    1,
    0
),( upper(replace(convert(varchar(36),newid()),'-','')),'Health',1,1,1,0),
(upper(replace(convert(varchar(36),newid()),'-','')),'Food',1,1,1,0),
(upper(replace(convert(varchar(36),newid()),'-','')),'Sports',1,1,1,0),
(upper(replace(convert(varchar(36),newid()),'-','')),'Entertainment',1,1,1,0),
(upper(replace(convert(varchar(36),newid()),'-','')),'Business',1,1,1,0),
(upper(replace(convert(varchar(36),newid()),'-','')),'Finance',1,1,1,0),
(upper(replace(convert(varchar(36),newid()),'-','')),'Science',1,1,1,0),
(upper(replace(convert(varchar(36),newid()),'-','')),'Politics',1,1,1,0),
(upper(replace(convert(varchar(36),newid()),'-','')),'Art',1,1,1,0),
(upper(replace(convert(varchar(36),newid()),'-','')),'History',1,1,1,0),
(upper(replace(convert(varchar(36),newid()),'-','')),'Culture',1,1,1,0),
(upper(replace(convert(varchar(36),newid()),'-','')),'Religion',1,1,1,0),
(upper(replace(convert(varchar(36),newid()),'-','')),'Philosophy',1,1,1,0),
(upper(replace(convert(varchar(36),newid()),'-','')),'Psychology',1,1,1,0)
;

CREATE TABLE mstContentTypes
(
    ContentTypeId      INT IDENTITY(1,1) PRIMARY KEY,
    ContentTypeGuid    VARCHAR(32) NOT NULL UNIQUE,
    ContentTypeName    VARCHAR(100) NOT NULL UNIQUE,
   CreatedBy          INT NOT NULL,
    CreatedOn          DATETIME2 NOT NULL DEFAULT GETDATE(),
    UpdatedBy          INT NOT NULL,
    UpdatedOn          DATETIME2 NOT NULL DEFAULT GETDATE(),
    IsActive           BIT NOT NULL DEFAULT 1,
    IsDeleted          BIT NOT NULL DEFAULT 0
);

insert into mstContentTypes(
ContentTypeGuid,
ContentTypeName,
CreatedBy,

UpdatedBy,

IsActive,
IsDeleted)
Values
(
Upper(replace(convert( varchar(36),newid()),'-','')),'Article',1,1,1,0),
(upper(replace(convert(varchar(36),newid()),'-','')),'Tutorial',1,1,1,0),
(upper(replace (convert(varchar(36),newid()),'-','')),'Guide',1,1,1,0),

(upper(replace (convert(varchar(36),newid()),'-','')),'Review',1,1,1,0),
(upper(replace (convert(varchar(36),newid()),'-','')),'Story',1,1,1,0),
(upper(replace (convert(varchar(36),newid()),'-','')),'Interview',1,1,1,0),
(upper(replace (convert(varchar(36),newid()),'-','')),'CaseStudy',1,1,1,0),
(upper(replace (convert(varchar(36),newid()),'-','')),'Experience',1,1,1,0),
(upper(replace (convert(varchar(36),newid()),'-','')),'News',1,1,1,0);

select * from mstContentTypes;

create table mstAbusiveWords
(
AbusiveWordId INT IDENTITY(1,1) PRIMARY KEY,
AbusiveWordGuid VARCHAR(32) NOT NULL UNIQUE,
AbusiveWord VARCHAR(100) NOT NULL UNIQUE,


CreatedOn DATETIME2 NOT NULL DEFAULT GETDATE(),
CreatedBy INT NOT NULL,
UpdatedOn DATETIME2 NOT NULL DEFAULT GETDATE(),
UpdatedBy INT NOT NULL,
IsActive BIT NOT NULL DEFAULT 1,
IsDeleted BIT NOT NULL DEFAULT 0
);

insert into mstAbusiveWords(
AbusiveWordGuid,
AbusiveWord,
CreatedBy,

UpdatedBy,

IsActive,
IsDeleted)
values
(
Upper(replace(convert(varchar(36),newid()),'-','')),'abuse',1,1,1,0),
(upper(replace(convert(varchar(36),newid()),'-','')),'insult',1,1,1,0),
(upper(replace(convert(varchar(36),newid()),'-','')),'offensive',1,1,1,0),
(upper(replace(convert(varchar(36),newid()),'-','')),'curse',1,1,1,0),
(upper(replace(convert(varchar(36),newid()),'-','')),'fool',1,1,1,0),
(upper(replace(convert(varchar(36),newid()),'-','')),'idiot',1,1,1,0),
(upper(replace(convert(varchar(36),newid()),'-','')),'stupid',1,1,1,0),
(upper(replace(convert(varchar(36),newid()),'-','')),'dumb',1,1,1,0),
(upper(replace(convert(varchar(36),newid()),'-','')),'moron',1,1,1,0),
(upper(replace(convert(varchar(36),newid()),'-','')),'loser',1,1,1,0),
(upper(replace(convert(varchar(36),newid()),'-','')),'jerk',1,1,1,0),
(upper(replace(convert(varchar(36),newid()),'-','')),'bastard',1,1,1,0),
(upper(replace(convert(varchar(36),newid()),'-','')),'scumbag',1,1,1,0);

ALTER TABLE mstUsers
ADD CONSTRAINT DF_mstUsers_UserGuid
DEFAULT UPPER(REPLACE(CONVERT(VARCHAR(36), NEWID()), '-', ''))
FOR UserGuid;
GO


ALTER TABLE mstCategories
ADD CONSTRAINT DF_mstCategories_CategoryGuid
DEFAULT UPPER(REPLACE(CONVERT(VARCHAR(36), NEWID()), '-', ''))
FOR CategoryGuid;
GO

ALTER TABLE mstContentTypes
ADD CONSTRAINT DF_mstContentTypes_ContentTypeGuid
DEFAULT UPPER(REPLACE(CONVERT(VARCHAR(36), NEWID()), '-', ''))
FOR ContentTypeGuid;
GO

ALTER TABLE mstAbusiveWords
ADD CONSTRAINT DF_mstAbusiveWords_AbusiveWordGuid
DEFAULT UPPER(REPLACE(CONVERT(VARCHAR(36), NEWID()), '-', ''))
FOR AbusiveWordGuid;
GO

insert into mstUsers(
 Name, Email, CreatedBy, UpdatedBy, IsActive, IsDeleted)
values ('Madhu','madhu@gmail.com',1,1,1,0);

select * from mstUsers;

create table tblPosts(
PostId INT IDENTITY(1,1) PRIMARY KEY,
PostGuid VARCHAR(32) NOT NULL UNIQUE Default UPPER(REPLACE(CONVERT(VARCHAR(36), NEWID()), '-', '')),
AuthorId INT NOT NULL,
CategoryId INT NOT NULL,
ContentTypeId INT NOT NULL,
Title VARCHAR(250) NOT NULL,
Subtitle VARCHAR(300) NULL,

CreatedOn DATETIME2 NOT NULL DEFAULT GETDATE(),
CreatedBy INT NOT NULL,
UpdatedOn DATETIME2 NOT NULL DEFAULT GETDATE(),
UpdatedBy INT NOT NULL,

IsActive BIT NOT NULL DEFAULT 1,
isDeleted BIT NOT NULL DEFAULT 0,

CONSTRAINT FK_mstPosts_AuthorId FOREIGN KEY (AuthorId) REFERENCES mstUsers(UserId),
ConSTRAINT FK_mstPosts_CategoryId FOREIGN KEY (CategoryId) REFERENCES mstCategories(CategoryId),
ConSTRAINT FK_mstPosts_ContentTypeId FOREIGN KEY (ContentTypeId) REFERENCES mstContentTypes(ContentTypeId)
);

insert into tblPosts(AuthorId, CategoryId, ContentTypeId, Title, Subtitle, CreatedBy, UpdatedBy)
Values(1, 1, 1, 'The Future of Technology: Trends to Watch in 2024', 'Exploring the latest advancements and innovations shaping the tech landscape.', 1, 1),
(2, 2, 2, 'Mastering Python: A Comprehensive Guide for Beginners', 'Learn Python programming from scratch with practical examples and exercises.', 1, 1),
(3, 3, 3, 'Top Travel Destinations for Adventure Seekers', 'Discover thrilling travel spots that offer unique experiences for adventure enthusiasts.', 1, 1),
(4, 4, 4, 'Healthy Lifestyle Tips for a Balanced Life', 'Incorporate simple habits into your daily routine to improve overall well-being.', 1, 1),
(5, 5, 5, 'The Importance of Education in the Digital Age', 'Understanding how technology is transforming education and learning methods.', 1, 1);

SELECT
    p.PostId,
    u.Name AS AuthorName,
    c.CategoryName,
    ct.ContentTypeName,
    p.Title,
    p.Subtitle,
    p.CreatedBy,
    p.CreatedOn,
    p.UpdatedBy,
    p.UpdatedOn
FROM tblPosts p
INNER JOIN mstUsers u
    ON p.AuthorId = u.UserId
INNER JOIN mstCategories c
    ON p.CategoryId = c.CategoryId
INNER JOIN mstContentTypes ct
    ON p.ContentTypeId = ct.ContentTypeId
ORDER BY p.PostId;

create table  tblPostContent(
   PostContentId INT IDENTITY(1,1) PRIMARY KEY,
   PostContentGuid VARCHAR(32) NOT NULL UNIQUE Default UPPER(REPLACE(CONVERT(VARCHAR(36), NEWID()), '-', '')),
   PostId INT NOT NULL,

   Content NVarchar(max) NOT NULL,
   ImageUrl Varchar(1000) NULL,

   Visibility Varchar(50) NOT NULL,
   Status Varchar(50) NOT NULL,

   CreatedOn DATETIME2 NOT NULL DEFAULT GETDATE(),
   CreatedBy INT NOT NULL,
   UpdatedOn DATETIME2 NOT NULL DEFAULT GETDATE(),
   UpdatedBy INT NOT NULL,

   IsActive BIT NOT NULL DEFAULT 1,
   IsDeleted BIT NOT NULL DEFAULT 0,

   Constraint FK_tblPostContent_PostId FOREIGN KEY (PostId) REFERENCES tblPosts(PostId),
   Constraint CK_tblPostContent_Visibility CHECK (Visibility IN ('Public', 'Private')),
   Constraint CK_tblPostContent_Status CHECK (Status IN ('Draft', 'Published', 'Removed'))
   );
   
ALTER TABLE tblPostContent
ADD CONSTRAINT UQ_tblPostContent_PostId UNIQUE (PostId);

   INSERT INTO tblPostContent
(
    PostId,
    Content,
    ImageUrl,
    Visibility,
    Status,
    CreatedBy,
    UpdatedBy
)
VALUES
(
    1,
    N'Spring Boot is a popular Java framework used to build web applications and REST APIs. It simplifies configuration and helps developers create applications quickly.',
    NULL,
    'Public',
    'Published',
    1,
    1
),
(
    2,
    N'Java is a widely used programming language. In this post, we explore the fundamentals of Java including variables, data types, methods, classes, and object-oriented programming.',
    NULL,
    'Public',
    'Published',
    2,
    2
),
(
    3,
    N'Building good study habits can improve learning and productivity. Setting clear goals, creating a study schedule, taking breaks, and reviewing regularly can make studying more effective.',
    NULL,
    'Public',
    'Published',
    3,
    3
);

create Table tblComments(
    CommentId INT IDENTITY(1,1) PRIMARY KEY,
    CommentGuid VARCHAR(32) NOT NULL UNIQUE Default UPPER(REPLACE(CONVERT(VARCHAR(36), NEWID()), '-', '')),
    PostId INT NOT NULL,
    UserId INT NOT NULL,
    CommentText NVARCHAR(MAX) NOT NULL,
    CreatedOn DATETIME2 NOT NULL DEFAULT GETDATE(),
    CreatedBy INT NOT NULL,
    UpdatedOn DATETIME2 NOT NULL DEFAULT GETDATE(),
    UpdatedBy INT NOT NULL,
    IsActive BIT NOT NULL DEFAULT 1,
    IsDeleted BIT NOT NULL DEFAULT 0,
    CONSTRAINT FK_tblComments_PostId FOREIGN KEY (PostId) REFERENCES tblPosts(PostId),
    CONSTRAINT FK_tblComments_UserId FOREIGN KEY (UserId) REFERENCES mstUsers(UserId)
);


create table tblReactions(
    ReactionId INT IDENTITY(1,1) PRIMARY KEY,
    ReactionGuid VARCHAR(32) NOT NULL UNIQUE
   Default UPPER(REPLACE(CONVERT(VARCHAR(36), NEWID()), '-', '')),
    PostId INT NOT NULL,
    UserId INT NOT NULL,
    ReactionType VARCHAR(50) NOT NULL,
    CreatedOn DATETIME2 NOT NULL DEFAULT GETDATE(),
    CreatedBy INT NOT NULL,
    UpdatedOn DATETIME2 NOT NULL DEFAULT GETDATE(),
    UpdatedBy INT NOT NULL,
    IsActive BIT NOT NULL DEFAULT 1,
    IsDeleted BIT NOT NULL DEFAULT 0,
    CONSTRAINT FK_tblPostReactions_PostId FOREIGN KEY (PostId) REFERENCES tblPosts(PostId),
    CONSTRAINT FK_tblPostReactions_UserId FOREIGN KEY (UserId) REFERENCES mstUsers(UserId),
    CONSTRAINT CK_tblPostReactions_ReactionType CHECK (ReactionType IN ('Like', 'Dislike')),
    Constraint UQ_tblPostReactions_PostId_UserId UNIQUE (PostId, UserId)
);

 Create table tblBookmarks(
   BookmarkId INT IDENTITY(1,1) PRIMARY KEY,
    BookmarkGuid VARCHAR(32) NOT NULL UNIQUE
   Default UPPER(REPLACE(CONVERT(VARCHAR(36), NEWID()), '-', '')),
    PostId INT NOT NULL,
    UserId INT NOT NULL,
    CreatedOn DATETIME2 NOT NULL DEFAULT GETDATE(),
    CreatedBy INT NOT NULL,
    UpdatedOn DATETIME2 NOT NULL DEFAULT GETDATE(),
    UpdatedBy INT NOT NULL,
    IsActive BIT NOT NULL DEFAULT 1,
    IsDeleted BIT NOT NULL DEFAULT 0,
    CONSTRAINT FK_tblBookmarks_PostId FOREIGN KEY (PostId) REFERENCES tblPosts(PostId),
    CONSTRAINT FK_tblBookmarks_UserId FOREIGN KEY (UserId) REFERENCES mstUsers(UserId),
    Constraint UQ_tblBookmarks_PostId_UserId UNIQUE (PostId, UserId));

    create table tblUserFollows(
    FollowId INT IDENTITY(1,1) PRIMARY KEY,
    FollowGuid VARCHAR(32) NOT NULL UNIQUE Default UPPER(REPLACE(CONVERT(VARCHAR(36), NEWID()), '-', '')),
    FollowerUserId INT NOT NULL,
    FollowingUserId INT NOT NULL,

    CreatedOn DATETIME2 NOT NULL DEFAULT GETDATE(),
    CreatedBy INT NOT NULL,
    UpdatedOn DATETIME2 NOT NULL DEFAULT GETDATE(),
    UpdatedBy INT NOT NULL,
    IsActive BIT NOT NULL DEFAULT 1,
    IsDeleted BIT NOT NULL DEFAULT 0,

    CONSTRAINT FK_tblUserFollows_FollowerUserId FOREIGN KEY (FollowerUserId) REFERENCES mstUsers(UserId),
    ConSTRAINT FK_tblUserFollows_FollowingUserId FOREIGN KEY (FollowingUserId) REFERENCES mstUsers(UserId),
    ConSTRAINT UQ_tblUserFollows_FollowerUserId_FollowingUserId UNIQUE (FollowerUserId, FollowingUserId)
    );

    insert into mstUsers(Name, Email, CreatedBy, UpdatedBy, IsActive, IsDeleted)
    Values('Admin','admin@writesphere.com',1,1,1,0);

    Alter procedure uspGetUserByEmail
    @Email Varchar(250)
    As 
    Begin 
      Select 
       UserId,
        UserGuid,
        Name,
        Email,
        CreatedOn,
        CreatedBy,
        UpdatedOn,
        UpdatedBy,
        IsActive,
        IsDeleted
        from mstUsers
      where Email=@Email
      and IsActive =1
      and IsDeleted = 0;
      end

      create procedure uspDoesUserExist
      @Email Varchar(250)
      As
      Begin
       if exists(
       Select 1
       from mstUsers
       where Email=@Email

   and IsActive=1
   and IsDeleted=0
   )
   select 1;
   else
   select 0;
   end


   Alter PROCEDURE uspCreateUser
  
    @Name VARCHAR(100),
    @Email VARCHAR(250),
    @CreatedOn DATETIME2,
    @CreatedBy INT,
    @UpdatedOn DATETIME2,
    @UpdatedBy INT,
    @IsActive BIT,
    @IsDeleted BIT
AS
BEGIN
    INSERT INTO mstUsers
    (
      
        Name,
        Email,
        CreatedOn,
        CreatedBy,
        UpdatedOn,
        UpdatedBy,
        IsActive,
        IsDeleted
    )
    VALUES
    (
     
        @Name,
        @Email,
        @CreatedOn,
        @CreatedBy,
        @UpdatedOn,
        @UpdatedBy,
        @IsActive,
        @IsDeleted
    );
END
      
      Alter procedure uspGetAllUsers

    As 
    Begin
     Select
     UserGuid,
     Name,
     Email
     from mstUsers
     where IsActive =1
     And IsDeleted = 0;
     End


    alter procedure uspGetAllAdminPosts
    As
    Begin

    select P.PostGuid,
    P.title,
    P.Subtitle,
    U.Name as AuthorName,
    C.CategoryName,
    CT.ContentTypeName,
    PC.[content],
    PC.ImageUrl

    From tblPosts P

    Inner join mstUsers U
    On P.AuthorId=U.UserId

    Inner join mstCategories C
    On P.CategoryId = C.CategoryId

    Inner Join mstContentTypes CT
    on P.ContentTypeId = CT.ContentTypeId

    inner join tblPostContent PC
    on P.PostId = PC.PostId

   
    and PC.IsDeleted = 0
    and PC.IsActive=1
    and PC.visibility='Public'
    and PC.status='Published'
    
    where P.IsActive = 1
    and P.IsDeleted = 0;

  
    end


     ALTER PROCEDURE uspRemoveAdminPost
    @PostGuid VARCHAR(32)
AS
BEGIN
    DECLARE @PostId INT;

    SELECT @PostId = PostId
    FROM tblPosts
    WHERE PostGuid = @PostGuid
      AND IsActive = 1
      AND IsDeleted = 0;

    IF @PostId IS NULL
    BEGIN
        SELECT CAST(0 AS BIT) AS IsRemoved;
        RETURN;
    END

    UPDATE tblPosts
    SET IsActive = 0,
        IsDeleted = 0
    WHERE PostId = @PostId;

    UPDATE tblPostContent
    SET IsActive = 0,
        IsDeleted = 0,
        Status = 'Removed'
    WHERE PostId = @PostId;

    SELECT CAST(1 AS BIT) AS IsRemoved;
END

update  tblPostContent
Set
Status ='Published'


where PostContentGuid='778F96F265CA4B3795170FF8372F54BE';
select * from tblPostContent;


SELECT
    P.PostId,
    P.PostGuid,
    P.Title,
    PC.PostContentId,
    PC.Status,
    PC.Visibility
FROM tblPosts P
LEFT JOIN tblPostContent PC
    ON P.PostId = PC.PostId;

    SELECT *
FROM tblPostContent
ORDER BY PostId DESC;

INSERT INTO tblPostContent
(
    PostId,
    Content,
    ImageUrl,
    Visibility,
    Status,
    CreatedOn,
    CreatedBy,
    UpdatedOn,
    UpdatedBy,
    IsActive,
    IsDeleted
)
VALUES
(
    6,
    'ASP.NET Core Web API is a framework for building HTTP-based APIs. It allows applications to communicate using REST endpoints.',
    NULL,
    'Public',
    'Published',
    GETDATE(),
    1,
    GETDATE(),
    1,
    1,
    0
);

update tblPostContent
set 
IsAc  Status='Published'
where PostContentGuid='778F96F265CA4B3795170FF8372F54BE';

select * from tblPosts;


create procedure uspCreatePost
@AuthorGuid Varchar(32),
@Title Varchar(250),
@Subtitle Varchar(500)=Null,
@CategoryGuid VARCHAR(32),
    @ContentTypeGuid VARCHAR(32),
    @Content NVARCHAR(MAX),
    @ImageUrl VARCHAR(1000) = NULL,
    @Visibility VARCHAR(50),
    @Status VARCHAR(50)

    As
    Begin
    Set NOCOUNT ON;

    Declare @AuthorId Int;
    Declare @CategoryId int;
    Declare @ContentTypeId int;
    Declare @PostId int;

    Begin TRy
     
     Begin Transaction;

     --fins internal userid
     select @AuthorId=UserId From mstUsers
     Where  UserGuid = @AuthorGuid
     and IsActive = 1
     And IsDeleted = 0;

     --find internal categoryid
     select @CategoryId = @CategoryId
     from mstCategories
     where CategoryGuid=@CategoryGuid
     and IsActive=1
     and IsDeleted=0;
       -- Find internal ContentTypeId
        SELECT @ContentTypeId = ContentTypeId
        FROM mstContentTypes
        WHERE ContentTypeGuid = @ContentTypeGuid
          AND IsActive = 1
          AND IsDeleted = 0;

           IF @AuthorId IS NULL
            THROW 50001, 'Author does not exist.', 1;

      IF @CategoryId IS NULL
            THROW 50002, 'Category does not exist.', 1;

                  IF @ContentTypeId IS NULL
            THROW 50003, 'Content type does not exist.', 1;

  -- Create Post
        INSERT INTO tblPosts
        (
            AuthorId,
            Title,
            Subtitle,
            CategoryId,
            ContentTypeId
        )
        VALUES
        (
            @AuthorId,
            @Title,
            @Subtitle,
            @CategoryId,
            @ContentTypeId
        );

        -- Get generated PostId
        SET @PostId = SCOPE_IDENTITY();

        -- Create Post Content
        INSERT INTO tblPostContent
        (
            PostId,
            Content,
            ImageUrl,
            Visibility,
            Status,
            CreatedBy,
            UpdatedBy
        )
        VALUES
        (
            @PostId,
            @Content,
            @ImageUrl,
            @Visibility,
            @Status,
            @AuthorId,
            @AuthorId
        );

        COMMIT TRANSACTION;

    END TRY
    BEGIN CATCH

        IF @@TRANCOUNT > 0
            ROLLBACK TRANSACTION;

        THROW;

    END CATCH
END

 ALTER PROCEDURE uspCreatePost
    @AuthorGuid VARCHAR(32),
    @Title VARCHAR(250),
    @Subtitle VARCHAR(500) = NULL,
    @CategoryGuid VARCHAR(32),
    @ContentTypeGuid VARCHAR(32),
    @Content NVARCHAR(MAX),
    @ImageUrl VARCHAR(1000) = NULL,
    @Visibility VARCHAR(50),
    @Status VARCHAR(50)
AS
BEGIN
    SET NOCOUNT ON;

    DECLARE @AuthorId INT;
    DECLARE @CategoryId INT;
    DECLARE @ContentTypeId INT;
    DECLARE @PostId INT;

    BEGIN TRY

        BEGIN TRANSACTION;

        SELECT @AuthorId = UserId
        FROM mstUsers
        WHERE UserGuid = @AuthorGuid
          AND IsActive = 1
          AND IsDeleted = 0;

        SELECT @CategoryId = CategoryId
        FROM mstCategories
        WHERE CategoryGuid = @CategoryGuid
          AND IsActive = 1
          AND IsDeleted = 0;

        SELECT @ContentTypeId = ContentTypeId
        FROM mstContentTypes
        WHERE ContentTypeGuid = @ContentTypeGuid
          AND IsActive = 1
          AND IsDeleted = 0;

        IF @AuthorId IS NULL
            THROW 50001, 'Author does not exist.', 1;

        IF @CategoryId IS NULL
            THROW 50002, 'Category does not exist.', 1;

        IF @ContentTypeId IS NULL
            THROW 50003, 'Content type does not exist.', 1;

        INSERT INTO tblPosts
        (
            AuthorId,
            Title,
            Subtitle,
            CategoryId,
            ContentTypeId,
            CreatedBy,
            UpdatedBy
        )
        VALUES
        (
            @AuthorId,
            @Title,
            @Subtitle,
            @CategoryId,
            @ContentTypeId,
            @AuthorId,
            @AuthorId
        );

        SET @PostId = SCOPE_IDENTITY();

        INSERT INTO tblPostContent
        (
            PostId,
            Content,
            ImageUrl,
            Visibility,
            Status,
            CreatedBy,
            UpdatedBy
        )
        VALUES
        (
            @PostId,
            @Content,
            @ImageUrl,
            @Visibility,
            @Status,
            @AuthorId,
            @AuthorId
        );

        COMMIT TRANSACTION;

    END TRY
    BEGIN CATCH

        IF @@TRANCOUNT > 0
            ROLLBACK TRANSACTION;

        THROW;

    END CATCH
END

select * from mstContentTypes;

select * from tblPosts;
select * from tblPostContent;

delete from tblPosts
where PostId > 7;

select * from tblUserFollows;
select * from tblComments;



CREATE  PROCEDURE uspGetRandomFeed
    @CategoryGuid VARCHAR(32) = NULL,
    @ContentTypeGuid VARCHAR(32) = NULL,
    @SortBy VARCHAR(50) = 'Latest'
AS
BEGIN
    SET NOCOUNT ON;

    -- No filter selected = no posts
    IF @CategoryGuid IS NULL AND @ContentTypeGuid IS NULL
    BEGIN
        SELECT TOP 0
            P.PostGuid,
            P.Title,
            P.Subtitle,
            U.UserGuid AS AuthorGuid,
            U.Name AS AuthorName,
            C.CategoryGuid,
            C.CategoryName,
            CT.ContentTypeGuid,
            CT.ContentTypeName,
            PC.Content,
            PC.ImageUrl,
            COUNT(DISTINCT R.ReactionId) AS LikeCount,
            COUNT(DISTINCT CM.CommentId) AS CommentCount,
            P.CreatedOn
        FROM tblPosts P
        INNER JOIN mstUsers U
            ON P.AuthorId = U.UserId
        INNER JOIN mstCategories C
            ON P.CategoryId = C.CategoryId
        INNER JOIN mstContentTypes CT
            ON P.ContentTypeId = CT.ContentTypeId
        INNER JOIN tblPostContent PC
            ON P.PostId = PC.PostId
        LEFT JOIN tblReactions R
            ON P.PostId = R.PostId
            AND R.ReactionType = 'Like'
            AND R.IsActive = 1
            AND R.IsDeleted = 0
        LEFT JOIN tblComments CM
            ON P.PostId = CM.PostId
            AND CM.IsActive = 1
            AND CM.IsDeleted = 0
        WHERE 1 = 0
        GROUP BY
            P.PostGuid,
            P.Title,
            P.Subtitle,
            U.UserGuid,
            U.Name,
            C.CategoryGuid,
            C.CategoryName,
            CT.ContentTypeGuid,
            CT.ContentTypeName,
            PC.Content,
            PC.ImageUrl,
            P.CreatedOn;

        RETURN;
    END;

    SELECT
        P.PostGuid,
        P.Title,
        P.Subtitle,
        U.UserGuid AS AuthorGuid,
        U.Name AS AuthorName,
        C.CategoryGuid,
        C.CategoryName,
        CT.ContentTypeGuid,
        CT.ContentTypeName,
        PC.Content,
        PC.ImageUrl,
        COUNT(DISTINCT R.ReactionId) AS LikeCount,
        COUNT(DISTINCT CM.CommentId) AS CommentCount,
        P.CreatedOn
    FROM tblPosts P
    INNER JOIN mstUsers U
        ON P.AuthorId = U.UserId
    INNER JOIN mstCategories C
        ON P.CategoryId = C.CategoryId
    INNER JOIN mstContentTypes CT
        ON P.ContentTypeId = CT.ContentTypeId
    INNER JOIN tblPostContent PC
        ON P.PostId = PC.PostId
        AND PC.IsActive = 1
        AND PC.IsDeleted = 0
        AND PC.Visibility = 'Public'
        AND PC.Status = 'Published'
    LEFT JOIN tblReactions R
        ON P.PostId = R.PostId
        AND R.ReactionType = 'Like'
        AND R.IsActive = 1
        AND R.IsDeleted = 0
    LEFT JOIN tblComments CM
        ON P.PostId = CM.PostId
        AND CM.IsActive = 1
        AND CM.IsDeleted = 0
    WHERE P.IsActive = 1
      AND P.IsDeleted = 0
      AND (
          @CategoryGuid IS NULL
          OR C.CategoryGuid = @CategoryGuid
      )
      AND (
          @ContentTypeGuid IS NULL
          OR CT.ContentTypeGuid = @ContentTypeGuid
      )
    GROUP BY
        P.PostGuid,
        P.Title,
        P.Subtitle,
        U.UserGuid,
        U.Name,
        C.CategoryGuid,
        C.CategoryName,
        CT.ContentTypeGuid,
        CT.ContentTypeName,
        PC.Content,
        PC.ImageUrl,
        P.CreatedOn
    ORDER BY
        CASE
            WHEN @SortBy = 'MostLiked'
            THEN COUNT(DISTINCT R.ReactionId)
        END DESC,

        CASE
            WHEN @SortBy = 'MostCommented'
            THEN COUNT(DISTINCT CM.CommentId)
        END DESC,

        CASE
            WHEN @SortBy = 'Oldest'
            THEN P.CreatedOn
        END ASC,

        CASE
            WHEN @SortBy = 'Latest'
              OR @SortBy IS NULL
            THEN P.CreatedOn
        END DESC;
END

EXEC uspGetRandomFeed
    @CategoryGuid = NULL,
    @ContentTypeGuid ='12AADE3228034F4D8EA95ED823CEB46A' ,
    @SortBy = 'Latest';

    SELECT
    name,
    definition
FROM sys.check_constraints
WHERE parent_object_id = OBJECT_ID('tblUserFollows');

SELECT
    name,
    definition
FROM sys.check_constraints
WHERE parent_object_id = OBJECT_ID('tblUserFollows');



CREATE   PROCEDURE uspGetFollowingFeed
    @UserGuid VARCHAR(32),
    @CategoryGuid VARCHAR(32) = NULL,
    @ContentTypeGuid VARCHAR(32) = NULL,
    @SortBy VARCHAR(50) = 'Latest'
AS
BEGIN
    SET NOCOUNT ON;

    DECLARE @UserId INT;

    -- Get the current user's internal UserId
    SELECT @UserId = UserId
    FROM mstUsers
    WHERE UserGuid = @UserGuid;


    SELECT
        P.PostGuid,
        P.Title,
        P.Subtitle,

        U.UserGuid AS AuthorGuid,
        U.Name AS AuthorName,

        C.CategoryGuid,
        C.CategoryName,

        CT.ContentTypeGuid,
        CT.ContentTypeName,

        PC.Content,
        PC.ImageUrl,

        COUNT(DISTINCT R.ReactionId) AS LikeCount,
        COUNT(DISTINCT CM.CommentId) AS CommentCount,

        P.CreatedOn

    FROM tblPosts P

    INNER JOIN mstUsers U
        ON P.AuthorId = U.UserId

    INNER JOIN mstCategories C
        ON P.CategoryId = C.CategoryId

    INNER JOIN mstContentTypes CT
        ON P.ContentTypeId = CT.ContentTypeId

    INNER JOIN tblPostContent PC
        ON P.PostId = PC.PostId
        AND PC.IsActive = 1
        AND PC.IsDeleted = 0
        AND PC.Visibility = 'Public'
        AND PC.Status = 'Published'

    -- Only posts from users followed by the current user
    INNER JOIN tblUserFollows F
        ON F.FollowingUserId = P.AuthorId
        AND F.FollowerUserId = @UserId
        AND F.IsActive = 1
        AND F.IsDeleted = 0

    LEFT JOIN tblReactions R
        ON P.PostId = R.PostId
        AND R.ReactionType = 'Like'
        AND R.IsActive = 1
        AND R.IsDeleted = 0

    LEFT JOIN tblComments CM
        ON P.PostId = CM.PostId
        AND CM.IsActive = 1
        AND CM.IsDeleted = 0

    WHERE P.IsActive = 1
      AND P.IsDeleted = 0

      -- Category filter is optional
      AND (
          @CategoryGuid IS NULL
          OR C.CategoryGuid = @CategoryGuid
      )

      -- Content Type filter is optional
      AND (
          @ContentTypeGuid IS NULL
          OR CT.ContentTypeGuid = @ContentTypeGuid
      )

    GROUP BY
        P.PostGuid,
        P.Title,
        P.Subtitle,

        U.UserGuid,
        U.Name,

        C.CategoryGuid,
        C.CategoryName,

        CT.ContentTypeGuid,
        CT.ContentTypeName,

        PC.Content,
        PC.ImageUrl,

        P.CreatedOn

    ORDER BY

        CASE
            WHEN @SortBy = 'MostLiked'
            THEN COUNT(DISTINCT R.ReactionId)
        END DESC,

        CASE
            WHEN @SortBy = 'MostCommented'
            THEN COUNT(DISTINCT CM.CommentId)
        END DESC,

        CASE
            WHEN @SortBy = 'Oldest'
            THEN P.CreatedOn
        END ASC,

        CASE
            WHEN @SortBy = 'Latest'
              OR @SortBy IS NULL
            THEN P.CreatedOn
        END DESC;
END

select * from mstUsers;


select * from tblPosts;

select * from mstCategories;

select * from tblUserFollows;

INSERT INTO tblUserFollows
(
    FollowerUserId,
    FollowingUserId,
    CreatedBy,
    UpdatedBy,
    IsActive,
    IsDeleted
)
VALUES
(
    1,
    2,
    1,
    1,
    1,
    0
);

CREATE OR ALTER PROCEDURE uspFollowUser
    @FollowerUserGuid VARCHAR(32),
    @FollowingUserGuid VARCHAR(32)
AS
BEGIN
    SET NOCOUNT ON;

    DECLARE @FollowerUserId INT;
    DECLARE @FollowingUserId INT;

    -- Get Follower UserId
    SELECT @FollowerUserId = UserId
    FROM mstUsers
    WHERE UserGuid = @FollowerUserGuid;

    -- Get Following UserId
    SELECT @FollowingUserId = UserId
    FROM mstUsers
    WHERE UserGuid = @FollowingUserGuid;

    -- Check users exist
    IF @FollowerUserId IS NULL
        THROW 50001, 'Follower user does not exist.', 1;

    IF @FollowingUserId IS NULL
        THROW 50002, 'User to follow does not exist.', 1;

    -- Prevent self-follow
    IF @FollowerUserId = @FollowingUserId
        THROW 50003, 'You cannot follow yourself.', 1;

    -- Check if relationship already exists
    IF EXISTS
    (
        SELECT 1
        FROM tblUserFollows
        WHERE FollowerUserId = @FollowerUserId
          AND FollowingUserId = @FollowingUserId
    )
    BEGIN
        -- Already active
        IF EXISTS
        (
            SELECT 1
            FROM tblUserFollows
            WHERE FollowerUserId = @FollowerUserId
              AND FollowingUserId = @FollowingUserId
              AND IsActive = 1
              AND IsDeleted = 0
        )
        BEGIN
            THROW 50004, 'Already following this user.', 1;
        END;

        -- Previously unfollowed → reactivate
        UPDATE tblUserFollows
        SET IsActive = 1,
            IsDeleted = 0,
            UpdatedOn = GETDATE(),
            UpdatedBy = @FollowerUserId
        WHERE FollowerUserId = @FollowerUserId
          AND FollowingUserId = @FollowingUserId;

        RETURN;
    END;

    -- First-time follow
    INSERT INTO tblUserFollows
    (
        FollowerUserId,
        FollowingUserId,
        CreatedBy,
        UpdatedBy,
        IsActive,
        IsDeleted
    )
    VALUES
    (
        @FollowerUserId,
        @FollowingUserId,
        @FollowerUserId,
        @FollowerUserId,
        1,
        0
    );
END


CREATE OR ALTER PROCEDURE uspUnfollowUser
    @FollowerUserGuid VARCHAR(32),
    @FollowingUserGuid VARCHAR(32)
AS
BEGIN
    SET NOCOUNT ON;

    DECLARE @FollowerUserId INT;
    DECLARE @FollowingUserId INT;

    -- Get Follower UserId
    SELECT @FollowerUserId = UserId
    FROM mstUsers
    WHERE UserGuid = @FollowerUserGuid;

    -- Get Following UserId
    SELECT @FollowingUserId = UserId
    FROM mstUsers
    WHERE UserGuid = @FollowingUserGuid;

    -- Check users exist
    IF @FollowerUserId IS NULL
        THROW 50001, 'Follower user does not exist.', 1;

    IF @FollowingUserId IS NULL
        THROW 50002, 'User to unfollow does not exist.', 1;

    -- Prevent self-operation
    IF @FollowerUserId = @FollowingUserId
        THROW 50003, 'You cannot unfollow yourself.', 1;

    -- Check whether the follow relationship exists and is active
    IF NOT EXISTS
    (
        SELECT 1
        FROM tblUserFollows
        WHERE FollowerUserId = @FollowerUserId
          AND FollowingUserId = @FollowingUserId
          AND IsActive = 1
          AND IsDeleted = 0
    )
    BEGIN
        THROW 50004, 'You are not following this user.', 1;
    END;

    -- Soft delete the follow relationship
    UPDATE tblUserFollows
    SET IsActive = 0,
        IsDeleted = 1,
        UpdatedOn = GETDATE(),
        UpdatedBy = @FollowerUserId
    WHERE FollowerUserId = @FollowerUserId
      AND FollowingUserId = @FollowingUserId
      AND IsActive = 1
      AND IsDeleted = 0;
END

 ALTER PROCEDURE uspEditPost
    @PostGuid VARCHAR(32),
    @AuthorGuid VARCHAR(32),
    @Title VARCHAR(250),
    @Subtitle VARCHAR(500) = NULL,
    @CategoryGuid VARCHAR(32),
    @ContentTypeGuid VARCHAR(32),
    @Content NVARCHAR(MAX),
    @ImageUrl VARCHAR(1000) = NULL
AS
BEGIN
    SET NOCOUNT ON;

    DECLARE @PostId INT;
    DECLARE @AuthorId INT;
    DECLARE @CategoryId INT;
    DECLARE @ContentTypeId INT;

    -- Get AuthorId
    SELECT @AuthorId = UserId
    FROM mstUsers
    WHERE UserGuid = @AuthorGuid;

    IF @AuthorId IS NULL
        THROW 50001, 'Author does not exist.', 1;

    -- Get PostId and make sure this author owns the post
    SELECT @PostId = PostId
    FROM tblPosts
    WHERE PostGuid = @PostGuid
      AND AuthorId = @AuthorId
      AND IsActive = 1
      AND IsDeleted = 0;

    IF @PostId IS NULL
        THROW 50002, 'Post does not exist or you are not the author.', 1;

    -- Get CategoryId
    SELECT @CategoryId = CategoryId
    FROM mstCategories
    WHERE CategoryGuid = @CategoryGuid
      AND IsActive = 1
      AND IsDeleted = 0;

    IF @CategoryId IS NULL
        THROW 50003, 'Category does not exist.', 1;

    -- Get ContentTypeId
    SELECT @ContentTypeId = ContentTypeId
    FROM mstContentTypes
    WHERE ContentTypeGuid = @ContentTypeGuid
      AND IsActive = 1
      AND IsDeleted = 0;

    IF @ContentTypeId IS NULL
        THROW 50004, 'Content type does not exist.', 1;

    BEGIN TRY
        BEGIN TRANSACTION;

        -- Update Post
        UPDATE tblPosts
        SET Title = @Title,
            Subtitle = @Subtitle,
            CategoryId = @CategoryId,
            ContentTypeId = @ContentTypeId,
            UpdatedOn = GETDATE(),
            UpdatedBy = @AuthorId
        WHERE PostId = @PostId;

        -- Update Post Content
        UPDATE tblPostContent
        SET Content = @Content,
            ImageUrl = @ImageUrl,
            UpdatedOn = GETDATE(),
            UpdatedBy = @AuthorId
        WHERE PostId = @PostId
          AND IsActive = 1
          AND IsDeleted = 0;

        COMMIT TRANSACTION;
    END TRY

    BEGIN CATCH
        IF @@TRANCOUNT > 0
            ROLLBACK TRANSACTION;

        THROW;
    END CATCH
END


CREATE OR ALTER PROCEDURE uspUpdatePostState
    @PostGuid VARCHAR(32),
    @AuthorGuid VARCHAR(32),
    @Visibility VARCHAR(50),
    @Status VARCHAR(50)
AS
BEGIN
    SET NOCOUNT ON;

    DECLARE @PostId INT;
    DECLARE @AuthorId INT;
    DECLARE @CurrentStatus VARCHAR(50);

    -- Get AuthorId from AuthorGuid
    SELECT @AuthorId = UserId
    FROM mstUsers
    WHERE UserGuid = @AuthorGuid;

    IF @AuthorId IS NULL
        THROW 50001, 'Author does not exist.', 1;

    -- Get PostId and current Status
    -- Also verify that the author owns the post
    SELECT
        @PostId = P.PostId,
        @CurrentStatus = PC.Status
    FROM tblPosts P
    INNER JOIN tblPostContent PC
        ON P.PostId = PC.PostId
    WHERE P.PostGuid = @PostGuid
      AND P.AuthorId = @AuthorId
      AND P.IsActive = 1
      AND P.IsDeleted = 0
      AND PC.IsActive = 1
      AND PC.IsDeleted = 0;

    IF @PostId IS NULL
        THROW 50002, 'Post does not exist or you are not the author.', 1;

    -- Validate Visibility
    IF @Visibility NOT IN ('Public', 'Private')
        THROW 50003, 'Invalid visibility.', 1;

    -- Validate Status
    IF @Status NOT IN ('Draft', 'Published')
        THROW 50004, 'Invalid status.', 1;

    -- Published post cannot become Draft again
    IF @CurrentStatus = 'Published'
       AND @Status = 'Draft'
        THROW 50005, 'A published post cannot be changed back to draft.', 1;

    BEGIN TRY
        BEGIN TRANSACTION;

        UPDATE tblPostContent
        SET
            Visibility = @Visibility,
            Status = @Status,
            UpdatedOn = GETDATE(),
            UpdatedBy = @AuthorId
        WHERE PostId = @PostId;

        COMMIT TRANSACTION;
    END TRY

    BEGIN CATCH
        IF @@TRANCOUNT > 0
            ROLLBACK TRANSACTION;

        THROW;
    END CATCH
END

select * from tblPostContent;

CREATE OR ALTER PROCEDURE uspLikePost
    @UserGuid VARCHAR(32),
    @PostGuid VARCHAR(32)
AS
BEGIN
    SET NOCOUNT ON;

    DECLARE @UserId INT;
    DECLARE @PostId INT;

    SELECT @UserId = UserId
    FROM mstUsers
    WHERE UserGuid = @UserGuid;

    IF @UserId IS NULL
        THROW 50001, 'User does not exist.', 1;

    SELECT @PostId = PostId
    FROM tblPosts
    WHERE PostGuid = @PostGuid
      AND IsActive = 1
      AND IsDeleted = 0;

    IF @PostId IS NULL
        THROW 50002, 'Post does not exist.', 1;

    IF EXISTS
    (
        SELECT 1
        FROM tblReactions
        WHERE UserId = @UserId
          AND PostId = @PostId
          AND ReactionType = 'Like'
          AND IsActive = 1
          AND IsDeleted = 0
    )
        THROW 50003, 'Post already liked.', 1;

    IF EXISTS
    (
        SELECT 1
        FROM tblReactions
        WHERE UserId = @UserId
          AND PostId = @PostId
        AND ReactionType = 'Like'
    )
    BEGIN
        UPDATE tblReactions
        SET IsActive = 1,
            IsDeleted = 0,
            UpdatedOn = GETDATE(),
            UpdatedBy = @UserId
        WHERE UserId = @UserId
          AND PostId = @PostId
          AND ReactionType = 'Like';

        RETURN;
    END;

    INSERT INTO tblReactions
    (
        PostId,
        UserId,
        ReactionType,
        CreatedBy,
        UpdatedBy,
        IsActive,
        IsDeleted
    )
    VALUES
    (
        @PostId,
        @UserId,
        'Like',
        @UserId,
        @UserId,
        1,
        0
    );
END

CREATE OR ALTER PROCEDURE uspUnlikePost
    @UserGuid VARCHAR(32),
    @PostGuid VARCHAR(32)
AS
BEGIN
    SET NOCOUNT ON;

    DECLARE @UserId INT;
    DECLARE @PostId INT;

    SELECT @UserId = UserId
    FROM mstUsers
    WHERE UserGuid = @UserGuid;

    IF @UserId IS NULL
        THROW 50001, 'User does not exist.', 1;

    SELECT @PostId = PostId
    FROM tblPosts
    WHERE PostGuid = @PostGuid
      AND IsActive = 1
      AND IsDeleted = 0;

    IF @PostId IS NULL
        THROW 50002, 'Post does not exist.', 1;

    IF NOT EXISTS
    (
        SELECT 1
        FROM tblReactions
        WHERE UserId = @UserId
          AND PostId = @PostId
          AND ReactionType = 'Like'
          AND IsActive = 1
          AND IsDeleted = 0
    )
        THROW 50003, 'Post is not liked by this user.', 1;

    UPDATE tblReactions
    SET IsActive = 0,
        IsDeleted = 1,
        UpdatedOn = GETDATE(),
        UpdatedBy = @UserId
    WHERE UserId = @UserId
      AND PostId = @PostId
      AND ReactionType = 'Like'
      AND IsActive = 1
      AND IsDeleted = 0;
END

CREATE OR ALTER PROCEDURE uspAddComment
    @PostGuid VARCHAR(32),
    @UserGuid VARCHAR(32),
    @CommentText VARCHAR(MAX)
AS
BEGIN
    SET NOCOUNT ON;

    DECLARE @PostId INT;
    DECLARE @UserId INT;

    -- Get UserId
    SELECT @UserId = UserId
    FROM mstUsers
    WHERE UserGuid = @UserGuid
      AND IsActive = 1
      AND IsDeleted = 0;

    IF @UserId IS NULL
        THROW 50001, 'User does not exist.', 1;

    -- Get PostId
    SELECT @PostId = P.PostId
    FROM tblPosts P
    INNER JOIN tblPostContent PC
        ON P.PostId = PC.PostId
    WHERE P.PostGuid = @PostGuid
      AND P.IsActive = 1
      AND P.IsDeleted = 0
      AND PC.IsActive = 1
      AND PC.IsDeleted = 0
      AND PC.Visibility = 'Public'
      AND PC.Status = 'Published';

    IF @PostId IS NULL
        THROW 50002, 'Post does not exist or is not available for commenting.', 1;

    -- Check abusive words
    IF EXISTS
    (
        SELECT 1
        FROM mstAbusiveWords
        WHERE IsActive = 1
          AND IsDeleted = 0
          AND CHARINDEX(
                LOWER(AbusiveWord),
                LOWER(@CommentText)
              ) > 0
    )
        THROW 50003, 'Comment contains inappropriate language.', 1;

    -- Insert comment
    INSERT INTO tblComments
    (
        PostId,
        UserId,
        CommentText,
        CreatedBy,
        UpdatedBy,
        IsActive,
        IsDeleted
    )
    VALUES
    (
        @PostId,
        @UserId,
        @CommentText,
        @UserId,
        @UserId,
        1,
        0
    );
END

CREATE OR ALTER PROCEDURE uspEditComment
    @CommentGuid VARCHAR(32),
    @UserGuid VARCHAR(32),
    @CommentText VARCHAR(MAX)
AS
BEGIN
    SET NOCOUNT ON;

    DECLARE @CommentId INT;
    DECLARE @UserId INT;

    -- Get UserId
    SELECT @UserId = UserId
    FROM mstUsers
    WHERE UserGuid = @UserGuid
      AND IsActive = 1
      AND IsDeleted = 0;

    IF @UserId IS NULL
        THROW 50001, 'User does not exist.', 1;

    -- Get CommentId and verify ownership
    SELECT @CommentId = CommentId
    FROM tblComments
    WHERE CommentGuid = @CommentGuid
      AND UserId = @UserId
      AND IsActive = 1
      AND IsDeleted = 0;

    IF @CommentId IS NULL
        THROW 50002, 'Comment does not exist or you are not the owner.', 1;

    -- Check abusive words
    IF EXISTS
    (
        SELECT 1
        FROM tblAbusiveWords
        WHERE IsActive = 1
          AND IsDeleted = 0
          AND CHARINDEX(
                LOWER(AbusiveWord),
                LOWER(@CommentText)
              ) > 0
    )
        THROW 50003, 'Comment contains inappropriate language.', 1;

    -- Update comment
    UPDATE tblComments
    SET CommentText = @CommentText,
        UpdatedOn = GETDATE(),
        UpdatedBy = @UserId
    WHERE CommentId = @CommentId;
END

CREATE OR ALTER PROCEDURE uspDeleteComment
    @CommentGuid VARCHAR(32),
    @UserGuid VARCHAR(32)
AS
BEGIN
    SET NOCOUNT ON;

    DECLARE @CommentId INT;
    DECLARE @UserId INT;

    -- Get UserId
    SELECT @UserId = UserId
    FROM mstUsers
    WHERE UserGuid = @UserGuid
      AND IsActive = 1
      AND IsDeleted = 0;

    IF @UserId IS NULL
        THROW 50001, 'User does not exist.', 1;

    -- Find comment and verify ownership
    SELECT @CommentId = CommentId
    FROM tblComments
    WHERE CommentGuid = @CommentGuid
      AND UserId = @UserId
      AND IsActive = 1
      AND IsDeleted = 0;

    IF @CommentId IS NULL
        THROW 50002, 'Comment does not exist or you are not the owner.', 1;

    -- Soft delete
    UPDATE tblComments
    SET IsActive = 0,
        IsDeleted = 1,
        UpdatedOn = GETDATE(),
        UpdatedBy = @UserId
    WHERE CommentId = @CommentId;
END


CREATE OR ALTER PROCEDURE uspBookmarkPost
    @UserGuid VARCHAR(32),
    @PostGuid VARCHAR(32)
AS
BEGIN
    SET NOCOUNT ON;

    DECLARE @UserId INT;
    DECLARE @PostId INT;

    -- Get UserId
    SELECT @UserId = UserId
    FROM mstUsers
    WHERE UserGuid = @UserGuid
      AND IsActive = 1
      AND IsDeleted = 0;

    IF @UserId IS NULL
        THROW 50001, 'User does not exist.', 1;

    -- Get PostId
    SELECT @PostId = PostId
    FROM tblPosts
    WHERE PostGuid = @PostGuid
      AND IsActive = 1
      AND IsDeleted = 0;

    IF @PostId IS NULL
        THROW 50002, 'Post does not exist.', 1;

    -- Already bookmarked
    IF EXISTS
    (
        SELECT 1
        FROM tblBookmarks
        WHERE UserId = @UserId
          AND PostId = @PostId
          AND IsActive = 1
          AND IsDeleted = 0
    )
        THROW 50003, 'Post already bookmarked.', 1;

    -- Reactivate old bookmark if it exists
    IF EXISTS
    (
        SELECT 1
        FROM tblBookmarks
        WHERE UserId = @UserId
          AND PostId = @PostId
    )
    BEGIN
        UPDATE tblBookmarks
        SET IsActive = 1,
            IsDeleted = 0,
            UpdatedOn = GETDATE(),
            UpdatedBy = @UserId
        WHERE UserId = @UserId
          AND PostId = @PostId;

        RETURN;
    END;

    -- Create new bookmark
    INSERT INTO tblBookmarks
    (
        PostId,
        UserId,
        CreatedBy,
        UpdatedBy,
        IsActive,
        IsDeleted
    )
    VALUES
    (
        @PostId,
        @UserId,
        @UserId,
        @UserId,
        1,
        0
    );
END

CREATE OR ALTER PROCEDURE uspRemoveBookmark
    @UserGuid VARCHAR(32),
    @PostGuid VARCHAR(32)
AS
BEGIN
    SET NOCOUNT ON;

    DECLARE @UserId INT;
    DECLARE @PostId INT;

    -- Get UserId
    SELECT @UserId = UserId
    FROM mstUsers
    WHERE UserGuid = @UserGuid
      AND IsActive = 1
      AND IsDeleted = 0;

    IF @UserId IS NULL
        THROW 50001, 'User does not exist.', 1;

    -- Get PostId
    SELECT @PostId = PostId
    FROM tblPosts
    WHERE PostGuid = @PostGuid
      AND IsActive = 1
      AND IsDeleted = 0;

    IF @PostId IS NULL
        THROW 50002, 'Post does not exist.', 1;

    -- Check active bookmark
    IF NOT EXISTS
    (
        SELECT 1
        FROM tblBookmarks
        WHERE UserId = @UserId
          AND PostId = @PostId
          AND IsActive = 1
          AND IsDeleted = 0
    )
        THROW 50003, 'Post is not bookmarked.', 1;

    -- Soft delete bookmark
    UPDATE tblBookmarks
    SET IsActive = 0,
        IsDeleted = 1,
        UpdatedOn = GETDATE(),
        UpdatedBy = @UserId
    WHERE UserId = @UserId
      AND PostId = @PostId
      AND IsActive = 1
      AND IsDeleted = 0;
END


CREATE OR ALTER PROCEDURE uspGetUserPosts
    @UserGuid VARCHAR(32)
AS
BEGIN
    SET NOCOUNT ON;

    DECLARE @UserId INT;

    -- Get internal UserId
    SELECT @UserId = UserId
    FROM mstUsers
    WHERE UserGuid = @UserGuid
      AND IsActive = 1
      AND IsDeleted = 0;

    IF @UserId IS NULL
        THROW 50001, 'User does not exist.', 1;

    SELECT
        P.PostGuid,
        P.Title,
        P.Subtitle,

        U.UserGuid AS AuthorGuid,
        U.Name AS AuthorName,

        C.CategoryGuid,
        C.CategoryName,

        CT.ContentTypeGuid,
        CT.ContentTypeName,

        PC.Content,
        PC.ImageUrl,

        COUNT(DISTINCT R.ReactionId) AS LikeCount,
        COUNT(DISTINCT CM.CommentId) AS CommentCount,

        P.CreatedOn

    FROM tblPosts P

    INNER JOIN mstUsers U
        ON P.AuthorId = U.UserId

    INNER JOIN mstCategories C
        ON P.CategoryId = C.CategoryId

    INNER JOIN mstContentTypes CT
        ON P.ContentTypeId = CT.ContentTypeId

    INNER JOIN tblPostContent PC
        ON P.PostId = PC.PostId
        AND PC.IsActive = 1
        AND PC.IsDeleted = 0
        AND PC.Visibility = 'Public'
        AND PC.Status = 'Published'

    LEFT JOIN tblReactions R
        ON P.PostId = R.PostId
        AND R.ReactionType = 'Like'
        AND R.IsActive = 1
        AND R.IsDeleted = 0

    LEFT JOIN tblComments CM
        ON P.PostId = CM.PostId
        AND CM.IsActive = 1
        AND CM.IsDeleted = 0

    WHERE P.AuthorId = @UserId
      AND P.IsActive = 1
      AND P.IsDeleted = 0

    GROUP BY
        P.PostGuid,
        P.Title,
        P.Subtitle,
        U.UserGuid,
        U.Name,
        C.CategoryGuid,
        C.CategoryName,
        CT.ContentTypeGuid,
        CT.ContentTypeName,
        PC.Content,
        PC.ImageUrl,
        P.CreatedOn

    ORDER BY P.CreatedOn DESC;
END








GO
DROP PROCEDURE uspGetUserPosts;


GO



GO

Alter  PROCEDURE uspGetUserProfile
    @ProfileUserGuid VARCHAR(32),
    @ViewerUserGuid VARCHAR(32)
AS
BEGIN
    SET NOCOUNT ON;

    DECLARE @ProfileUserId INT;
    DECLARE @ViewerUserId INT;

    /* =====================================================
       GET PROFILE USER
       ===================================================== */

    SELECT @ProfileUserId = UserId
    FROM mstUsers
    WHERE UserGuid = @ProfileUserGuid
      AND IsActive = 1
      AND IsDeleted = 0;

    IF @ProfileUserId IS NULL
        THROW 50001, 'Profile user does not exist.', 1;


    /* =====================================================
       GET VIEWER
       ===================================================== */

    SELECT @ViewerUserId = UserId
    FROM mstUsers
    WHERE UserGuid = @ViewerUserGuid
      AND IsActive = 1
      AND IsDeleted = 0;

    IF @ViewerUserId IS NULL
        THROW 50002, 'Viewer user does not exist.', 1;


    /* =====================================================
       RESULT SET 1
       PROFILE DETAILS + FOLLOWER/FOLLOWING COUNTS
       ===================================================== */

    SELECT
        U.UserGuid,
        U.Name,
        U.Email,

        (
            SELECT COUNT(*)
            FROM tblUserFollows F
            WHERE F.FollowingUserId = @ProfileUserId
              AND F.IsActive = 1
              AND F.IsDeleted = 0
        ) AS FollowersCount,

        (
            SELECT COUNT(*)
            FROM tblUserFollows F
            WHERE F.FollowerUserId = @ProfileUserId
              AND F.IsActive = 1
              AND F.IsDeleted = 0
        ) AS FollowingCount

    FROM mstUsers U
    WHERE U.UserId = @ProfileUserId;


    /* =====================================================
       RESULT SET 2
       PUBLIC POSTS
       ===================================================== */

    SELECT
        P.PostGuid,
        P.Title,
        P.Subtitle,

        U.UserGuid AS AuthorGuid,
        U.Name AS AuthorName,

        C.CategoryGuid,
        C.CategoryName,

        CT.ContentTypeGuid,
        CT.ContentTypeName,

        PC.Content,
        PC.ImageUrl,

        COUNT(DISTINCT R.ReactionId) AS LikeCount,
        COUNT(DISTINCT CM.CommentId) AS CommentCount,

        P.CreatedOn

    FROM tblPosts P

    INNER JOIN mstUsers U
        ON P.AuthorId = U.UserId

    INNER JOIN mstCategories C
        ON P.CategoryId = C.CategoryId

    INNER JOIN mstContentTypes CT
        ON P.ContentTypeId = CT.ContentTypeId

    INNER JOIN tblPostContent PC
        ON P.PostId = PC.PostId
        AND PC.IsActive = 1
        AND PC.IsDeleted = 0

    LEFT JOIN tblReactions R
        ON P.PostId = R.PostId
        AND R.ReactionType = 'Like'
        AND R.IsActive = 1
        AND R.IsDeleted = 0

    LEFT JOIN tblComments CM
        ON P.PostId = CM.PostId
        AND CM.IsActive = 1
        AND CM.IsDeleted = 0

    WHERE P.AuthorId = @ProfileUserId
      AND P.IsActive = 1
      AND P.IsDeleted = 0
      AND PC.Status = 'Published'
      AND PC.Visibility = 'Public'

    GROUP BY
        P.PostGuid,
        P.Title,
        P.Subtitle,
        U.UserGuid,
        U.Name,
        C.CategoryGuid,
        C.CategoryName,
        CT.ContentTypeGuid,
        CT.ContentTypeName,
        PC.Content,
        PC.ImageUrl,
        P.CreatedOn

    ORDER BY P.CreatedOn DESC;


    /* =====================================================
       RESULT SET 3
       DRAFTS
       
       Only profile owner can see drafts.
       ===================================================== */

    SELECT
        P.PostGuid,
        P.Title,
        P.Subtitle,

        U.UserGuid AS AuthorGuid,
        U.Name AS AuthorName,

        C.CategoryGuid,
        C.CategoryName,

        CT.ContentTypeGuid,
        CT.ContentTypeName,

        PC.Content,
        PC.ImageUrl,

        COUNT(DISTINCT R.ReactionId) AS LikeCount,
        COUNT(DISTINCT CM.CommentId) AS CommentCount,

        P.CreatedOn

    FROM tblPosts P

    INNER JOIN mstUsers U
        ON P.AuthorId = U.UserId

    INNER JOIN mstCategories C
        ON P.CategoryId = C.CategoryId

    INNER JOIN mstContentTypes CT
        ON P.ContentTypeId = CT.ContentTypeId

    INNER JOIN tblPostContent PC
        ON P.PostId = PC.PostId
        AND PC.IsActive = 1
        AND PC.IsDeleted = 0

    LEFT JOIN tblReactions R
        ON P.PostId = R.PostId
        AND R.ReactionType = 'Like'
        AND R.IsActive = 1
        AND R.IsDeleted = 0

    LEFT JOIN tblComments CM
        ON P.PostId = CM.PostId
        AND CM.IsActive = 1
        AND CM.IsDeleted = 0

    WHERE P.AuthorId = @ProfileUserId
      AND P.IsActive = 1
      AND P.IsDeleted = 0
      AND @ProfileUserId = @ViewerUserId
      AND PC.Status = 'Draft'

    GROUP BY
        P.PostGuid,
        P.Title,
        P.Subtitle,
        U.UserGuid,
        U.Name,
        C.CategoryGuid,
        C.CategoryName,
        CT.ContentTypeGuid,
        CT.ContentTypeName,
        PC.Content,
        PC.ImageUrl,
        P.CreatedOn

    ORDER BY P.CreatedOn DESC;


    /* =====================================================
       RESULT SET 4
       PRIVATE POSTS
       
       Only profile owner can see private posts.
       ===================================================== */

    SELECT
        P.PostGuid,
        P.Title,
        P.Subtitle,

        U.UserGuid AS AuthorGuid,
        U.Name AS AuthorName,

        C.CategoryGuid,
        C.CategoryName,

        CT.ContentTypeGuid,
        CT.ContentTypeName,

        PC.Content,
        PC.ImageUrl,

        COUNT(DISTINCT R.ReactionId) AS LikeCount,
        COUNT(DISTINCT CM.CommentId) AS CommentCount,

        P.CreatedOn

    FROM tblPosts P

    INNER JOIN mstUsers U
        ON P.AuthorId = U.UserId

    INNER JOIN mstCategories C
        ON P.CategoryId = C.CategoryId

    INNER JOIN mstContentTypes CT
        ON P.ContentTypeId = CT.ContentTypeId

    INNER JOIN tblPostContent PC
        ON P.PostId = PC.PostId
        AND PC.IsActive = 1
        AND PC.IsDeleted = 0

    LEFT JOIN tblReactions R
        ON P.PostId = R.PostId
        AND R.ReactionType = 'Like'
        AND R.IsActive = 1
        AND R.IsDeleted = 0

    LEFT JOIN tblComments CM
        ON P.PostId = CM.PostId
        AND CM.IsActive = 1
        AND CM.IsDeleted = 0

    WHERE P.AuthorId = @ProfileUserId
      AND P.IsActive = 1
      AND P.IsDeleted = 0
      AND @ProfileUserId = @ViewerUserId
      AND PC.Status = 'Published'
      AND PC.Visibility = 'Private'

    GROUP BY
        P.PostGuid,
        P.Title,
        P.Subtitle,
        U.UserGuid,
        U.Name,
        C.CategoryGuid,
        C.CategoryName,
        CT.ContentTypeGuid,
        CT.ContentTypeName,
        PC.Content,
        PC.ImageUrl,
        P.CreatedOn

    ORDER BY P.CreatedOn DESC;


    /* =====================================================
       RESULT SET 5
       FOLLOWERS OF PROFILE USER
       
       Example:
       John is profile user.
       These are people who follow John.

       IsFollowing means:
       Does the VIEWER follow this person?
       ===================================================== */

    SELECT
        U.UserGuid,
        U.Name,

        CAST(
            CASE
                WHEN EXISTS
                (
                    SELECT 1
                    FROM tblUserFollows VF
                    WHERE VF.FollowerUserId = @ViewerUserId
                      AND VF.FollowingUserId = U.UserId
                      AND VF.IsActive = 1
                      AND VF.IsDeleted = 0
                )
                THEN 1
                ELSE 0
            END
        AS BIT) AS IsFollowing

    FROM tblUserFollows F

    INNER JOIN mstUsers U
        ON F.FollowerUserId = U.UserId

    WHERE F.FollowingUserId = @ProfileUserId
      AND F.IsActive = 1
      AND F.IsDeleted = 0
      AND U.IsActive = 1
      AND U.IsDeleted = 0

    ORDER BY U.Name;


    /* =====================================================
       RESULT SET 6
       FOLLOWING OF PROFILE USER
       
       These are people whom the profile user follows.

       Again, IsFollowing means:
       Does the VIEWER follow this person?
       ===================================================== */

    SELECT
        U.UserGuid,
        U.Name,

        CAST(
            CASE
                WHEN EXISTS
                (
                    SELECT 1
                    FROM tblUserFollows VF
                    WHERE VF.FollowerUserId = @ViewerUserId
                      AND VF.FollowingUserId = U.UserId
                      AND VF.IsActive = 1
                      AND VF.IsDeleted = 0
                )
                THEN 1
                ELSE 0
            END
        AS BIT) AS IsFollowing

    FROM tblUserFollows F

    INNER JOIN mstUsers U
        ON F.FollowingUserId = U.UserId

    WHERE F.FollowerUserId = @ProfileUserId
      AND F.IsActive = 1
      AND F.IsDeleted = 0
      AND U.IsActive = 1
      AND U.IsDeleted = 0

    ORDER BY U.Name;

END
GO

select * from mstUsers;

GO

 ALTER PROCEDURE uspSearchPosts
    @Keyword VARCHAR(250)
AS
BEGIN
    SET NOCOUNT ON;

    SELECT
        P.PostGuid,
        P.Title,
        P.Subtitle,

        U.UserGuid AS AuthorGuid,
        U.Name AS AuthorName,

        C.CategoryGuid,
        C.CategoryName,

        CT.ContentTypeGuid,
        CT.ContentTypeName,

        PC.Content,
        PC.ImageUrl,

        COUNT(DISTINCT R.ReactionId) AS LikeCount,
        COUNT(DISTINCT CM.CommentId) AS CommentCount,

        P.CreatedOn

    FROM tblPosts P

    INNER JOIN mstUsers U
        ON P.AuthorId = U.UserId

    INNER JOIN mstCategories C
        ON P.CategoryId = C.CategoryId

    INNER JOIN mstContentTypes CT
        ON P.ContentTypeId = CT.ContentTypeId

    INNER JOIN tblPostContent PC
        ON P.PostId = PC.PostId
        AND PC.IsActive = 1
        AND PC.IsDeleted = 0
        AND PC.Visibility = 'Public'
        AND PC.Status = 'Published'

    LEFT JOIN tblReactions R
        ON P.PostId = R.PostId
        AND R.ReactionType = 'Like'
        AND R.IsActive = 1
        AND R.IsDeleted = 0

    LEFT JOIN tblComments CM
        ON P.PostId = CM.PostId
        AND CM.IsActive = 1
        AND CM.IsDeleted = 0

    WHERE P.IsActive = 1
      AND P.IsDeleted = 0

      AND
      (
          LOWER(P.Title) LIKE '%' + LOWER(@Keyword) + '%'
          OR LOWER(P.Subtitle) LIKE '%' + LOWER(@Keyword) + '%'
          OR LOWER(PC.Content) LIKE '%' + LOWER(@Keyword) + '%'
          OR LOWER(U.Name) LIKE '%' + LOWER(@Keyword) + '%'
          OR LOWER(C.CategoryName) LIKE '%' + LOWER(@Keyword) + '%'
          OR LOWER(CT.ContentTypeName) LIKE '%' + LOWER(@Keyword) + '%'
      )

    GROUP BY
        P.PostGuid,
        P.Title,
        P.Subtitle,
        U.UserGuid,
        U.Name,
        C.CategoryGuid,
        C.CategoryName,
        CT.ContentTypeGuid,
        CT.ContentTypeName,
        PC.Content,
        PC.ImageUrl,
        P.CreatedOn

    ORDER BY P.CreatedOn DESC;

END
GO

EXEC uspSearchPosts @Keyword = 'ASP.NET';


 ALTER PROCEDURE uspGetUserProfile
    @ProfileUserGuid VARCHAR(32),
    @ViewerUserGuid VARCHAR(32)
AS
BEGIN
    SET NOCOUNT ON;

    DECLARE @ProfileUserId INT;
    DECLARE @ViewerUserId INT;

    -- Get Profile User ID
    SELECT @ProfileUserId = UserId
    FROM mstUsers
    WHERE UserGuid = @ProfileUserGuid
      AND IsDeleted = 0;

    -- Get Viewer User ID
    SELECT @ViewerUserId = UserId
    FROM mstUsers
    WHERE UserGuid = @ViewerUserGuid
      AND IsDeleted = 0;


    ---------------------------------------------------------
    -- 1. PROFILE DETAILS + FOLLOWER/FOLLOWING COUNTS
    ---------------------------------------------------------
    SELECT
        U.UserGuid,
        U.Name,
        U.Email,

        (
            SELECT COUNT(*)
            FROM tblUserFollows F
            WHERE F.FollowingUserId = U.UserId
              AND F.IsActive = 1
              AND F.IsDeleted = 0
        ) AS FollowersCount,

        (
            SELECT COUNT(*)
            FROM tblUserFollows F
            WHERE F.FollowerUserId = U.UserId
              AND F.IsActive = 1
              AND F.IsDeleted = 0
        ) AS FollowingCount

    FROM mstUsers U
    WHERE U.UserId = @ProfileUserId;


    ---------------------------------------------------------
    -- 2. PUBLIC POSTS
    ---------------------------------------------------------
    SELECT
        P.PostGuid,
        P.Title,
        P.Subtitle,

        U.UserGuid AS AuthorGuid,
        U.Name AS AuthorName,

        C.CategoryGuid,
        C.CategoryName,

        CT.ContentTypeGuid,
        CT.ContentTypeName,

        PC.Content,
        PC.ImageUrl,

        COUNT(DISTINCT R.ReactionId) AS LikeCount,
        COUNT(DISTINCT CM.CommentId) AS CommentCount,

        P.CreatedOn

    FROM tblPosts P

    INNER JOIN mstUsers U
        ON P.AuthorId = U.UserId

    INNER JOIN mstCategories C
        ON P.CategoryId = C.CategoryId

    INNER JOIN mstContentTypes CT
        ON P.ContentTypeId = CT.ContentTypeId

    INNER JOIN tblPostContent PC
        ON P.PostId = PC.PostId

    LEFT JOIN tblReactions R
        ON P.PostId = R.PostId
        AND R.ReactionType = 'Like'
        AND R.IsActive = 1
        AND R.IsDeleted = 0

    LEFT JOIN tblComments CM
        ON P.PostId = CM.PostId
        AND CM.IsActive = 1
        AND CM.IsDeleted = 0

    WHERE P.AuthorId = @ProfileUserId
      AND P.IsActive = 1
      AND P.IsDeleted = 0
      AND PC.IsActive = 1
      AND PC.IsDeleted = 0
      AND PC.Visibility = 'Public'
      AND PC.Status = 'Published'

    GROUP BY
        P.PostGuid,
        P.Title,
        P.Subtitle,
        U.UserGuid,
        U.Name,
        C.CategoryGuid,
        C.CategoryName,
        CT.ContentTypeGuid,
        CT.ContentTypeName,
        PC.Content,
        PC.ImageUrl,
        P.CreatedOn

    ORDER BY P.CreatedOn DESC;


    ---------------------------------------------------------
    -- 3. DRAFTS
    -- Only visible when viewing your own profile
    ---------------------------------------------------------
    SELECT
        P.PostGuid,
        P.Title,
        P.Subtitle,

        U.UserGuid AS AuthorGuid,
        U.Name AS AuthorName,

        C.CategoryGuid,
        C.CategoryName,

        CT.ContentTypeGuid,
        CT.ContentTypeName,

        PC.Content,
        PC.ImageUrl,

        COUNT(DISTINCT R.ReactionId) AS LikeCount,
        COUNT(DISTINCT CM.CommentId) AS CommentCount,

        P.CreatedOn

    FROM tblPosts P

    INNER JOIN mstUsers U
        ON P.AuthorId = U.UserId

    INNER JOIN mstCategories C
        ON P.CategoryId = C.CategoryId

    INNER JOIN mstContentTypes CT
        ON P.ContentTypeId = CT.ContentTypeId

    INNER JOIN tblPostContent PC
        ON P.PostId = PC.PostId

    LEFT JOIN tblReactions R
        ON P.PostId = R.PostId
        AND R.ReactionType = 'Like'
        AND R.IsActive = 1
        AND R.IsDeleted = 0

    LEFT JOIN tblComments CM
        ON P.PostId = CM.PostId
        AND CM.IsActive = 1
        AND CM.IsDeleted = 0

    WHERE P.AuthorId = @ProfileUserId
      AND @ProfileUserId = @ViewerUserId
      AND P.IsActive = 1
      AND P.IsDeleted = 0
      AND PC.IsActive = 1
      AND PC.IsDeleted = 0
      AND PC.Status = 'Draft'

    GROUP BY
        P.PostGuid,
        P.Title,
        P.Subtitle,
        U.UserGuid,
        U.Name,
        C.CategoryGuid,
        C.CategoryName,
        CT.ContentTypeGuid,
        CT.ContentTypeName,
        PC.Content,
        PC.ImageUrl,
        P.CreatedOn

    ORDER BY P.CreatedOn DESC;


    ---------------------------------------------------------
    -- 4. PRIVATE POSTS
    -- Only visible when viewing your own profile
    ---------------------------------------------------------
    SELECT
        P.PostGuid,
        P.Title,
        P.Subtitle,

        U.UserGuid AS AuthorGuid,
        U.Name AS AuthorName,

        C.CategoryGuid,
        C.CategoryName,

        CT.ContentTypeGuid,
        CT.ContentTypeName,

        PC.Content,
        PC.ImageUrl,

        COUNT(DISTINCT R.ReactionId) AS LikeCount,
        COUNT(DISTINCT CM.CommentId) AS CommentCount,

        P.CreatedOn

    FROM tblPosts P

    INNER JOIN mstUsers U
        ON P.AuthorId = U.UserId

    INNER JOIN mstCategories C
        ON P.CategoryId = C.CategoryId

    INNER JOIN mstContentTypes CT
        ON P.ContentTypeId = CT.ContentTypeId

    INNER JOIN tblPostContent PC
        ON P.PostId = PC.PostId

    LEFT JOIN tblReactions R
        ON P.PostId = R.PostId
        AND R.ReactionType = 'Like'
        AND R.IsActive = 1
        AND R.IsDeleted = 0

    LEFT JOIN tblComments CM
        ON P.PostId = CM.PostId
        AND CM.IsActive = 1
        AND CM.IsDeleted = 0

    WHERE P.AuthorId = @ProfileUserId
      AND @ProfileUserId = @ViewerUserId
      AND P.IsActive = 1
      AND P.IsDeleted = 0
      AND PC.IsActive = 1
      AND PC.IsDeleted = 0
      AND PC.Visibility = 'Private'
      AND PC.Status = 'Published'

    GROUP BY
        P.PostGuid,
        P.Title,
        P.Subtitle,
        U.UserGuid,
        U.Name,
        C.CategoryGuid,
        C.CategoryName,
        CT.ContentTypeGuid,
        CT.ContentTypeName,
        PC.Content,
        PC.ImageUrl,
        P.CreatedOn

    ORDER BY P.CreatedOn DESC;


    ---------------------------------------------------------
    -- 5. BOOKMARKED POSTS
    -- Only visible on the user's own profile
    ---------------------------------------------------------
    SELECT
        P.PostGuid,
        P.Title,
        P.Subtitle,

        U.UserGuid AS AuthorGuid,
        U.Name AS AuthorName,

        C.CategoryGuid,
        C.CategoryName,

        CT.ContentTypeGuid,
        CT.ContentTypeName,

        PC.Content,
        PC.ImageUrl,

        COUNT(DISTINCT R.ReactionId) AS LikeCount,
        COUNT(DISTINCT CM.CommentId) AS CommentCount,

        P.CreatedOn

    FROM tblBookmarks B

    INNER JOIN tblPosts P
        ON B.PostId = P.PostId

    INNER JOIN mstUsers U
        ON P.AuthorId = U.UserId

    INNER JOIN mstCategories C
        ON P.CategoryId = C.CategoryId

    INNER JOIN mstContentTypes CT
        ON P.ContentTypeId = CT.ContentTypeId

    INNER JOIN tblPostContent PC
        ON P.PostId = PC.PostId

    LEFT JOIN tblReactions R
        ON P.PostId = R.PostId
        AND R.ReactionType = 'Like'
        AND R.IsActive = 1
        AND R.IsDeleted = 0

    LEFT JOIN tblComments CM
        ON P.PostId = CM.PostId
        AND CM.IsActive = 1
        AND CM.IsDeleted = 0

    WHERE B.UserId = @ProfileUserId
      AND @ProfileUserId = @ViewerUserId

      -- Bookmark itself must still be active
      AND B.IsActive = 1
      AND B.IsDeleted = 0

      -- Post must still exist and be active
      AND P.IsActive = 1
      AND P.IsDeleted = 0

      -- Bookmarked post must currently be publicly visible
      AND PC.IsActive = 1
      AND PC.IsDeleted = 0
      AND PC.Visibility = 'Public'
      AND PC.Status = 'Published'

    GROUP BY
        P.PostGuid,
        P.Title,
        P.Subtitle,
        U.UserGuid,
        U.Name,
        C.CategoryGuid,
        C.CategoryName,
        CT.ContentTypeGuid,
        CT.ContentTypeName,
        PC.Content,
        PC.ImageUrl,
        P.CreatedOn

    ORDER BY P.CreatedOn DESC;


    ---------------------------------------------------------
    -- 6. FOLLOWERS
    ---------------------------------------------------------
    SELECT
        U.UserGuid,
        U.Name,

        CASE
            WHEN EXISTS
            (
                SELECT 1
                FROM tblUserFollows F2
                WHERE F2.FollowerUserId = @ViewerUserId
                  AND F2.FollowingUserId = U.UserId
                  AND F2.IsActive = 1
                  AND F2.IsDeleted = 0
            )
            THEN CAST(1 AS BIT)
            ELSE CAST(0 AS BIT)
        END AS IsFollowing

    FROM tblUserFollows F

    INNER JOIN mstUsers U
        ON F.FollowerUserId = U.UserId

    WHERE F.FollowingUserId = @ProfileUserId
      AND F.IsActive = 1
      AND F.IsDeleted = 0;


    ---------------------------------------------------------
    -- 7. FOLLOWING
    ---------------------------------------------------------
    SELECT
        U.UserGuid,
        U.Name,

        CASE
            WHEN EXISTS
            (
                SELECT 1
                FROM tblUserFollows F2
                WHERE F2.FollowerUserId = @ViewerUserId
                  AND F2.FollowingUserId = U.UserId
                  AND F2.IsActive = 1
                  AND F2.IsDeleted = 0
            )
            THEN CAST(1 AS BIT)
            ELSE CAST(0 AS BIT)
        END AS IsFollowing

    FROM tblUserFollows F

    INNER JOIN mstUsers U
        ON F.FollowingUserId = U.UserId

    WHERE F.FollowerUserId = @ProfileUserId
      AND F.IsActive = 1
      AND F.IsDeleted = 0;

END
GO

USE [WriteSphere]
GO

ALTER PROCEDURE [dbo].[uspCreatePost]
    @AuthorGuid VARCHAR(32),
    @Title VARCHAR(250),
    @Subtitle VARCHAR(500) = NULL,
    @CategoryGuid VARCHAR(32),
    @ContentTypeGuid VARCHAR(32),
    @Content NVARCHAR(MAX),
    @ImageUrl VARCHAR(1000) = NULL,
    @Visibility VARCHAR(50),
    @Status VARCHAR(50)
AS
BEGIN
    SET NOCOUNT ON;

    DECLARE @AuthorId INT;
    DECLARE @CategoryId INT;
    DECLARE @ContentTypeId INT;
    DECLARE @PostId INT;

    DECLARE @IsActive BIT;
    DECLARE @IsDeleted BIT;

    BEGIN TRY

        -- Validate visibility
        IF @Visibility NOT IN ('Public', 'Private')
            THROW 50004, 'Invalid visibility.', 1;

        -- Validate status
        IF @Status NOT IN ('Draft', 'Published')
            THROW 50005, 'Invalid status.', 1;

        -- Determine post state
        IF @Status = 'Draft'
        BEGIN
            SET @IsActive = 1;
            SET @IsDeleted = 0;
        END
        ELSE IF @Status = 'Published' AND @Visibility = 'Public'
        BEGIN
            SET @IsActive = 1;
            SET @IsDeleted = 0;
        END
        ELSE IF @Status = 'Published' AND @Visibility = 'Private'
        BEGIN
            SET @IsActive = 0;
            SET @IsDeleted = 0;
        END

        BEGIN TRANSACTION;

        -- Get AuthorId
        SELECT @AuthorId = UserId
        FROM mstUsers
        WHERE UserGuid = @AuthorGuid
          AND IsActive = 1
          AND IsDeleted = 0;

        -- Get CategoryId
        SELECT @CategoryId = CategoryId
        FROM mstCategories
        WHERE CategoryGuid = @CategoryGuid
          AND IsActive = 1
          AND IsDeleted = 0;

        -- Get ContentTypeId
        SELECT @ContentTypeId = ContentTypeId
        FROM mstContentTypes
        WHERE ContentTypeGuid = @ContentTypeGuid
          AND IsActive = 1
          AND IsDeleted = 0;

        IF @AuthorId IS NULL
            THROW 50001, 'Author does not exist.', 1;

        IF @CategoryId IS NULL
            THROW 50002, 'Category does not exist.', 1;

        IF @ContentTypeId IS NULL
            THROW 50003, 'Content type does not exist.', 1;

        -- Create Post
        INSERT INTO tblPosts
        (
            AuthorId,
            Title,
            Subtitle,
            CategoryId,
            ContentTypeId,
            CreatedBy,
            UpdatedBy
        )
        VALUES
        (
            @AuthorId,
            @Title,
            @Subtitle,
            @CategoryId,
            @ContentTypeId,
            @AuthorId,
            @AuthorId
        );

        SET @PostId = SCOPE_IDENTITY();

        -- Create Post Content
        INSERT INTO tblPostContent
        (
            PostId,
            Content,
            ImageUrl,
            Visibility,
            Status,
            CreatedBy,
            UpdatedBy,
            IsActive,
            IsDeleted
        )
        VALUES
        (
            @PostId,
            @Content,
            @ImageUrl,
            @Visibility,
            @Status,
            @AuthorId,
            @AuthorId,
            @IsActive,
            @IsDeleted
        );

        COMMIT TRANSACTION;

    END TRY
    BEGIN CATCH

        IF @@TRANCOUNT > 0
            ROLLBACK TRANSACTION;

        THROW;

    END CATCH
END
GO

select * from tblPostContent;

UPDATE tblPostContent
SET
    IsActive = 1,
    IsDeleted = 0,
    Visibility = 'Public',
    Status = 'Draft'
WHERE PostContentId = 2;
insert into tbl

select * from mstContentTypes;

delete from tblPostContent where postid =13;


USE [WriteSphere]
GO

ALTER PROCEDURE [dbo].[uspUpdatePostState]
    @PostGuid VARCHAR(32),
    @AuthorGuid VARCHAR(32),
    @Visibility VARCHAR(50),
    @Status VARCHAR(50)
AS
BEGIN
    SET NOCOUNT ON;

    DECLARE @PostId INT;
    DECLARE @AuthorId INT;
    DECLARE @CurrentStatus VARCHAR(50);

    DECLARE @IsActive BIT;
    DECLARE @IsDeleted BIT;

    -- Validate Visibility
    IF @Visibility NOT IN ('Public', 'Private')
        THROW 50003, 'Invalid visibility.', 1;

    -- Validate Status
    IF @Status NOT IN ('Draft', 'Published')
        THROW 50004, 'Invalid status.', 1;

    -- Get AuthorId
    SELECT @AuthorId = UserId
    FROM mstUsers
    WHERE UserGuid = @AuthorGuid
      AND IsDeleted = 0;

    IF @AuthorId IS NULL
        THROW 50001, 'Author does not exist.', 1;

    -- Get PostId and current Status
    -- We intentionally do NOT check IsActive here,
    -- because a private published post has IsActive = 0
    -- and must still be editable by its author.
    SELECT
        @PostId = P.PostId,
        @CurrentStatus = PC.Status
    FROM tblPosts P
    INNER JOIN tblPostContent PC
        ON P.PostId = PC.PostId
    WHERE P.PostGuid = @PostGuid
      AND P.AuthorId = @AuthorId
      AND P.IsDeleted = 0
      AND PC.IsDeleted = 0;

    IF @PostId IS NULL
        THROW 50002, 'Post does not exist or you are not the author.', 1;

    -- Published post cannot become Draft again
    IF @CurrentStatus = 'Published'
       AND @Status = 'Draft'
        THROW 50005, 'A published post cannot be changed back to draft.', 1;

    -- Determine IsActive / IsDeleted
    IF @Status = 'Draft'
    BEGIN
        SET @IsActive = 1;
        SET @IsDeleted = 0;
    END
    ELSE IF @Status = 'Published' AND @Visibility = 'Public'
    BEGIN
        SET @IsActive = 1;
        SET @IsDeleted = 0;
    END
    ELSE IF @Status = 'Published' AND @Visibility = 'Private'
    BEGIN
        SET @IsActive = 0;
        SET @IsDeleted = 0;
    END

    BEGIN TRY
        BEGIN TRANSACTION;

        UPDATE tblPostContent
        SET
            Visibility = @Visibility,
            Status = @Status,
            IsActive = @IsActive,
            IsDeleted = @IsDeleted,
            UpdatedOn = GETDATE(),
            UpdatedBy = @AuthorId
        WHERE PostId = @PostId;

        COMMIT TRANSACTION;
    END TRY

    BEGIN CATCH

        IF @@TRANCOUNT > 0
            ROLLBACK TRANSACTION;

        THROW;

    END CATCH
END
GO

USE [WriteSphere]
GO

CREATE OR ALTER PROCEDURE [dbo].[uspDeactivateUser]
    @UserGuid VARCHAR(32)
AS
BEGIN
    SET NOCOUNT ON;

    DECLARE @UserId INT;

    -- Find the user
    SELECT @UserId = UserId
    FROM mstUsers
    WHERE UserGuid = @UserGuid
      AND IsDeleted = 0;

    IF @UserId IS NULL
        THROW 50001, 'User does not exist.', 1;

    -- Deactivate the user
    UPDATE mstUsers
    SET
        IsActive = 0,
        UpdatedOn = GETDATE(),
        UpdatedBy = @UserId
    WHERE UserId = @UserId;

END
GO

select * from mstUsers;

 Create PROCEDURE uspCreateEmailOtp
    @Email VARCHAR(250),
    @OtpCode VARCHAR(6),
    @ExpiresOn DATETIME2
AS
BEGIN
    SET NOCOUNT ON;

    IF EXISTS
    (
        SELECT 1
        FROM tblEmailOtps
        WHERE Email = @Email
    )
    BEGIN
        UPDATE tblEmailOtps
        SET
            OtpCode = @OtpCode,
            CreatedOn = GETDATE(),
            ExpiresOn = @ExpiresOn,
            IsVerified = 0
        WHERE Email = @Email;
    END
    ELSE
    BEGIN
        INSERT INTO tblEmailOtps
        (
            Email,
            OtpCode,
            ExpiresOn,
            IsVerified
        )
        VALUES
        (
            @Email,
            @OtpCode,
            @ExpiresOn,
            0
        );
    END
END
GO

CREATE OR ALTER PROCEDURE uspVerifyEmailOtp
    @Email VARCHAR(250),
    @OtpCode VARCHAR(6)
AS
BEGIN
    SET NOCOUNT ON;

    DECLARE @IsValid BIT = 0;

    IF EXISTS
    (
        SELECT 1
        FROM tblEmailOtps
        WHERE Email = @Email
          AND OtpCode = @OtpCode
          AND IsVerified = 0
          AND ExpiresOn > GETDATE()
    )
    BEGIN
        UPDATE tblEmailOtps
        SET IsVerified = 1
        WHERE Email = @Email
          AND OtpCode = @OtpCode;

        SET @IsValid = 1;
    END

    SELECT @IsValid AS IsValid;
END
GO

CREATE OR ALTER PROCEDURE uspCreateEmailOtp
    @Email VARCHAR(250),
    @OtpCode VARCHAR(6),
    @ExpiresOn DATETIME2
AS
BEGIN
    SET NOCOUNT ON;

    -- Check whether email is already registered
    IF EXISTS
    (
        SELECT 1
        FROM mstUsers
        WHERE Email = @Email
          AND IsDeleted = 0
    )
    BEGIN
        THROW 50006, 'User already registered. Please login.', 1;
    END;

    -- Update existing OTP for resend
    IF EXISTS
    (
        SELECT 1
        FROM tblEmailOtps
        WHERE Email = @Email
    )
    BEGIN
        UPDATE tblEmailOtps
        SET
            OtpCode = @OtpCode,
            CreatedOn = GETDATE(),
            ExpiresOn = @ExpiresOn,
            IsVerified = 0
        WHERE Email = @Email;
    END
    ELSE
    BEGIN
        INSERT INTO tblEmailOtps
        (
            Email,
            OtpCode,
            ExpiresOn,
            IsVerified
        )
        VALUES
        (
            @Email,
            @OtpCode,
            @ExpiresOn,
            0
        );
    END
END
GO

select * from mstUsers;


CREATE OR ALTER PROCEDURE uspVerifyEmailOtp
    @Email VARCHAR(250),
    @Name VARCHAR(100),
    @OtpCode VARCHAR(6)
AS
BEGIN
    SET NOCOUNT ON;

    DECLARE @IsValid BIT = 0;

    IF EXISTS
    (
        SELECT 1
        FROM tblEmailOtps
        WHERE Email = @Email
          AND OtpCode = @OtpCode
          AND IsVerified = 0
          AND ExpiresOn > GETDATE()
    )
    BEGIN
        UPDATE tblEmailOtps
        SET IsVerified = 1
        WHERE Email = @Email
          AND OtpCode = @OtpCode;

        SET @IsValid = 1;
    END

    SELECT @IsValid AS IsValid;
END
GO


select * from tblEmailOtps;


select * from mstUsers;

select * from mstContentTypes;

select * from tblPosts;
select * from mstCategories;

select * from mstAbusiveWords;

select * from tblPosts;

SELECT
    P.PostId,
    P.PostGuid,
    P.Title,

    P.IsActive AS PostIsActive,
    P.IsDeleted AS PostIsDeleted,

    PC.PostId AS ContentPostId,
    PC.IsActive AS ContentIsActive,
    PC.IsDeleted AS ContentIsDeleted,
    PC.Visibility,
    PC.Status

FROM tblPosts P

LEFT JOIN tblPostContent PC
    ON P.PostId = PC.PostId

ORDER BY P.CreatedOn DESC;

select * from tblPostContent;


USE [WriteSphere]
GO

SET ANSI_NULLS ON
GO

SET QUOTED_IDENTIFIER ON
GO

CREATE OR ALTER PROCEDURE [dbo].[uspGetPostByGuid]
    @PostGuid VARCHAR(32),
    @UserGuid VARCHAR(32) = NULL
AS
BEGIN
    SET NOCOUNT ON;

    DECLARE @UserId INT = NULL;

    -- Get logged-in user if userGuid was supplied
    IF @UserGuid IS NOT NULL
    BEGIN
        SELECT @UserId = UserId
        FROM mstUsers
        WHERE UserGuid = @UserGuid
          AND IsActive = 1
          AND IsDeleted = 0;
    END;

    SELECT
        P.PostGuid,
        P.Title,
        P.Subtitle,

        U.UserGuid AS AuthorGuid,
        U.Name AS AuthorName,

        C.CategoryGuid,
        C.CategoryName,

        CT.ContentTypeGuid,
        CT.ContentTypeName,

        PC.Content,
        PC.ImageUrl,

        COUNT(DISTINCT CASE
            WHEN RU.UserId IS NOT NULL
            THEN R.ReactionId
        END) AS LikeCount,

        COUNT(DISTINCT CM.CommentId) AS CommentCount,

        P.CreatedOn,

        CAST(
            CASE
                WHEN @UserId IS NOT NULL
                 AND EXISTS
                 (
                     SELECT 1
                     FROM tblUserFollows F
                     WHERE F.FollowerUserId = @UserId
                       AND F.FollowingUserId = P.AuthorId
                       AND F.IsActive = 1
                       AND F.IsDeleted = 0
                 )
                THEN 1
                ELSE 0
            END
        AS BIT) AS IsFollowing

    FROM tblPosts P

    INNER JOIN mstUsers U
        ON P.AuthorId = U.UserId

    INNER JOIN mstCategories C
        ON P.CategoryId = C.CategoryId

    INNER JOIN mstContentTypes CT
        ON P.ContentTypeId = CT.ContentTypeId

    INNER JOIN tblPostContent PC
        ON P.PostId = PC.PostId
        AND PC.IsActive = 1
        AND PC.IsDeleted = 0
        AND PC.Visibility = 'Public'
        AND PC.Status = 'Published'

    -- Likes
    LEFT JOIN tblReactions R
        ON P.PostId = R.PostId
        AND R.ReactionType = 'Like'
        AND R.IsActive = 1
        AND R.IsDeleted = 0

    -- Only active users' likes are counted
    LEFT JOIN mstUsers RU
        ON R.UserId = RU.UserId
        AND RU.IsActive = 1
        AND RU.IsDeleted = 0

    -- Comments
    LEFT JOIN tblComments CM
        ON P.PostId = CM.PostId
        AND CM.IsActive = 1
        AND CM.IsDeleted = 0

    WHERE P.PostGuid = @PostGuid
      AND P.IsActive = 1
      AND P.IsDeleted = 0

      -- Author must be active
      AND U.IsActive = 1
      AND U.IsDeleted = 0

    GROUP BY
        P.PostId,
        P.PostGuid,
        P.Title,
        P.Subtitle,

        P.AuthorId,

        U.UserGuid,
        U.Name,

        C.CategoryGuid,
        C.CategoryName,

        CT.ContentTypeGuid,
        CT.ContentTypeName,

        PC.Content,
        PC.ImageUrl,

        P.CreatedOn;
END


select * from mstUsers;

select * from tblPosts;
select * from tblPostContent;

select * from tblUserFollows;

update  tblUserFollows
set IsActive=1,
IsDeleted=0

where FollowId=2;

update tblPostContent
set status='Published'
where PostId=2;


USE [WriteSphere]
GO

CREATE OR ALTER PROCEDURE [dbo].[uspGetCategories]
AS
BEGIN
    SET NOCOUNT ON;

    SELECT
        CategoryGuid,
        CategoryName
    FROM mstCategories
    WHERE IsActive = 1
      AND IsDeleted = 0
    ORDER BY CategoryName;
END
GO

USE [WriteSphere]
GO

CREATE OR ALTER PROCEDURE [dbo].[uspCreateCategory]
    @CategoryName VARCHAR(100)
AS
BEGIN
    SET NOCOUNT ON;

    IF EXISTS
    (
        SELECT 1
        FROM mstCategories
        WHERE CategoryName = @CategoryName
          AND IsDeleted = 0
    )
    BEGIN
        SELECT 0 AS Success,
               'Category already exists.' AS Message;
        RETURN;
    END;

    DECLARE @CategoryGuid VARCHAR(32);

    SET @CategoryGuid =
        REPLACE(CONVERT(VARCHAR(36), NEWID()), '-', '');

    INSERT INTO mstCategories
    (
        CategoryGuid,
        CategoryName,
        CreatedOn,
        IsActive,
        IsDeleted
    )
    VALUES
    (
        @CategoryGuid,
        @CategoryName,
        GETDATE(),
        1,
        0
    );

    SELECT
        1 AS Success,
        'Category created successfully.' AS Message,
        @CategoryGuid AS CategoryGuid;
END
GO


USE [WriteSphere]
GO

CREATE OR ALTER PROCEDURE [dbo].[uspGetContentTypes]
AS
BEGIN
    SET NOCOUNT ON;

    SELECT
        ContentTypeGuid,
        ContentTypeName
    FROM mstContentTypes
    WHERE IsActive = 1
      AND IsDeleted = 0
    ORDER BY ContentTypeName;
END
GO

USE [WriteSphere]
GO

CREATE OR ALTER PROCEDURE [dbo].[uspCreateContentType]
    @ContentTypeName VARCHAR(100)
AS
BEGIN
    SET NOCOUNT ON;

    IF EXISTS
    (
        SELECT 1
        FROM mstContentTypes
        WHERE ContentTypeName = @ContentTypeName
          AND IsDeleted = 0
    )
    BEGIN
        SELECT 0 AS Success,
               'Content type already exists.' AS Message;
        RETURN;
    END;

    DECLARE @ContentTypeGuid VARCHAR(32);

    SET @ContentTypeGuid =
        REPLACE(CONVERT(VARCHAR(36), NEWID()), '-', '');

    INSERT INTO mstContentTypes
    (
        ContentTypeGuid,
        ContentTypeName,
        CreatedOn,
        IsActive,
        IsDeleted
    )
    VALUES
    (
        @ContentTypeGuid,
        @ContentTypeName,
        GETDATE(),
        1,
        0
    );

    SELECT
        1 AS Success,
        'Content type created successfully.' AS Message;
END
GO

select * from mstUsers;


CREATE OR ALTER PROCEDURE [dbo].[uspGetRandomFeed]
    @UserGuid VARCHAR(32) = NULL,
    @CategoryGuid VARCHAR(32) = NULL,
    @ContentTypeGuid VARCHAR(32) = NULL,
    @SortBy VARCHAR(20) = NULL
AS
BEGIN
    SET NOCOUNT ON;

    DECLARE @UserId INT = NULL;

    IF @UserGuid IS NOT NULL
    BEGIN
        SELECT @UserId = UserId
        FROM mstUsers
        WHERE UserGuid = @UserGuid
          AND IsActive = 1
          AND IsDeleted = 0;
    END;

    SELECT
        P.PostGuid,
        P.Title,
        P.Subtitle,

        U.UserGuid AS AuthorGuid,
        U.Name AS AuthorName,

        C.CategoryGuid,
        C.CategoryName,

        CT.ContentTypeGuid,
        CT.ContentTypeName,

        PC.Content,
        PC.ImageUrl,

        COUNT(DISTINCT CASE
            WHEN RU.UserId IS NOT NULL
            THEN R.ReactionId
        END) AS LikeCount,

        COUNT(DISTINCT CM.CommentId) AS CommentCount,

        P.CreatedOn,

        CAST(
            CASE
                WHEN @UserId IS NOT NULL
                 AND EXISTS
                 (
                     SELECT 1
                     FROM tblReactions LR
                     WHERE LR.PostId = P.PostId
                       AND LR.UserId = @UserId
                       AND LR.ReactionType = 'Like'
                       AND LR.IsActive = 1
                       AND LR.IsDeleted = 0
                 )
                THEN 1
                ELSE 0
            END
        AS BIT) AS IsLiked

    FROM tblPosts P

    INNER JOIN mstUsers U
        ON P.AuthorId = U.UserId

    INNER JOIN mstCategories C
        ON P.CategoryId = C.CategoryId

    INNER JOIN mstContentTypes CT
        ON P.ContentTypeId = CT.ContentTypeId

    INNER JOIN tblPostContent PC
        ON P.PostId = PC.PostId
        AND PC.IsActive = 1
        AND PC.IsDeleted = 0
        AND PC.Visibility = 'Public'
        AND PC.Status = 'Published'

    LEFT JOIN tblReactions R
        ON P.PostId = R.PostId
        AND R.ReactionType = 'Like'
        AND R.IsActive = 1
        AND R.IsDeleted = 0

    LEFT JOIN mstUsers RU
        ON R.UserId = RU.UserId
        AND RU.IsActive = 1
        AND RU.IsDeleted = 0

    LEFT JOIN tblComments CM
        ON P.PostId = CM.PostId
        AND CM.IsActive = 1
        AND CM.IsDeleted = 0

    WHERE P.IsActive = 1
      AND P.IsDeleted = 0

      AND U.IsActive = 1
      AND U.IsDeleted = 0

      AND (
          @CategoryGuid IS NULL
          OR C.CategoryGuid = @CategoryGuid
      )

      AND (
          @ContentTypeGuid IS NULL
          OR CT.ContentTypeGuid = @ContentTypeGuid
      )

    GROUP BY
        P.PostId,
        P.PostGuid,
        P.Title,
        P.Subtitle,
        P.AuthorId,
        U.UserGuid,
        U.Name,
        C.CategoryGuid,
        C.CategoryName,
        CT.ContentTypeGuid,
        CT.ContentTypeName,
        PC.Content,
        PC.ImageUrl,
        P.CreatedOn

    ORDER BY
        CASE
            WHEN @SortBy = 'oldest'
            THEN P.CreatedOn
        END ASC,

        CASE
            WHEN @SortBy IS NULL
              OR @SortBy = 'latest'
            THEN P.CreatedOn
        END DESC;
END
GO


SELECT *
   
FROM tblPostContent
ORDER BY CreatedOn DESC;

 ALTER PROCEDURE [dbo].[uspGetCommentsByPostGuid]
    @PostGuid VARCHAR(32)
AS
BEGIN
    SET NOCOUNT ON;

    SELECT
        C.CommentGuid,
        U.UserGuid,
        U.Name AS UserName,
        C.CommentText,
        C.CreatedOn,
        C.UpdatedOn
    FROM tblComments C
    INNER JOIN tblPosts P
        ON C.PostId = P.PostId
    INNER JOIN mstUsers U
        ON C.UserId = U.UserId
    WHERE
        P.PostGuid = @PostGuid
        AND C.IsActive = 1
        AND C.IsDeleted = 0
        AND U.IsActive = 1
        AND U.IsDeleted = 0
    ORDER BY C.CreatedOn ASC;
END

select * from tblComments;

select * from tblPosts;

CREATE OR ALTER PROCEDURE uspGetUserBookmarks
    @UserGuid NVARCHAR(100)
AS
BEGIN
    SET NOCOUNT ON;

    DECLARE @UserId INT;

    -- Get active user
    SELECT @UserId = UserId
    FROM  mstUsers
    WHERE UserGuid = @UserGuid
      AND IsActive = 1
      AND IsDeleted = 0;

    IF @UserId IS NULL
    BEGIN
        THROW 50001, 'User not found.', 1;
    END;

    SELECT
        P.PostGuid,
        P.Title,
        P.Subtitle,
        U.UserGuid AS AuthorGuid,
        U.Name AS AuthorName,
        C.CategoryGuid,
        C.CategoryName,
        CT.ContentTypeGuid,
        CT.ContentTypeName,
        PC.Content,
        PC.ImageUrl,

        -- Total active likes
        (
            SELECT COUNT(*)
            FROM tblReactions L
            INNER JOIN mstUsers LU
                ON LU.UserId = L.UserId
            WHERE L.PostId = P.PostId
              AND L.IsActive = 1
              AND L.IsDeleted = 0
              AND LU.IsActive = 1
              AND LU.IsDeleted = 0
        ) AS LikeCount,

        -- Whether current user liked the post
        CAST(
            CASE
                WHEN EXISTS
                (
                    SELECT 1
                    FROM tblReactions L
                    WHERE L.PostId = P.PostId
                      AND L.UserId = @UserId
                      AND L.IsActive = 1
                      AND L.IsDeleted = 0
                )
                THEN 1
                ELSE 0
            END
        AS BIT) AS IsLiked,

        -- Total active comments
        (
            SELECT COUNT(*)
            FROM tblComments CM
            INNER JOIN mstUsers CU
                ON CU.UserId = CM.UserId
            WHERE CM.PostId = P.PostId
              AND CM.IsActive = 1
              AND CM.IsDeleted = 0
              AND CU.IsActive = 1
              AND CU.IsDeleted = 0
        ) AS CommentCount,

        P.CreatedOn,

        -- Bookmark is active because this procedure
        -- only returns posts currently bookmarked by the user
        CAST(1 AS BIT) AS IsBookmarked

    FROM tblBookmarks B

    INNER JOIN tblPosts P
        ON P.PostId = B.PostId

    INNER JOIN mstUsers U
        ON U.UserId = P.AuthorId

    INNER JOIN mstCategories C
        ON C.CategoryId = P.CategoryId

    INNER JOIN mstContentTypes CT
        ON CT.ContentTypeId = P.ContentTypeId

    INNER JOIN tblPostContent PC
        ON PC.PostId = P.PostId

    WHERE B.UserId = @UserId
      AND B.IsActive = 1
      AND B.IsDeleted = 0

      -- Post must be active
      AND P.IsActive = 1
      AND P.IsDeleted = 0

      -- Author must be active
      AND U.IsActive = 1
      AND U.IsDeleted = 0

      -- Content must be published/public
      AND PC.IsActive = 1
      AND PC.IsDeleted = 0
      AND PC.Visibility = 'public'
      AND PC.Status = 'published'

    ORDER BY B.CreatedOn DESC;
END;
GO

select * from tblPosts;

select * from tblPostContent;

select * from tblPostContent;