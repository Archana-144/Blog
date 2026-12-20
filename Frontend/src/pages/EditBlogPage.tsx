import { useEffect, useState, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  getPostByGuid,
  editPost,
  updatePostState,
  getPostImageUrl,
  type EditPostData,
} from "../services/postService";

import {
  getCategories,
  type Category,
} from "../services/categoryService";

import {
  getContentTypes,
  type ContentType,
} from "../services/contentTypeService";

import { getLoggedInUser } from "../services/authService";

import {
  Page,
  Header,
  BackLink,
  Title,
  SubtitleText,
  Form,
  FieldGroup,
  Label,
  Required,
  Input,
  Select,
  EditorHeader,
  TabGroup,
  TabButton,
  Toolbar,
  ToolButton,
  ToolbarDivider,
  TextArea,
  HtmlPreviewBox,
  ImageUploadContainer,
  FileInputWrapper,
  FileUploadButton,
  RemoveImageButton,
  ImagePreview,
  ButtonSection,
  CancelButton,
  SaveButton,
  ErrorMessage,
  SuccessMessage,
  HelperText,
} from "./EditBlogPage.styles";


// =========================
// COMPONENT
// =========================

function EditBlogPage() {
  const { postGuid } = useParams<{ postGuid: string }>();
  const navigate = useNavigate();
  const user = getLoggedInUser();

  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [categoryGuid, setCategoryGuid] = useState("");
  const [contentTypeGuid, setContentTypeGuid] = useState("");
  const [content, setContent] = useState("");
  const [visibility, setVisibility] = useState("Public");
  const [status, setStatus] = useState("Published");
  const [originalStatus, setOriginalStatus] = useState("Published");
  const [imageUrl, setImageUrl] = useState("");

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState("");
  const [contentTab, setContentTab] = useState<"write" | "preview">("write");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const [categories, setCategories] = useState<Category[]>([]);
  const [contentTypes, setContentTypes] = useState<ContentType[]>([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [unauthorized, setUnauthorized] = useState(false);

  // Check login
  useEffect(() => {
    if (!user) {
      navigate("/login");
    }
  }, [user, navigate]);

  // Load post details and master data
  useEffect(() => {
    if (!postGuid || !user) return;

    async function loadData() {
      try {
        setLoading(true);
        setError("");

        const [catData, typeData, postData] = await Promise.all([
          getCategories(),
          getContentTypes(),
          getPostByGuid(postGuid!, user!.userGuid),
        ]);

        if (!postData) {
          setError("Post not found.");
          setLoading(false);
          return;
        }

        // Author ownership validation
        if (postData.authorGuid !== user!.userGuid) {
          setUnauthorized(true);
          setError("You are not authorized to edit this blog post.");
          setLoading(false);
          return;
        }

        setCategories(catData);
        setContentTypes(typeData);

        setTitle(postData.title);
        setSubtitle(postData.subtitle || "");
        setCategoryGuid(postData.categoryGuid);
        setContentTypeGuid(postData.contentTypeGuid);
        setContent(postData.content);
        setImageUrl(postData.imageUrl || "");
        if (postData.imageUrl) {
          setImagePreview(getPostImageUrl(postData.imageUrl));
        }

        const postVis = (postData as any).visibility || "Public";
        const postStat = (postData as any).status || "Published";
        setVisibility(postVis);
        setStatus(postStat);
        setOriginalStatus(postStat);
      } catch (err: any) {
        console.error("Failed to load post for editing", err);
        setError(err.message || "Failed to load blog post.");
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [postGuid, user?.userGuid]);

  // Rich Text Editor insertion helper
  function insertHtmlTag(openTag: string, closeTag = "") {
    if (!textareaRef.current) return;
    const textarea = textareaRef.current;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = content.substring(start, end);
    const replacement = `${openTag}${selectedText}${closeTag}`;
    const newContent = content.substring(0, start) + replacement + content.substring(end);
    setContent(newContent);
    setTimeout(() => {
      textarea.focus();
      const cursorIndex = start + openTag.length + selectedText.length;
      textarea.setSelectionRange(cursorIndex, cursorIndex);
    }, 0);
  }

  function handleImageChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  }

  function handleRemoveImage() {
    setImageFile(null);
    setImagePreview("");
    setImageUrl("");
  }

  async function handleSubmit(e: React.SyntheticEvent) {
    e.preventDefault();

    if (!user || !postGuid) {
      navigate("/login");
      return;
    }

    // Validation
    if (!title.trim()) {
      setError("Title is required.");
      return;
    }

    if (!categoryGuid) {
      setError("Please select a category.");
      return;
    }

    if (!contentTypeGuid) {
      setError("Please select a content type.");
      return;
    }

    if (!content.trim()) {
      setError("Content is required.");
      return;
    }

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const postData: EditPostData = {
        authorGuid: user.userGuid,
        title: title.trim(),
        subtitle: subtitle.trim() || null,
        categoryGuid,
        contentTypeGuid,
        content: content.trim(),
        imageUrl: imageUrl.trim() || null,
        image: imageFile,
      };

      // 1. Update post content, metadata & cover image
      await editPost(postGuid, postData);

      // 2. Update post visibility & status
      await updatePostState(postGuid, user.userGuid, visibility, status);

      setSuccess("Your blog has been updated successfully.");

      setTimeout(() => {
        navigate("/profile");
      }, 1200);
    } catch (err: any) {
      console.error("Failed to update blog", err);
      setError(err.message || "Failed to update blog. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <Page>
        <SubtitleText>Loading post details...</SubtitleText>
      </Page>
    );
  }

  if (unauthorized) {
    return (
      <Page>
        <ErrorMessage>
          You are not authorized to edit this post because you are not its author.
        </ErrorMessage>
        <p style={{ marginTop: 20 }}>
          <BackLink to="/profile">← Return to your profile</BackLink>
        </p>
      </Page>
    );
  }

  return (
    <Page>
      <Header>
        <BackLink to="/profile">← Back to Profile</BackLink>
        <Title>Edit Blog</Title>
        <SubtitleText>
          Update your story, modify visibility, or publish your draft.
        </SubtitleText>
      </Header>

      <Form onSubmit={handleSubmit}>
        {/* TITLE */}
        <FieldGroup>
          <Label>
            Title <Required>*</Required>
          </Label>
          <Input
            type="text"
            placeholder="Enter your blog title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </FieldGroup>

        {/* SUBTITLE */}
        <FieldGroup>
          <Label>Subtitle</Label>
          <Input
            type="text"
            placeholder="Add a short description"
            value={subtitle}
            onChange={(e) => setSubtitle(e.target.value)}
          />
        </FieldGroup>

        {/* CATEGORY */}
        <FieldGroup>
          <Label>
            Category <Required>*</Required>
          </Label>
          <Select
            value={categoryGuid}
            onChange={(e) => setCategoryGuid(e.target.value)}
          >
            <option value="">Select category</option>
            {categories.map((cat) => (
              <option key={cat.categoryGuid} value={cat.categoryGuid}>
                {cat.categoryName}
              </option>
            ))}
          </Select>
        </FieldGroup>

        {/* CONTENT TYPE */}
        <FieldGroup>
          <Label>
            Content Type <Required>*</Required>
          </Label>
          <Select
            value={contentTypeGuid}
            onChange={(e) => setContentTypeGuid(e.target.value)}
          >
            <option value="">Select content type</option>
            {contentTypes.map((type) => (
              <option key={type.contentTypeGuid} value={type.contentTypeGuid}>
                {type.contentTypeName}
              </option>
            ))}
          </Select>
        </FieldGroup>

        {/* CONTENT (RICH HTML EDITOR) */}
        <FieldGroup>
          <EditorHeader>
            <Label style={{ margin: 0 }}>
              Content <Required>*</Required>
            </Label>
            <TabGroup>
              <TabButton
                type="button"
                $active={contentTab === "write"}
                onClick={() => setContentTab("write")}
              >
                ✏️ Write
              </TabButton>
              <TabButton
                type="button"
                $active={contentTab === "preview"}
                onClick={() => setContentTab("preview")}
              >
                👁️ Preview
              </TabButton>
            </TabGroup>
          </EditorHeader>

          {contentTab === "write" ? (
            <>
              <Toolbar>
                <ToolButton type="button" onClick={() => insertHtmlTag("<b>", "</b>")} title="Bold">
                  <b>B</b>
                </ToolButton>
                <ToolButton type="button" onClick={() => insertHtmlTag("<i>", "</i>")} title="Italic">
                  <i>I</i>
                </ToolButton>
                <ToolButton type="button" onClick={() => insertHtmlTag("<u>", "</u>")} title="Underline">
                  <u>U</u>
                </ToolButton>
                <ToolButton type="button" onClick={() => insertHtmlTag("<s>", "</s>")} title="Strikethrough">
                  <s>S</s>
                </ToolButton>
                <ToolbarDivider />
                <ToolButton type="button" onClick={() => insertHtmlTag("<h1>", "</h1>")} title="Heading 1">
                  H1
                </ToolButton>
                <ToolButton type="button" onClick={() => insertHtmlTag("<h2>", "</h2>")} title="Heading 2">
                  H2
                </ToolButton>
                <ToolButton type="button" onClick={() => insertHtmlTag("<h3>", "</h3>")} title="Heading 3">
                  H3
                </ToolButton>
                <ToolbarDivider />
                <ToolButton type="button" onClick={() => insertHtmlTag("<p>", "</p>")} title="Paragraph">
                  ¶
                </ToolButton>
                <ToolButton type="button" onClick={() => insertHtmlTag("<blockquote>\n  ", "\n</blockquote>")} title="Quote">
                  “”
                </ToolButton>
                <ToolButton type="button" onClick={() => insertHtmlTag("<ul>\n  <li>", "</li>\n</ul>")} title="Bullet List">
                  • List
                </ToolButton>
                <ToolButton type="button" onClick={() => insertHtmlTag("<ol>\n  <li>", "</li>\n</ol>")} title="Numbered List">
                  1. List
                </ToolButton>
                <ToolbarDivider />
                <ToolButton type="button" onClick={() => insertHtmlTag("<code>", "</code>")} title="Inline Code">
                  &lt;/&gt;
                </ToolButton>
                <ToolButton type="button" onClick={() => insertHtmlTag("<pre><code>\n", "\n</code></pre>")} title="Code Block">
                  Block
                </ToolButton>
                <ToolButton type="button" onClick={() => insertHtmlTag('<a href="https://" target="_blank">', "</a>")} title="Link">
                  🔗 Link
                </ToolButton>
                <ToolButton type="button" onClick={() => insertHtmlTag("<hr />\n")} title="Horizontal Line">
                  — Line
                </ToolButton>
              </Toolbar>

              <TextArea
                ref={textareaRef}
                placeholder="Write your blog content here in HTML or plain text..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
            </>
          ) : (
            <HtmlPreviewBox
              dangerouslySetInnerHTML={{
                __html: content.trim() ? content : "<em>No content to preview yet.</em>",
              }}
            />
          )}
          <HelperText>
            Use the toolbar or write standard HTML tags (such as &lt;h2&gt;, &lt;p&gt;, &lt;blockquote&gt;, &lt;ul&gt;, &lt;pre&gt;).
          </HelperText>
        </FieldGroup>

        {/* VISIBILITY */}
        <FieldGroup>
          <Label>
            Visibility <Required>*</Required>
          </Label>
          <Select
            value={visibility}
            onChange={(e) => setVisibility(e.target.value)}
          >
            <option value="Public">Public (Visible to everyone)</option>
            <option value="Private">Private (Visible only to you)</option>
          </Select>
        </FieldGroup>

        {/* STATUS */}
        <FieldGroup>
          <Label>
            Publication Status <Required>*</Required>
          </Label>
          <Select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="Published">Published</option>
            {originalStatus === "Draft" && (
              <option value="Draft">Draft</option>
            )}
          </Select>
          {originalStatus === "Published" && (
            <HelperText>
              Note: Published posts cannot be converted back to drafts.
            </HelperText>
          )}
        </FieldGroup>

        {/* COVER IMAGE */}
        <FieldGroup>
          <Label>Cover Image</Label>
          <ImageUploadContainer>
            <FileInputWrapper>
              <FileUploadButton>
                📁 {imagePreview ? "Change Cover Image" : "Upload Cover Image"}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                />
              </FileUploadButton>
              {imagePreview && (
                <RemoveImageButton type="button" onClick={handleRemoveImage}>
                  🗑️ Remove Image
                </RemoveImageButton>
              )}
            </FileInputWrapper>
            {imagePreview && (
              <ImagePreview src={imagePreview} alt="Cover preview" />
            )}
            <HelperText>
              Upload a JPG, PNG, or WebP image to replace or add a cover photo.
            </HelperText>
          </ImageUploadContainer>
        </FieldGroup>

        {error && <ErrorMessage>{error}</ErrorMessage>}
        {success && <SuccessMessage>{success}</SuccessMessage>}

        <ButtonSection>
          <CancelButton to="/profile">Cancel</CancelButton>
          <SaveButton type="submit" disabled={saving}>
            {saving ? "Saving Changes..." : "Save Changes"}
          </SaveButton>
        </ButtonSection>
      </Form>
    </Page>
  );
}

export default EditBlogPage;
