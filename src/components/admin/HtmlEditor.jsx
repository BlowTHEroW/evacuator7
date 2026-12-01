import { useEffect, useState } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import Placeholder from "@tiptap/extension-placeholder";
import {
  Bold,
  Italic,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Link as LinkIcon,
  Code2,
  Undo2,
  Redo2,
} from "lucide-react";

function ToolbarButton({ active, disabled, onClick, title, children }) {
  return (
    <button
      type="button"
      title={title}
      disabled={disabled}
      onClick={onClick}
      className={`p-2 rounded border text-sm ${
        active ? "bg-orange-50 border-orange-300 text-orange-700" : "bg-white border-gray-200 text-gray-700"
      } disabled:opacity-40 hover:bg-gray-50`}
    >
      {children}
    </button>
  );
}

export default function HtmlEditor({
  value = "",
  onChange,
  placeholder = "Начните вводить текст…",
  minHeight = 280,
}) {
  const [sourceMode, setSourceMode] = useState(false);
  const [sourceValue, setSourceValue] = useState(value || "");

  const editor = useEditor({
    extensions: [
      StarterKit,
      Link.configure({
        openOnClick: false,
        HTMLAttributes: { class: "text-orange-600 underline" },
      }),
      Placeholder.configure({ placeholder }),
    ],
    content: value || "",
    onUpdate: ({ editor: ed }) => {
      onChange?.(ed.getHTML());
    },
    editorProps: {
      attributes: {
        class: "focus:outline-none px-3 py-2 min-h-[200px]",
        style: `min-height:${minHeight}px`,
      },
    },
  });

  useEffect(() => {
    if (!editor || sourceMode) return;
    const current = editor.getHTML();
    const next = value || "";
    if (next !== current) {
      editor.commands.setContent(next, { emitUpdate: false });
    }
  }, [value, editor, sourceMode]);

  useEffect(() => {
    if (sourceMode) setSourceValue(value || "");
  }, [sourceMode, value]);

  const setLink = () => {
    if (!editor) return;
    const prev = editor.getAttributes("link").href || "";
    const url = window.prompt("Ссылка", prev);
    if (url === null) return;
    if (!url) {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
      return;
    }
    editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
  };

  const toggleSource = () => {
    if (!editor) return;
    if (sourceMode) {
      editor.commands.setContent(sourceValue || "", { emitUpdate: false });
      onChange?.(editor.getHTML());
      setSourceMode(false);
    } else {
      setSourceValue(editor.getHTML());
      setSourceMode(true);
    }
  };

  return (
    <div className="border rounded-lg overflow-hidden bg-white">
      <div className="flex flex-wrap items-center gap-1 p-2 border-b bg-gray-50">
        <ToolbarButton
          title="Жирный"
          active={editor?.isActive("bold")}
          disabled={sourceMode}
          onClick={() => editor?.chain().focus().toggleBold().run()}
        >
          <Bold className="w-4 h-4" />
        </ToolbarButton>
        <ToolbarButton
          title="Курсив"
          active={editor?.isActive("italic")}
          disabled={sourceMode}
          onClick={() => editor?.chain().focus().toggleItalic().run()}
        >
          <Italic className="w-4 h-4" />
        </ToolbarButton>
        <ToolbarButton
          title="Заголовок H2"
          active={editor?.isActive("heading", { level: 2 })}
          disabled={sourceMode}
          onClick={() => editor?.chain().focus().toggleHeading({ level: 2 }).run()}
        >
          <Heading2 className="w-4 h-4" />
        </ToolbarButton>
        <ToolbarButton
          title="Заголовок H3"
          active={editor?.isActive("heading", { level: 3 })}
          disabled={sourceMode}
          onClick={() => editor?.chain().focus().toggleHeading({ level: 3 }).run()}
        >
          <Heading3 className="w-4 h-4" />
        </ToolbarButton>
        <ToolbarButton
          title="Маркированный список"
          active={editor?.isActive("bulletList")}
          disabled={sourceMode}
          onClick={() => editor?.chain().focus().toggleBulletList().run()}
        >
          <List className="w-4 h-4" />
        </ToolbarButton>
        <ToolbarButton
          title="Нумерованный список"
          active={editor?.isActive("orderedList")}
          disabled={sourceMode}
          onClick={() => editor?.chain().focus().toggleOrderedList().run()}
        >
          <ListOrdered className="w-4 h-4" />
        </ToolbarButton>
        <ToolbarButton title="Ссылка" disabled={sourceMode} onClick={setLink}>
          <LinkIcon className="w-4 h-4" />
        </ToolbarButton>
        <ToolbarButton
          title="Отменить"
          disabled={sourceMode}
          onClick={() => editor?.chain().focus().undo().run()}
        >
          <Undo2 className="w-4 h-4" />
        </ToolbarButton>
        <ToolbarButton
          title="Повторить"
          disabled={sourceMode}
          onClick={() => editor?.chain().focus().redo().run()}
        >
          <Redo2 className="w-4 h-4" />
        </ToolbarButton>
        <div className="ml-auto">
          <ToolbarButton
            title="HTML-код"
            active={sourceMode}
            onClick={toggleSource}
          >
            <span className="inline-flex items-center gap-1 text-xs font-medium">
              <Code2 className="w-4 h-4" />
              HTML
            </span>
          </ToolbarButton>
        </div>
      </div>

      {sourceMode ? (
        <textarea
          className="w-full px-3 py-2 font-mono text-sm focus:outline-none"
          style={{ minHeight }}
          value={sourceValue}
          onChange={(e) => {
            setSourceValue(e.target.value);
            onChange?.(e.target.value);
          }}
        />
      ) : (
        <EditorContent editor={editor} />
      )}
    </div>
  );
}
