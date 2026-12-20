import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { getLoggedInUser } from "../services/authService";

import PostCard from "../components/PostCard";
import type { Post } from "../types/Post";

import {
  getRandomFeed,
  getFollowingFeed,
  searchPosts,
} from "../services/postService";

import {
  getCategories,
  type Category,
} from "../services/categoryService";

import {
  getContentTypes,
  type ContentType,
} from "../services/contentTypeService";

import {
  Page,
  Hero,
  HeroTitle,
  HeroSubtitle,
  FeedTabs,
  FeedTab,
  SearchSection,
  SearchBox,
  SearchButton,
  FilterSection,
  FilterSelect,
  PostGrid,
  Message,
} from "./HomePage.styles";

function HomePage() {
  
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const user = getLoggedInUser();
  const activeFeed = user && searchParams.get("feed") === "following"
    ? "following": "random";
    
  const userGuid = user?.userGuid;
  const submittedSearch = searchParams.get("q")?.trim() ?? "";

  useEffect(() => {
    if (user?.isAdmin) {
      navigate("/admin");
    }
  }, [user, navigate]);

  const [posts, setPosts] = useState<Post[]>([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [searchText, setSearchText] = useState(searchParams.get("q") ?? "");

  const [categories, setCategories] = useState<Category[]>([]);

  const [contentTypes, setContentTypes] = useState<ContentType[]>([]);

  const [selectedCategory, setSelectedCategory] =
    useState("");

  const [selectedContentType, setSelectedContentType] =
    useState("");

  const [sortBy, setSortBy] = useState("latest");

  // Load posts whenever filters change
  useEffect(() => {
    async function loadPosts() {
      try {
        setLoading(true);
        setError("");

          const data = 
          activeFeed === "following" && userGuid
          ? await getFollowingFeed(
            userGuid,
              selectedCategory,
              selectedContentType,
              sortBy,
              submittedSearch || undefined
            )
          : submittedSearch
            ? await searchPosts(submittedSearch, userGuid)

          : await getRandomFeed(
              selectedCategory,
              selectedContentType,
              sortBy
            );

        setPosts(data);
      } catch {
        setError("Failed to load posts.");
      } finally {
        setLoading(false);
      }
    }

    loadPosts();
  }, [
    selectedCategory,
    selectedContentType,
    sortBy,
    activeFeed,
    userGuid,
    submittedSearch,
  ]);

  function handleFeedChange(feed: "random" | "following") 
  {
    const nextParams = new URLSearchParams(searchParams);
    if (feed === "following") nextParams.set("feed", feed);
    else nextParams.delete("feed");
    setSearchParams(nextParams);
  }

  // Load categories and content types
  useEffect(() => {
    async function loadFilters() {
      try {
        const [ categoryData, contentTypeData, ] = await Promise.all
             
       ([
          getCategories(),
          getContentTypes(),
        ]);

        setCategories(categoryData);
        setContentTypes(contentTypeData);
      } catch (error) {
        console.error(
          "Failed to load filters",
          error
        );
      }
    }

    loadFilters();
  }, []);

  // Keyword search
  async function handleSearch() {
    const nextParams = new URLSearchParams(searchParams);
    if (searchText.trim()) nextParams.set("q", searchText.trim());
    else nextParams.delete("q");
    setSearchParams(nextParams);
  }

  return (
    <Page>

      <Hero>
        <HeroTitle>
          THE WRITESPHERE COMMUNITY
        </HeroTitle>

        <HeroSubtitle>
          Ideas worth reading, stories worth sharing.
        </HeroSubtitle>
      </Hero>

      {user && (
        <FeedTabs role="tablist" aria-label="Post feed">
          <FeedTab
            type="button"
            role="tab"
            aria-selected={activeFeed === "random"}
            $active={activeFeed === "random"}
            onClick={() => handleFeedChange("random")}
          >
            Random Feed
          </FeedTab>
          <FeedTab
            type="button"
            role="tab"
            aria-selected={activeFeed === "following"}
            $active={activeFeed === "following"}
            onClick={() => handleFeedChange("following")}
          >
            Following
          </FeedTab>
        </FeedTabs>
      )}

      {/* Search */}
      <SearchSection>
        <SearchBox
          type="text"
          placeholder="Search blogs..."
          value={searchText}
          onChange={(event) =>
            setSearchText(event.target.value)
          }
        />

        <SearchButton onClick={handleSearch}>
          Search
        </SearchButton>
      </SearchSection>

      {/* Filters */}
      <FilterSection>

       { /*category*/}

        <FilterSelect
          value={selectedCategory}
          onChange={(event) =>
            setSelectedCategory(
              event.target.value
            )
          }
        >
          <option value="">
            All Categories
          </option>

          {categories.map((category) => (
            <option
              key={category.categoryGuid}
              value={category.categoryGuid}
            >
              {category.categoryName}
            </option>
          ))}
        </FilterSelect>

        {/* Content Type */}
        <FilterSelect
          value={selectedContentType}
          onChange={(event) =>
            setSelectedContentType(
              event.target.value
            )
          }
        >
          <option value="">
            All Content Types
          </option>

          {contentTypes.map((contentType) => (
            <option
              key={contentType.contentTypeGuid}
              value={contentType.contentTypeGuid}
            >
              {contentType.contentTypeName}
            </option>
          ))}
        </FilterSelect>

        {/* Sort */}
        <FilterSelect
          value={sortBy}
          onChange={(event) =>
            setSortBy(event.target.value)
          }
        >
          <option value="latest">
            Latest
          </option>

          <option value="oldest">
            Oldest
          </option>
        </FilterSelect>

      </FilterSection>

      {/* Loading */}
      {loading && (
        <Message>
          Loading posts...
        </Message>
      )}

      {/* Error */}
      {error && (
        <Message>
          {error}
        </Message>
      )}

      {/* Posts */}

      {!loading && !error && (
        <PostGrid>
          {posts.map((post) => (
            <PostCard
              key={post.postGuid}
              post={post}
            />
          ))}
        </PostGrid>
      )}

    </Page>
  );
}

export default HomePage;