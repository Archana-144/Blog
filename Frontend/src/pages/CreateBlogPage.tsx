import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

import {
  createPost,
  type CreatePostData,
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
  DraftButton,
  PublishButton,
  ErrorMessage,
  SuccessMessage,
  HelperText,
} from "./CreateBlogPage.styles";



// COMPONENT

function CreateBlogPage() {
  const navigate = useNavigate();
  const user = getLoggedInUser();

  useEffect(() => {
    if (user?.isAdmin) {
      navigate("/admin");
    }
  }, [user, navigate]);


  // FORM STATE


  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [categoryGuid, setCategoryGuid] = useState("");
  const [contentTypeGuid, setContentTypeGuid] = useState("");
  const [content, setContent] = useState("");
  const [visibility, setVisibility] = useState("Public");
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState("");
  const [contentTab, setContentTab] = useState<"write" | "preview">("write");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

 
  // MASTER DATA

  const [categories, setCategories] = useState<Category[]>([]);
  const [contentTypes, setContentTypes] = useState<ContentType[]>([]);

  // UI STATE

  const [loading, setLoading] = useState(false);
  const [loadingMasters, setLoadingMasters] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Check login
  useEffect(() => {
    if (!user) {
      navigate("/login");
    }
  }, [navigate, user]);

  // Load categories and content types
  useEffect(() => {
    async function loadMasterData() {
      try {
        setLoadingMasters(true);
        const [categoryData, contentTypeData] = await Promise.all([
          getCategories(),
          getContentTypes(),
        ]);
        setCategories(categoryData);
        setContentTypes(contentTypeData);
      } catch (err) {
        setError("Failed to load categories and content types.");
      } finally {
        setLoadingMasters(false);
      }
    }
    loadMasterData();
  }, []);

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
    const selectedFile = event.target.files?.[0];
    if (!selectedFile) {
      setImage(null);
      setImagePreview("");
      return;
    }
    setImage(selectedFile);
    const previewUrl = URL.createObjectURL(selectedFile);
    setImagePreview(previewUrl);
  }

  function handleRemoveImage() {
    setImage(null);
    setImagePreview("");
  }

  async function handleSubmit(
    e: React.SyntheticEvent | React.MouseEvent,
    submittedStatus = "Published"
  ) {
    e.preventDefault();

    if (!user) {
      navigate("/login");
      return;
    }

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
      setLoading(true);
      setError("");
      setSuccess("");

      const postData: CreatePostData = {
        authorGuid: user.userGuid,
        title: title.trim(),
        subtitle: subtitle.trim(),
        categoryGuid,
        contentTypeGuid,
        content: content.trim(),
        visibility,
        status: submittedStatus,
        image,
      };

      await createPost(postData);

      if (submittedStatus === "Draft") {
        setSuccess("Your blog has been saved as a draft.");
      } else {
        setSuccess("Your blog has been published successfully.");
      }

      setTimeout(() => {
        navigate("/");
      }, 1000);
    } catch (err) {
      setError("Failed to create the blog. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (loadingMasters) {
    return (
      <Page>
        <SubtitleText>Loading...</SubtitleText>
      </Page>
    );
  }

  return (
    <Page>
      <Header>
        <Title>Create Blog</Title>
        <SubtitleText>
          Share your ideas, experiences and stories with the WriteSphere community.
        </SubtitleText>
      </Header>

      <Form onSubmit={(e) => handleSubmit(e, "Published")}>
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
                👀 Preview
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
            <option value="Public">Public</option>
            <option value="Private">Private</option>
          </Select>
        </FieldGroup>

        {/* IMAGE */}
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
              <ImagePreview src={imagePreview} alt="Selected cover" />
            )}
            <HelperText>
              Upload a JPG, PNG, or WebP image to make your post stand out.
            </HelperText>
          </ImageUploadContainer>
        </FieldGroup>

        {/* ERROR */}
        {error && <ErrorMessage>{error}</ErrorMessage>}

        {/* SUCCESS */}
        {success && <SuccessMessage>{success}</SuccessMessage>}

        {/* BUTTONS */}
        <ButtonSection>
          <DraftButton
            type="button"
            disabled={loading}
            onClick={(event) => handleSubmit(event, "Draft")}
          >
            Save Draft
          </DraftButton>

          <PublishButton
            type="button"
            disabled={loading}
            onClick={(event) => handleSubmit(event, "Published")}
          >
            {loading ? "Saving..." : "Publish"}
          </PublishButton>
        </ButtonSection>
      </Form>
    </Page>
  );
}

export default CreateBlogPage;