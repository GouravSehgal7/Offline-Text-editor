"use client";

import { Editor } from "@tiptap/react";
import { useState, useCallback, useRef } from "react";

interface ToolbarProps {
  editor: Editor;
  onSave: () => void;
  fileName: string | null;
  isModified: boolean;
  onMenuClick: () => void;
}

const COLORS = [
  "#000000", "#ef4444", "#f97316", "#eab308",
  "#22c55e", "#3b82f6", "#8b5cf6", "#ec4899",
  "#6b7280", "#78716c", "#dc2626", "#ea580c",
  "#ca8a04", "#16a34a", "#2563eb", "#7c3aed",
];

const FONT_FAMILIES = [
  { label: "Default", value: "" },
  { label: "Sans Serif", value: "Inter, sans-serif" },
  { label: "Serif", value: "Georgia, serif" },
  { label: "Monospace", value: "Fira Code, monospace" },
  { label: "Cursive", value: "Brush Script MT, cursive" },
  { label: "Arial", value: "Arial, sans-serif" },
  { label: "Courier", value: "Courier New, monospace" },
  { label: "Verdana", value: "Verdana, sans-serif" },
];

const FONT_SIZES = ["12px", "14px", "16px", "18px", "20px", "24px", "28px", "32px", "36px", "48px"];

function ToolbarButton({
  onClick,
  active = false,
  disabled = false,
  title,
  children,
}: {
  onClick: () => void;
  active?: boolean;
  disabled?: boolean;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      title={title}
      className={`p-1.5 rounded text-sm font-medium transition-colors
        ${active ? "bg-accent text-white" : "text-foreground hover:bg-hover-bg"}
        ${disabled ? "opacity-40 cursor-not-allowed" : "cursor-pointer"}`}
    >
      {children}
    </button>
  );
}

function ToolbarDivider() {
  return <div className="w-px h-6 bg-border mx-1 shrink-0" />;
}

function SaveButton({
  onClick,
  className = "",
}: {
  onClick: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-4 py-1.5 text-sm font-medium bg-accent text-white rounded hover:bg-accent-hover transition-colors cursor-pointer shrink-0 ${className}`}
      title="Save (Ctrl+S)"
    >
      Save
    </button>
  );
}

function Dropdown({
  trigger,
  children,
  align = "left",
}: {
  trigger: React.ReactNode;
  children: React.ReactNode;
  align?: "left" | "right";
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  return (
    <div className="relative" ref={ref}>
      <div onClick={() => setOpen(!open)} className="cursor-pointer">
        {trigger}
      </div>
      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div
            className={`absolute top-full mt-1 z-20 bg-white border border-border rounded-lg shadow-lg py-1 min-w-[140px] ${
              align === "right" ? "right-0" : "left-0"
            }`}
          >
            {children}
          </div>
        </>
      )}
    </div>
  );
}

export default function Toolbar({
  editor,
  onSave,
  fileName,
  isModified,
  onMenuClick,
}: ToolbarProps) {
  const setLink = useCallback(() => {
    const previousUrl = editor.getAttributes("link").href;
    const url = window.prompt("Enter URL:", previousUrl);
    if (url === null) return;
    if (url === "") {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
      return;
    }
    editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
  }, [editor]);

  const addImage = useCallback(() => {
    const url = window.prompt("Enter image URL:");
    if (url) {
      editor.chain().focus().setImage({ src: url }).run();
    }
  }, [editor]);

  const setFontSize = useCallback(
    (size: string) => {
      editor.chain().focus().setMark("textStyle", { fontSize: size }).run();
    },
    [editor]
  );

  return (
    <div className="flex flex-col gap-1 md:flex-row md:flex-wrap md:items-center md:gap-0.5 px-2 py-1.5 md:px-3 md:py-2 bg-toolbar-bg border border-border rounded-t-lg">
      <div className="flex items-center gap-2 w-full md:contents">
        <button
          type="button"
          onClick={onMenuClick}
          className="md:hidden p-1.5 rounded text-foreground hover:bg-hover-bg cursor-pointer shrink-0"
          title="Files"
          aria-label="Toggle file sidebar"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <div className="flex items-center gap-2 mr-2 min-w-0 flex-1 md:flex-none">
          <span className="text-sm text-muted font-mono truncate max-w-[180px]">
            {fileName || "Untitled"}
          </span>
          {(fileName || isModified) && (
            <span
              className={`shrink-0 text-[11px] px-2 py-0.5 rounded-full border ${
                isModified
                  ? "text-amber-700 bg-amber-50 border-amber-200"
                  : "text-green-700 bg-green-50 border-green-200"
              }`}
              title={isModified ? "You have unsaved changes" : "All changes saved"}
            >
              {isModified ? "Unsaved" : "Saved"}
            </span>
          )}
        </div>
        <SaveButton onClick={onSave} className="md:hidden" />
      </div>

      <div className="flex flex-wrap items-center gap-0.5 md:contents">
        <div className="hidden md:block"><ToolbarDivider /></div>

      {/* Heading */}
      <Dropdown
        trigger={
          <button
            type="button"
            className="px-2 py-1.5 text-sm rounded hover:bg-hover-bg cursor-pointer"
          >
            {editor.isActive("heading", { level: 1 })
              ? "H1"
              : editor.isActive("heading", { level: 2 })
              ? "H2"
              : editor.isActive("heading", { level: 3 })
              ? "H3"
              : "Text"}
          </button>
        }
      >
        <button
          className="w-full text-left px-3 py-1.5 text-sm hover:bg-hover-bg cursor-pointer"
          onClick={() => editor.chain().focus().setParagraph().run()}
        >
          Paragraph
        </button>
        {[1, 2, 3].map((level) => (
          <button
            key={level}
            className={`w-full text-left px-3 py-1.5 hover:bg-hover-bg cursor-pointer ${
              editor.isActive("heading", { level }) ? "bg-active-bg font-semibold" : ""
            }`}
            style={{ fontSize: `${1.25 - level * 0.125}rem` }}
            onClick={() =>
              editor
                .chain()
                .focus()
                .toggleHeading({ level: level as 1 | 2 | 3 })
                .run()
            }
          >
            Heading {level}
          </button>
        ))}
      </Dropdown>

      {/* Font Family */}
      <Dropdown
        trigger={
          <span className="px-2 py-1.5 text-sm rounded hover:bg-hover-bg cursor-pointer whitespace-nowrap">
            Font
          </span>
        }
      >
        {FONT_FAMILIES.map((f) => (
          <button
            key={f.label}
            className="w-full text-left px-3 py-1.5 text-sm hover:bg-hover-bg cursor-pointer"
            style={{ fontFamily: f.value || "inherit" }}
            onClick={() => {
              if (f.value) {
                editor.chain().focus().setFontFamily(f.value).run();
              } else {
                editor.chain().focus().unsetFontFamily().run();
              }
            }}
          >
            {f.label}
          </button>
        ))}
      </Dropdown>

      {/* Font Size */}
      <Dropdown
        trigger={
          <span className="px-2 py-1.5 text-sm rounded hover:bg-hover-bg cursor-pointer whitespace-nowrap">
            Size
          </span>
        }
      >
        {FONT_SIZES.map((size) => (
          <button
            key={size}
            className="w-full text-left px-3 py-1.5 text-sm hover:bg-hover-bg cursor-pointer"
            onClick={() => setFontSize(size)}
          >
            {size}
          </button>
        ))}
      </Dropdown>

      <ToolbarDivider />

      {/* Bold / Italic / Underline / Strikethrough */}
      <ToolbarButton
        onClick={() => editor.chain().focus().toggleBold().run()}
        active={editor.isActive("bold")}
        title="Bold (Ctrl+B)"
      >
        <span className="font-bold">B</span>
      </ToolbarButton>
      <ToolbarButton
        onClick={() => editor.chain().focus().toggleItalic().run()}
        active={editor.isActive("italic")}
        title="Italic (Ctrl+I)"
      >
        <em>I</em>
      </ToolbarButton>
      <ToolbarButton
        onClick={() => editor.chain().focus().toggleUnderline().run()}
        active={editor.isActive("underline")}
        title="Underline (Ctrl+U)"
      >
        <span className="underline">U</span>
      </ToolbarButton>
      <ToolbarButton
        onClick={() => editor.chain().focus().toggleStrike().run()}
        active={editor.isActive("strike")}
        title="Strikethrough"
      >
        <span className="line-through">S</span>
      </ToolbarButton>
      <ToolbarButton
        onClick={() => editor.chain().focus().toggleSubscript().run()}
        active={editor.isActive("subscript")}
        title="Subscript"
      >
        <span className="text-xs">X<sub>2</sub></span>
      </ToolbarButton>
      <ToolbarButton
        onClick={() => editor.chain().focus().toggleSuperscript().run()}
        active={editor.isActive("superscript")}
        title="Superscript"
      >
        <span className="text-xs">X<sup>2</sup></span>
      </ToolbarButton>

      <ToolbarDivider />

      {/* Text Color */}
      <Dropdown
        trigger={
          <span className="px-1.5 py-1.5 text-sm rounded hover:bg-hover-bg cursor-pointer" title="Text Color">
            <span
              className="font-bold border-b-2"
              style={{ borderColor: editor.getAttributes("textStyle").color || "#1a1a1a" }}
            >
              A
            </span>
          </span>
        }
      >
        <div className="p-2 grid grid-cols-4 gap-1">
          {COLORS.map((color) => (
            <button
              key={color}
              className="w-7 h-7 rounded border border-border-light cursor-pointer hover:scale-110 transition-transform"
              style={{ backgroundColor: color }}
              title={color}
              onClick={() => editor.chain().focus().setColor(color).run()}
            />
          ))}
          <button
            className="w-7 h-7 rounded border border-border-light cursor-pointer hover:scale-110 transition-transform bg-white flex items-center justify-center text-xs text-muted"
            title="Remove color"
            onClick={() => editor.chain().focus().unsetColor().run()}
          >
            ✕
          </button>
        </div>
      </Dropdown>

      {/* Highlight */}
      <ToolbarButton
        onClick={() => editor.chain().focus().toggleHighlight({ color: "#fef08a" }).run()}
        active={editor.isActive("highlight")}
        title="Highlight"
      >
        <span className="bg-yellow-200 px-0.5 rounded">H</span>
      </ToolbarButton>

      <ToolbarDivider />

      {/* Alignment */}
      <ToolbarButton
        onClick={() => editor.chain().focus().setTextAlign("left").run()}
        active={editor.isActive({ textAlign: "left" })}
        title="Align Left"
      >
        ≡
      </ToolbarButton>
      <ToolbarButton
        onClick={() => editor.chain().focus().setTextAlign("center").run()}
        active={editor.isActive({ textAlign: "center" })}
        title="Align Center"
      >
        ≡
      </ToolbarButton>
      <ToolbarButton
        onClick={() => editor.chain().focus().setTextAlign("right").run()}
        active={editor.isActive({ textAlign: "right" })}
        title="Align Right"
      >
        ≡
      </ToolbarButton>

      <ToolbarDivider />

      {/* Lists */}
      <ToolbarButton
        onClick={() => editor.chain().focus().toggleBulletList().run()}
        active={editor.isActive("bulletList")}
        title="Bullet List"
      >
        •≡
      </ToolbarButton>
      <ToolbarButton
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
        active={editor.isActive("orderedList")}
        title="Numbered List"
      >
        1.
      </ToolbarButton>
      <ToolbarButton
        onClick={() => editor.chain().focus().toggleTaskList().run()}
        active={editor.isActive("taskList")}
        title="Task List"
      >
        ☑
      </ToolbarButton>

      <ToolbarDivider />

      {/* Block */}
      <ToolbarButton
        onClick={() => editor.chain().focus().toggleBlockquote().run()}
        active={editor.isActive("blockquote")}
        title="Blockquote"
      >
        ❝
      </ToolbarButton>
      <ToolbarButton
        onClick={() => editor.chain().focus().toggleCodeBlock().run()}
        active={editor.isActive("codeBlock")}
        title="Code Block"
      >
        {"</>"}
      </ToolbarButton>
      <ToolbarButton
        onClick={() => editor.chain().focus().setHorizontalRule().run()}
        title="Horizontal Rule"
      >
        ―
      </ToolbarButton>

      <ToolbarDivider />

      {/* Link & Image */}
      <ToolbarButton
        onClick={setLink}
        active={editor.isActive("link")}
        title="Insert Link"
      >
        🔗
      </ToolbarButton>
      <ToolbarButton onClick={addImage} title="Insert Image">
        🖼
      </ToolbarButton>

      <ToolbarDivider />

      {/* Table */}
      <ToolbarButton
        onClick={() =>
          editor
            .chain()
            .focus()
            .insertTable({ rows: 3, cols: 3, withHeaderRow: true })
            .run()
        }
        title="Insert Table"
      >
        ▦
      </ToolbarButton>

        <div className="hidden md:block flex-1" />
        <SaveButton onClick={onSave} className="hidden md:inline-block" />
      </div>
    </div>
  );
}
