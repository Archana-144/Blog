import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { logout } from "../services/authService";

import {
  getAllUsers,
  deactivateUser,
  reactivateUser,
  getAllPosts,
  removePost,
  restorePost,
  getAllCategories,
  createCategory,
  getAllContentTypes,
  createContentType,
  type AdminUser,
  type AdminPost,
  type MasterCategory,
  type MasterContentType,
} from "../services/adminService";

import {
  AdminLayout,
  Sidebar,
  SidebarHeader,
  SidebarTitle,
  SidebarSubtitle,
  NavList,
  NavItem,
  NavItemContent,
  NavBadge,
  SidebarFooter,
  LogoutSidebarButton,
  MainContent,
  ContentHeader,
  HeaderTitleGroup,
  ContentTitle,
  ContentSubtitle,
  HeaderControls,
  FilterButtonsContainer,
  FilterButton,
  PrimaryButton,
  SearchInput,
  TableCard,
  TableContainer,
  Table,
  PostTitleText,
  PostSubtitleText,
  Th,
  Td,
  StatusBadge,
  ActionButton,
  PaginationBar,
  PaginationActions,
  PaginationButton,
  PageNumberButton,
  ModalOverlay,
  ModalContent,
  ModalTitle,
  ModalForm,
  ModalInput,
  ModalActions,
  ModalErrorMessage,
  SecondaryButton,
  Alert,
} from "./AdminPage.styles";


type TabType = "posts" | "users" | "categories" | "content-types";

const PAGE_SIZE = 8;

function paginate<T>(items: T[], page: number): T[] {
  const start = (page - 1) * PAGE_SIZE;
  return items.slice(start, start + PAGE_SIZE);
}

function getVisiblePages(pageCount: number, currentPage: number): number[] {
  const visiblePageCount = Math.min(5, pageCount);
  const firstPage = Math.max(
    1,
    Math.min(currentPage - 2, pageCount - visiblePageCount + 1)
  );

  return Array.from({ length: visiblePageCount }, (_, index) => firstPage + index);
}

function AdminPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabType>("posts");

  function handleAdminLogout() {
    logout();
    navigate("/login");
  }

  // Data states
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [posts, setPosts] = useState<AdminPost[]>([]);
  const [categories, setCategories] = useState<MasterCategory[]>([]);
  const [contentTypes, setContentTypes] = useState<MasterContentType[]>([]);

  // Filter & Search states
  const [postFilter, setPostFilter] = useState<"all" | "active" | "removed">("all");
  const [userFilter, setUserFilter] = useState<"all" | "active" | "deactivated">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [paginationState, setPaginationState] = useState({ key: "", page: 1 });

  const paginationKey = `${activeTab}|${postFilter}|${userFilter}|${searchQuery}`;
  const currentPage = paginationState.key === paginationKey ? paginationState.page : 1;

  function setCurrentPage(page: number) {
    setPaginationState({ key: paginationKey, page });
  }

  // Loading & Message states
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<{ text: string; type: "success" | "error" } | null>(null);

  // Modal states for Master Data
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [categoryModalError, setCategoryModalError] = useState("");
  const [isSubmittingCategory, setIsSubmittingCategory] = useState(false);

  const [showContentTypeModal, setShowContentTypeModal] = useState(false);
  const [newContentTypeName, setNewContentTypeName] = useState("");
  const [contentTypeModalError, setContentTypeModalError] = useState("");
  const [isSubmittingContentType, setIsSubmittingContentType] = useState(false);

  // Auto-dismiss alert after 4 seconds
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => {
      setMessage(null);
    }, 4000);
    return () => clearTimeout(timer);
  }, [message]);

  useEffect(() => {
    let cancelled = false;

    Promise.all([
      getAllUsers(),
      getAllPosts(),
      getAllCategories(),
      getAllContentTypes(),
    ])
      .then(([usersData, postsData, categoriesData, contentTypesData]) => {
        if (cancelled) return;
        setUsers(usersData);
        setPosts(postsData);
        setCategories(categoriesData);
        setContentTypes(contentTypesData);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        console.error("Failed to load admin data:", err);
        setMessage({
          text: err instanceof Error ? err.message : "Failed to load admin data",
          type: "error",
        });
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);


  // POST ACTIONS
 

  async function handleRemovePost(postGuid: string) {
    if (!window.confirm("Are you sure you want to remove this post?")) return;
    try {
      await removePost(postGuid);
      setMessage({ text: "Post removed successfully", type: "success" });
      setPosts((prev) =>
        prev.map((p) =>
          p.postGuid === postGuid ? { ...p, isActive: false, isDeleted: true, status: "Removed" } : p
        )
      );
    } catch (err: unknown) {
      setMessage({
        text: err instanceof Error ? err.message : "Failed to remove post",
        type: "error",
      });
    }
  }

  async function handleRestorePost(postGuid: string) {
    try {
      await restorePost(postGuid);
      setMessage({ text: "Post restored successfully", type: "success" });
      setPosts((prev) =>
        prev.map((p) =>
          p.postGuid === postGuid ? { ...p, isActive: true, isDeleted: false, status: "Published" } : p
        )
      );
    } catch (err: unknown) {
      setMessage({
        text: err instanceof Error ? err.message : "Failed to restore post",
        type: "error",
      });
    }
  }

  
  // USER ACTIONS

  async function handleDeactivateUser(userGuid: string) {
    if (!window.confirm("Are you sure you want to deactivate this user? They will not be able to log in.")) return;
    try {
      await deactivateUser(userGuid);
      setMessage({ text: "User deactivated successfully", type: "success" });
      setUsers((prev) =>
        prev.map((u) => (u.userGuid === userGuid ? { ...u, isActive: false } : u))
      );
    } catch (err: unknown) {
      setMessage({
        text: err instanceof Error ? err.message : "Failed to deactivate user",
        type: "error",
      });
    }
  }

  async function handleReactivateUser(userGuid: string) {
    try {
      await reactivateUser(userGuid);
      setMessage({ text: "User reactivated successfully", type: "success" });
      setUsers((prev) =>
        prev.map((u) => (u.userGuid === userGuid ? { ...u, isActive: true } : u))
      );
    } catch (err: unknown) {
      setMessage({
        text: err instanceof Error ? err.message : "Failed to reactivate user",
        type: "error",
      });
    }
  }

  
  // MASTER DATA ACTIONS
  

  async function handleAddCategory(e: React.SyntheticEvent) {
    e.preventDefault();
    const trimmed = newCategoryName.trim();
    if (!trimmed) return;
    try {
      setIsSubmittingCategory(true);
      setCategoryModalError("");
      await createCategory(trimmed);
      setMessage({ text: `Category "${trimmed}" added successfully.`, type: "success" });
      setNewCategoryName("");
      setShowCategoryModal(false);
      const updatedCategories = await getAllCategories();
      setCategories(updatedCategories);
    } catch (err: unknown) {
      const errText = err instanceof Error ? err.message : "Failed to add category";
      setCategoryModalError(errText);
    } finally {
      setIsSubmittingCategory(false);
    }
  }

  async function handleAddContentType(e: React.SyntheticEvent) {
    e.preventDefault();
    const trimmed = newContentTypeName.trim();
    if (!trimmed) return;
    try {
      setIsSubmittingContentType(true);
      setContentTypeModalError("");
      await createContentType(trimmed);
      setMessage({ text: `Content type "${trimmed}" added successfully.`, type: "success" });
      setNewContentTypeName("");
      setShowContentTypeModal(false);
      const updatedContentTypes = await getAllContentTypes();
      setContentTypes(updatedContentTypes);
    } catch (err: unknown) {
      const errText = err instanceof Error ? err.message : "Failed to add content type";
      setContentTypeModalError(errText);
    } finally {
      setIsSubmittingContentType(false);
    }
  }


  // FILTERED DATA
  

  const filteredPosts = posts.filter((post) => {
    const matchesFilter =
      postFilter === "all"
        ? true
        : postFilter === "active"
        ? post.isActive && !post.isDeleted
        : !post.isActive || post.isDeleted;

    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.authorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.categoryName.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const filteredUsers = users.filter((user) => {
    const matchesFilter =
      userFilter === "all"
        ? true
        : userFilter === "active"
        ? user.isActive
        : !user.isActive;

    const matchesSearch =
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const filteredCategories = categories.filter((c) =>
    c.categoryName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredContentTypes = contentTypes.filter((ct) =>
    ct.contentTypeName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const activeListLength = {
    posts: filteredPosts.length,
    users: filteredUsers.length,
    categories: filteredCategories.length,
    "content-types": filteredContentTypes.length,
  }[activeTab];
  const pageCount = Math.max(1, Math.ceil(activeListLength / PAGE_SIZE));
  const visiblePage = Math.min(currentPage, pageCount);

  const activePostsCount = posts.filter((p) => p.isActive && !p.isDeleted).length;
  const removedPostsCount = posts.filter((p) => !p.isActive || p.isDeleted).length;

  const activeUsersCount = users.filter((u) => u.isActive).length;
  const deactivatedUsersCount = users.filter((u) => !u.isActive).length;

  return (
    <AdminLayout>
      {/* SIDEBAR NAVIGATION */}
      <Sidebar>
        <SidebarHeader>
          <SidebarTitle>Admin Panel</SidebarTitle>
          <SidebarSubtitle>Management</SidebarSubtitle>
        </SidebarHeader>

        <NavList>
          <NavItem
            $active={activeTab === "posts"}
            onClick={() => {
              setActiveTab("posts");
              setSearchQuery("");
            }}
          >
            <NavItemContent>
              <span>📄</span>
              <span>Posts</span>
            </NavItemContent>
            <NavBadge $active={activeTab === "posts"}>{posts.length}</NavBadge>
          </NavItem>

          <NavItem
            $active={activeTab === "users"}
            onClick={() => {
              setActiveTab("users");
              setSearchQuery("");
            }}
          >
            <NavItemContent>
              <span>👥</span>
              <span>Users</span>
            </NavItemContent>
            <NavBadge $active={activeTab === "users"}>{users.length}</NavBadge>
          </NavItem>

          <NavItem
            $active={activeTab === "categories"}
            onClick={() => {
              setActiveTab("categories");
              setSearchQuery("");
            }}
          >
            <NavItemContent>
              <span>🏷️</span>
              <span>Categories</span>
            </NavItemContent>
            <NavBadge $active={activeTab === "categories"}>{categories.length}</NavBadge>
          </NavItem>

          <NavItem
            $active={activeTab === "content-types"}
            onClick={() => {
              setActiveTab("content-types");
              setSearchQuery("");
            }}
          >
            <NavItemContent>
              <span>📑</span>
              <span>Content Types</span>
            </NavItemContent>
            <NavBadge $active={activeTab === "content-types"}>{contentTypes.length}</NavBadge>
          </NavItem>
        </NavList>

        <SidebarFooter>
          <LogoutSidebarButton onClick={handleAdminLogout}>
            <span>🚪</span> Logout Admin
          </LogoutSidebarButton>
        </SidebarFooter>
      </Sidebar>

      {/* MAIN CONTENT AREA */}
      <MainContent>
        {message && (
          <Alert $type={message.type}>
            <span>{message.text}</span>
            <button
              onClick={() => setMessage(null)}
              style={{ background: "none", border: "none", cursor: "pointer", color: "inherit", fontWeight: "bold" }}
            >
              ✕
            </button>
          </Alert>
        )}

        {loading ? (
          <p style={{ color: "var(--text-secondary)", padding: "40px 0", textAlign: "center" }}>
            Loading administration data...
          </p>
        ) : (
          <>
            {/* 1. POSTS TAB */}
            {activeTab === "posts" && (
              <>
                <ContentHeader>
                  <HeaderTitleGroup>
                    <ContentTitle>Posts Management</ContentTitle>
                    <ContentSubtitle>Manage all published and removed posts.</ContentSubtitle>
                  </HeaderTitleGroup>

                  <HeaderControls>
                    <SearchInput
                      placeholder="Search title, author..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    <FilterButtonsContainer>
                      <FilterButton
                        $active={postFilter === "all"}
                        onClick={() => setPostFilter("all")}
                      >
                        All ({posts.length})
                      </FilterButton>
                      <FilterButton
                        $active={postFilter === "active"}
                        onClick={() => setPostFilter("active")}
                      >
                        Active ({activePostsCount})
                      </FilterButton>
                      <FilterButton
                        $active={postFilter === "removed"}
                        onClick={() => setPostFilter("removed")}
                      >
                        Removed ({removedPostsCount})
                      </FilterButton>
                    </FilterButtonsContainer>
                  </HeaderControls>
                </ContentHeader>

                <TableCard>
                  <TableContainer>
                    <Table>
                      <thead>
                        <tr>
                          <Th style={{ width: "38%" }}>Title</Th>
                          <Th style={{ width: "16%" }}>Author</Th>
                          <Th style={{ width: "14%" }}>Category</Th>
                          <Th style={{ width: "14%" }}>Content Type</Th>
                          <Th style={{ width: "8%" }}>Status</Th>
                          <Th style={{ width: "10%", textAlign: "right" }}>Action</Th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredPosts.length === 0 ? (
                          <tr>
                            <Td colSpan={6} style={{ textAlign: "center", padding: "40px 20px", color: "var(--text-secondary)" }}>
                              No posts found matching filter.
                            </Td>
                          </tr>
                        ) : (
                          paginate(filteredPosts, visiblePage).map((post) => {
                            const isRemoved = !post.isActive || post.isDeleted;
                            return (
                              <tr key={post.postGuid}>
                                <Td>
                                  <PostTitleText title={post.title}>{post.title}</PostTitleText>
                                  {post.subtitle && (
                                    <PostSubtitleText title={post.subtitle}>
                                      {post.subtitle}
                                    </PostSubtitleText>
                                  )}
                                </Td>
                                <Td>{post.authorName}</Td>
                                <Td>{post.categoryName}</Td>
                                <Td>{post.contentTypeName}</Td>
                                <Td>
                                  <StatusBadge $variant={isRemoved ? "removed" : "active"}>
                                    {isRemoved ? "Removed" : "Active"}
                                  </StatusBadge>
                                </Td>
                                <Td style={{ textAlign: "right" }}>
                                  {isRemoved ? (
                                    <ActionButton
                                      $variant="success"
                                      onClick={() => handleRestorePost(post.postGuid)}
                                    >
                                      Restore
                                    </ActionButton>
                                  ) : (
                                    <ActionButton
                                      $variant="danger"
                                      onClick={() => handleRemovePost(post.postGuid)}
                                    >
                                      Remove
                                    </ActionButton>
                                  )}
                                </Td>
                              </tr>
                            );
                          })
                        )}
                      </tbody>
                    </Table>
                  </TableContainer>

                  {filteredPosts.length > 0 && (
                    <PaginationBar>
                      <span>
                        Showing {(visiblePage - 1) * PAGE_SIZE + 1}–{Math.min(visiblePage * PAGE_SIZE, filteredPosts.length)} of {filteredPosts.length} posts
                      </span>
                      <PaginationActions>
                        <PaginationButton disabled={visiblePage === 1} onClick={() => setCurrentPage(visiblePage - 1)}>
                          Previous
                        </PaginationButton>
                        {getVisiblePages(pageCount, visiblePage).map((pageNumber) => (
                          <PageNumberButton
                            key={pageNumber}
                            type="button"
                            $active={pageNumber === visiblePage}
                            aria-current={pageNumber === visiblePage ? "page" : undefined}
                            onClick={() => setCurrentPage(pageNumber)}
                          >
                            {pageNumber}
                          </PageNumberButton>
                        ))}
                        <PaginationButton disabled={visiblePage === pageCount} onClick={() => setCurrentPage(visiblePage + 1)}>
                          Next
                        </PaginationButton>
                      </PaginationActions>
                    </PaginationBar>
                  )}
                </TableCard>
              </>
            )}

            {/* 2. USERS TAB */}
            {activeTab === "users" && (
              <>
                <ContentHeader>
                  <HeaderTitleGroup>
                    <ContentTitle>Users Management</ContentTitle>
                    <ContentSubtitle>Manage registered accounts and login access.</ContentSubtitle>
                  </HeaderTitleGroup>

                  <HeaderControls>
                    <SearchInput
                      placeholder="Search name, email..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    <FilterButtonsContainer>
                      <FilterButton
                        $active={userFilter === "all"}
                        onClick={() => setUserFilter("all")}
                      >
                        All ({users.length})
                      </FilterButton>
                      <FilterButton
                        $active={userFilter === "active"}
                        onClick={() => setUserFilter("active")}
                      >
                        Active ({activeUsersCount})
                      </FilterButton>
                      <FilterButton
                        $active={userFilter === "deactivated"}
                        onClick={() => setUserFilter("deactivated")}
                      >
                        Deactivated ({deactivatedUsersCount})
                      </FilterButton>
                    </FilterButtonsContainer>
                  </HeaderControls>
                </ContentHeader>

                <TableCard>
                  <TableContainer>
                    <Table>
                      <thead>
                        <tr>
                          <Th style={{ width: "32%" }}>Name</Th>
                          <Th style={{ width: "38%" }}>Email</Th>
                          <Th style={{ width: "15%" }}>Status</Th>
                          <Th style={{ width: "15%", textAlign: "right" }}>Action</Th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredUsers.length === 0 ? (
                          <tr>
                            <Td colSpan={4} style={{ textAlign: "center", padding: "40px 20px", color: "var(--text-secondary)" }}>
                              No users found matching filter.
                            </Td>
                          </tr>
                        ) : (
                          paginate(filteredUsers, visiblePage).map((user) => {
                            const isAdminUser = user.email.toLowerCase() === "admin@writesphere.com";
                            return (
                              <tr key={user.userGuid}>
                                <Td style={{ fontWeight: 600, color: "var(--text-primary)" }}>{user.name}</Td>
                                <Td>{user.email}</Td>
                                <Td>
                                  {isAdminUser ? (
                                    <StatusBadge $variant="admin">Admin</StatusBadge>
                                  ) : user.isActive ? (
                                    <StatusBadge $variant="active">Active</StatusBadge>
                                  ) : (
                                    <StatusBadge $variant="removed">Deactivated</StatusBadge>
                                  )}
                                </Td>
                                <Td style={{ textAlign: "right" }}>
                                  {isAdminUser ? (
                                    <span style={{ fontSize: "12px", color: "var(--text-secondary)" }}>Protected</span>
                                  ) : user.isActive ? (
                                    <ActionButton
                                      $variant="danger"
                                      onClick={() => handleDeactivateUser(user.userGuid)}
                                    >
                                      Deactivate
                                    </ActionButton>
                                  ) : (
                                    <ActionButton
                                      $variant="success"
                                      onClick={() => handleReactivateUser(user.userGuid)}
                                    >
                                      Reactivate
                                    </ActionButton>
                                  )}
                                </Td>
                              </tr>
                            );
                          })
                        )}
                      </tbody>
                    </Table>
                  </TableContainer>

                  {filteredUsers.length > 0 && (
                    <PaginationBar>
                      <span>
                        Showing {(visiblePage - 1) * PAGE_SIZE + 1}–{Math.min(visiblePage * PAGE_SIZE, filteredUsers.length)} of {filteredUsers.length} users
                      </span>
                      <PaginationActions>
                        <PaginationButton disabled={visiblePage === 1} onClick={() => setCurrentPage(visiblePage - 1)}>
                          Previous
                        </PaginationButton>
                        {getVisiblePages(pageCount, visiblePage).map((pageNumber) => (
                          <PageNumberButton
                            key={pageNumber}
                            type="button"
                            $active={pageNumber === visiblePage}
                            aria-current={pageNumber === visiblePage ? "page" : undefined}
                            onClick={() => setCurrentPage(pageNumber)}
                          >
                            {pageNumber}
                          </PageNumberButton>
                        ))}
                        <PaginationButton disabled={visiblePage === pageCount} onClick={() => setCurrentPage(visiblePage + 1)}>
                          Next
                        </PaginationButton>
                      </PaginationActions>
                    </PaginationBar>
                  )}
                </TableCard>
              </>
            )}

            {/* 3. CATEGORIES MASTER DATA TAB */}
            {activeTab === "categories" && (
              <>
                <ContentHeader>
                  <HeaderTitleGroup>
                    <ContentTitle>Categories Master Data</ContentTitle>
                    <ContentSubtitle>Manage categories available for articles and blogs.</ContentSubtitle>
                  </HeaderTitleGroup>

                  <HeaderControls>
                    <SearchInput
                      placeholder="Search categories..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    <PrimaryButton onClick={() => setShowCategoryModal(true)}>
                      + Add Category
                    </PrimaryButton>
                  </HeaderControls>
                </ContentHeader>

                <TableCard>
                  <TableContainer>
                    <Table>
                      <thead>
                        <tr>
                          <Th style={{ width: "80px" }}>#</Th>
                          <Th>Category Name</Th>
                          <Th style={{ width: "120px", textAlign: "right" }}>Status</Th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredCategories.length === 0 ? (
                          <tr>
                            <Td colSpan={3} style={{ textAlign: "center", padding: "40px 20px", color: "var(--text-secondary)" }}>
                              No categories found.
                            </Td>
                          </tr>
                        ) : (
                          paginate(filteredCategories, visiblePage).map((cat, idx) => (
                            <tr key={cat.categoryGuid}>
                              <Td style={{ color: "var(--text-secondary)" }}>{(visiblePage - 1) * PAGE_SIZE + idx + 1}</Td>
                              <Td style={{ fontWeight: 600, color: "var(--text-primary)" }}>{cat.categoryName}</Td>
                              <Td style={{ textAlign: "right" }}>
                                <StatusBadge $variant="active">Active</StatusBadge>
                              </Td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </Table>
                  </TableContainer>

                  {filteredCategories.length > 0 && (
                    <PaginationBar>
                      <span>
                        Showing {(visiblePage - 1) * PAGE_SIZE + 1}–{Math.min(visiblePage * PAGE_SIZE, filteredCategories.length)} of {filteredCategories.length} categories
                      </span>
                      <PaginationActions>
                        <PaginationButton disabled={visiblePage === 1} onClick={() => setCurrentPage(visiblePage - 1)}>
                          Previous
                        </PaginationButton>
                        {getVisiblePages(pageCount, visiblePage).map((pageNumber) => (
                          <PageNumberButton
                            key={pageNumber}
                            type="button"
                            $active={pageNumber === visiblePage}
                            aria-current={pageNumber === visiblePage ? "page" : undefined}
                            onClick={() => setCurrentPage(pageNumber)}
                          >
                            {pageNumber}
                          </PageNumberButton>
                        ))}
                        <PaginationButton disabled={visiblePage === pageCount} onClick={() => setCurrentPage(visiblePage + 1)}>
                          Next
                        </PaginationButton>
                      </PaginationActions>
                    </PaginationBar>
                  )}
                </TableCard>
              </>
            )}

            {/* 4. CONTENT TYPES MASTER DATA TAB */}
            {activeTab === "content-types" && (
              <>
                <ContentHeader>
                  <HeaderTitleGroup>
                    <ContentTitle>Content Types Master Data</ContentTitle>
                    <ContentSubtitle>Manage content types (Article, Guide, Tutorial, etc.).</ContentSubtitle>
                  </HeaderTitleGroup>

                  <HeaderControls>
                    <SearchInput
                      placeholder="Search content types..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    <PrimaryButton onClick={() => setShowContentTypeModal(true)}>
                      + Add Content Type
                    </PrimaryButton>
                  </HeaderControls>
                </ContentHeader>

                <TableCard>
                  <TableContainer>
                    <Table>
                      <thead>
                        <tr>
                          <Th style={{ width: "80px" }}>#</Th>
                          <Th>Content Type Name</Th>
                          <Th style={{ width: "120px", textAlign: "right" }}>Status</Th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredContentTypes.length === 0 ? (
                          <tr>
                            <Td colSpan={3} style={{ textAlign: "center", padding: "40px 20px", color: "var(--text-secondary)" }}>
                              No content types found.
                            </Td>
                          </tr>
                        ) : (
                          paginate(filteredContentTypes, visiblePage).map((ct, idx) => (
                            <tr key={ct.contentTypeGuid}>
                              <Td style={{ color: "var(--text-secondary)" }}>{(visiblePage - 1) * PAGE_SIZE + idx + 1}</Td>
                              <Td style={{ fontWeight: 600, color: "var(--text-primary)" }}>{ct.contentTypeName}</Td>
                              <Td style={{ textAlign: "right" }}>
                                <StatusBadge $variant="active">Active</StatusBadge>
                              </Td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </Table>
                  </TableContainer>

                  {filteredContentTypes.length > 0 && (
                    <PaginationBar>
                      <span>
                        Showing {(visiblePage - 1) * PAGE_SIZE + 1}–{Math.min(visiblePage * PAGE_SIZE, filteredContentTypes.length)} of {filteredContentTypes.length} content types
                      </span>
                      <PaginationActions>
                        <PaginationButton disabled={visiblePage === 1} onClick={() => setCurrentPage(visiblePage - 1)}>
                          Previous
                        </PaginationButton>
                        {getVisiblePages(pageCount, visiblePage).map((pageNumber) => (
                          <PageNumberButton
                            key={pageNumber}
                            type="button"
                            $active={pageNumber === visiblePage}
                            aria-current={pageNumber === visiblePage ? "page" : undefined}
                            onClick={() => setCurrentPage(pageNumber)}
                          >
                            {pageNumber}
                          </PageNumberButton>
                        ))}
                        <PaginationButton disabled={visiblePage === pageCount} onClick={() => setCurrentPage(visiblePage + 1)}>
                          Next
                        </PaginationButton>
                      </PaginationActions>
                    </PaginationBar>
                  )}
                </TableCard>
              </>
            )}
          </>
        )}
      </MainContent>

      {/* ADD CATEGORY MODAL */}
      {showCategoryModal && (
        <ModalOverlay
          onClick={() => {
            setShowCategoryModal(false);
            setNewCategoryName("");
            setCategoryModalError("");
          }}
        >
          <ModalContent onClick={(e) => e.stopPropagation()}>
            <ModalTitle>Add New Category</ModalTitle>
            <ModalForm onSubmit={handleAddCategory}>
              {categoryModalError && (
                <ModalErrorMessage>{categoryModalError}</ModalErrorMessage>
              )}
              <ModalInput
                placeholder="Enter category name (e.g., Technology)"
                value={newCategoryName}
                onChange={(e) => {
                  setNewCategoryName(e.target.value);
                  if (categoryModalError) setCategoryModalError("");
                }}
                autoFocus
                required
              />
              <ModalActions>
                <SecondaryButton
                  type="button"
                  onClick={() => {
                    setShowCategoryModal(false);
                    setNewCategoryName("");
                    setCategoryModalError("");
                  }}
                >
                  Cancel
                </SecondaryButton>
                <PrimaryButton type="submit" disabled={isSubmittingCategory}>
                  {isSubmittingCategory ? "Saving..." : "Save Category"}
                </PrimaryButton>
              </ModalActions>
            </ModalForm>
          </ModalContent>
        </ModalOverlay>
      )}

      {/* ADD CONTENT TYPE MODAL */}
      {showContentTypeModal && (
        <ModalOverlay
          onClick={() => {
            setShowContentTypeModal(false);
            setNewContentTypeName("");
            setContentTypeModalError("");
          }}
        >
          <ModalContent onClick={(e) => e.stopPropagation()}>
            <ModalTitle>Add New Content Type</ModalTitle>
            <ModalForm onSubmit={handleAddContentType}>
              {contentTypeModalError && (
                <ModalErrorMessage>{contentTypeModalError}</ModalErrorMessage>
              )}
              <ModalInput
                placeholder="Enter content type name (e.g., Deep Dive)"
                value={newContentTypeName}
                onChange={(e) => {
                  setNewContentTypeName(e.target.value);
                  if (contentTypeModalError) setContentTypeModalError("");
                }}
                autoFocus
                required
              />
              <ModalActions>
                <SecondaryButton
                  type="button"
                  onClick={() => {
                    setShowContentTypeModal(false);
                    setNewContentTypeName("");
                    setContentTypeModalError("");
                  }}
                >
                  Cancel
                </SecondaryButton>
                <PrimaryButton type="submit" disabled={isSubmittingContentType}>
                  {isSubmittingContentType ? "Saving..." : "Save Content Type"}
                </PrimaryButton>
              </ModalActions>
            </ModalForm>
          </ModalContent>
        </ModalOverlay>
      )}
    </AdminLayout>
  );
}

export default AdminPage;
