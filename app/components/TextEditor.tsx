"use client";

import { useCallback } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import TextAlign from "@tiptap/extension-text-align";
import { TextStyle } from "@tiptap/extension-text-style";
import Color from "@tiptap/extension-color";
import FontFamily from "@tiptap/extension-font-family";
import Highlight from "@tiptap/extension-highlight";
import Link from "@tiptap/extension-link";
import TaskList from "@tiptap/extension-task-list";
import TaskItem from "@tiptap/extension-task-item";
import Image from "@tiptap/extension-image";
import { Table } from "@tiptap/extension-table";
import TableRow from "@tiptap/extension-table-row";
import TableCell from "@tiptap/extension-table-cell";
import TableHeader from "@tiptap/extension-table-header";
import Subscript from "@tiptap/extension-subscript";
import Superscript from "@tiptap/extension-superscript";
import Placeholder from "@tiptap/extension-placeholder";
import Toolbar from "./Toolbar";

interface TextEditorProps {
  initialContent: string;
  onSave: (html: string) => void;
  fileName: string | null;
  isModified: boolean;
  onModifiedChange: (modified: boolean) => void;
  onMenuClick: () => void;
}

export default function TextEditor({
  initialContent,
  onSave,
  fileName,
  isModified,
  onModifiedChange,
  onMenuClick,
}: TextEditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [1, 2, 3] },
      }),
      Underline,
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      TextStyle,
      Color,
      FontFamily,
      Highlight.configure({ multicolor: true }),
      Link.configure({ openOnClick: false }),
      TaskList,
      TaskItem.configure({ nested: true }),
      Image,
      Table.configure({ resizable: true }),
      TableRow,
      TableCell,
      TableHeader,
      Subscript,
      Superscript,
      Placeholder.configure({
        placeholder: "Start writing or open a file from the sidebar...",
      }),
    ],
    content: initialContent,
    onUpdate: () => {
      onModifiedChange(true);
    },
    editorProps: {
      attributes: {
        class: "tiptap",
      },
    },
  });

  const handleSave = useCallback(() => {
    if (!editor) return;
    onSave(editor.getHTML());
  }, [editor, onSave]);

  if (!editor) return null;

  return (
    <div className="flex flex-col flex-1 min-h-0">
      <Toolbar
        editor={editor}
        onSave={handleSave}
        fileName={fileName}
        isModified={isModified}
        onMenuClick={onMenuClick}
      />
      <div className="flex-1 overflow-y-auto bg-white border border-border rounded-b-lg">
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}
