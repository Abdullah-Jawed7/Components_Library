"use client"

import { useState, useRef, useEffect } from "react"
import {
  Bold,
  Italic,
  Underline,
  Strikethrough,
  AlignLeft,
  AlignCenter,
  AlignRight,
  List,
  ListOrdered,
  LinkIcon,
  ImageIcon,
  Code,
  Quote,
  Undo,
  Redo,
  Eye,
  Edit3,
} from "lucide-react"

const RichTextEditor = ({ onChange, initialContent = "", placeholder = "Start writing...", height = "300px" }) => {
  const [content, setContent] = useState(initialContent)
  const [isPreview, setIsPreview] = useState(false)
  const [showLinkDialog, setShowLinkDialog] = useState(false)
  const [showImageDialog, setShowImageDialog] = useState(false)
  const [linkUrl, setLinkUrl] = useState("")
  const [linkText, setLinkText] = useState("")
  const [imageUrl, setImageUrl] = useState("")
  const [imageAlt, setImageAlt] = useState("")
  const [selectedText, setSelectedText] = useState("")
  const editorRef = useRef(null)

  // Initialize editor
  useEffect(() => {
    if (editorRef.current) {
      editorRef.current.innerHTML = content
    }
  }, [])

  // Handle content change
  const handleContentChange = () => {
    if (editorRef.current) {
      const newContent = editorRef.current.innerHTML
      setContent(newContent)
      if (onChange) {
        onChange(newContent)
      }
    }
  }

  // Execute command
  const execCommand = (command, value = null) => {
    document.execCommand(command, false, value)
    editorRef.current?.focus()
    handleContentChange()
  }

  // Check if command is active
  const isCommandActive = (command) => {
    return document.queryCommandState(command)
  }

  // Handle text selection
  const handleSelection = () => {
    const selection = window.getSelection()
    if (selection.rangeCount > 0) {
      setSelectedText(selection.toString())
    }
  }

  // Insert link
  const insertLink = () => {
    if (linkUrl) {
      const text = linkText || selectedText || linkUrl
      const linkHtml = `<a href="${linkUrl}" target="_blank" rel="noopener noreferrer" class="text-blue-600 dark:text-blue-400 hover:underline">${text}</a>`

      if (selectedText) {
        execCommand("insertHTML", linkHtml)
      } else {
        execCommand("insertHTML", linkHtml)
      }

      setShowLinkDialog(false)
      setLinkUrl("")
      setLinkText("")
    }
  }

  // Insert image
  const insertImage = () => {
    if (imageUrl) {
      const imageHtml = `<img src="${imageUrl}" alt="${imageAlt}" class="max-w-full h-auto rounded-lg my-2" />`
      execCommand("insertHTML", imageHtml)
      setShowImageDialog(false)
      setImageUrl("")
      setImageAlt("")
    }
  }

  // Format text size
  const formatTextSize = (size) => {
    execCommand("fontSize", size)
  }

  // Format text color
  const formatTextColor = (color) => {
    execCommand("foreColor", color)
  }

  // Format background color
  const formatBackgroundColor = (color) => {
    execCommand("backColor", color)
  }

  // Convert to preview HTML
  const getPreviewContent = () => {
    return content || `<p class="text-gray-400 italic">${placeholder}</p>`
  }

  const toolbarButtons = [
    {
      group: "history",
      buttons: [
        { icon: Undo, command: "undo", title: "Undo" },
        { icon: Redo, command: "redo", title: "Redo" },
      ],
    },
    {
      group: "formatting",
      buttons: [
        { icon: Bold, command: "bold", title: "Bold" },
        { icon: Italic, command: "italic", title: "Italic" },
        { icon: Underline, command: "underline", title: "Underline" },
        { icon: Strikethrough, command: "strikeThrough", title: "Strikethrough" },
      ],
    },
    {
      group: "alignment",
      buttons: [
        { icon: AlignLeft, command: "justifyLeft", title: "Align Left" },
        { icon: AlignCenter, command: "justifyCenter", title: "Align Center" },
        { icon: AlignRight, command: "justifyRight", title: "Align Right" },
      ],
    },
    {
      group: "lists",
      buttons: [
        { icon: List, command: "insertUnorderedList", title: "Bullet List" },
        { icon: ListOrdered, command: "insertOrderedList", title: "Numbered List" },
      ],
    },
    {
      group: "insert",
      buttons: [
        { icon: LinkIcon, action: "link", title: "Insert Link" },
        { icon: ImageIcon, action: "image", title: "Insert Image" },
        { icon: Code, command: "formatBlock", value: "pre", title: "Code Block" },
        { icon: Quote, command: "formatBlock", value: "blockquote", title: "Quote" },
      ],
    },
  ]

  const textSizes = [
    { label: "Small", value: "2" },
    { label: "Normal", value: "3" },
    { label: "Large", value: "4" },
    { label: "Extra Large", value: "5" },
  ]

  const colors = [
    "#000000",
    "#333333",
    "#666666",
    "#999999",
    "#CCCCCC",
    "#FFFFFF",
    "#FF0000",
    "#FF6600",
    "#FFCC00",
    "#00FF00",
    "#0066FF",
    "#6600FF",
    "#FF0066",
    "#FF3366",
    "#FF6699",
    "#66FF99",
    "#6699FF",
    "#9966FF",
  ]

  return (
    <div className="border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 overflow-hidden">
      {/* Toolbar */}
      <div className="border-b border-gray-300 dark:border-gray-600 p-2 bg-gray-50 dark:bg-gray-700">
        <div className="flex flex-wrap items-center gap-1">
          {/* Mode Toggle */}
          <div className="flex border border-gray-300 dark:border-gray-600 rounded-lg overflow-hidden mr-2">
            <button
              onClick={() => setIsPreview(false)}
              className={`px-3 py-1 text-sm flex items-center space-x-1 ${
                !isPreview
                  ? "bg-blue-600 text-white"
                  : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
              }`}
            >
              <Edit3 className="w-4 h-4" />
              <span>Edit</span>
            </button>
            <button
              onClick={() => setIsPreview(true)}
              className={`px-3 py-1 text-sm flex items-center space-x-1 ${
                isPreview
                  ? "bg-blue-600 text-white"
                  : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
              }`}
            >
              <Eye className="w-4 h-4" />
              <span>Preview</span>
            </button>
          </div>

          {!isPreview && (
            <>
              {/* Text Size Dropdown */}
              <div className="relative mr-2">
                <select
                  onChange={(e) => formatTextSize(e.target.value)}
                  className="px-2 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300"
                >
                  <option value="">Size</option>
                  {textSizes.map((size) => (
                    <option key={size.value} value={size.value}>
                      {size.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Color Picker */}
              <div className="flex items-center space-x-1 mr-2">
                <div className="relative">
                  <input
                    type="color"
                    onChange={(e) => formatTextColor(e.target.value)}
                    className="w-8 h-8 border border-gray-300 dark:border-gray-600 rounded cursor-pointer"
                    title="Text Color"
                  />
                </div>
                <div className="relative">
                  <input
                    type="color"
                    onChange={(e) => formatBackgroundColor(e.target.value)}
                    className="w-8 h-8 border border-gray-300 dark:border-gray-600 rounded cursor-pointer"
                    title="Background Color"
                  />
                </div>
              </div>

              {/* Toolbar Buttons */}
              {toolbarButtons.map((group, groupIndex) => (
                <div key={groupIndex} className="flex items-center space-x-1 mr-2">
                  {group.buttons.map((button, buttonIndex) => {
                    const Icon = button.icon
                    const isActive = button.command ? isCommandActive(button.command) : false

                    return (
                      <button
                        key={buttonIndex}
                        onClick={() => {
                          if (button.action === "link") {
                            setShowLinkDialog(true)
                          } else if (button.action === "image") {
                            setShowImageDialog(true)
                          } else {
                            execCommand(button.command, button.value)
                          }
                        }}
                        className={`p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors ${
                          isActive
                            ? "bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400"
                            : "text-gray-600 dark:text-gray-400"
                        }`}
                        title={button.title}
                      >
                        <Icon className="w-4 h-4" />
                      </button>
                    )
                  })}
                  {groupIndex < toolbarButtons.length - 1 && (
                    <div className="w-px h-6 bg-gray-300 dark:bg-gray-600 mx-1" />
                  )}
                </div>
              ))}
            </>
          )}
        </div>
      </div>

      {/* Editor Content */}
      <div style={{ height }}>
        {isPreview ? (
          <div
            className="p-4 h-full overflow-auto prose prose-sm dark:prose-invert max-w-none"
            dangerouslySetInnerHTML={{ __html: getPreviewContent() }}
          />
        ) : (
          <div
            ref={editorRef}
            contentEditable
            onInput={handleContentChange}
            onMouseUp={handleSelection}
            onKeyUp={handleSelection}
            className="p-4 h-full overflow-auto focus:outline-none text-gray-900 dark:text-white"
            style={{ minHeight: height }}
            data-placeholder={placeholder}
            suppressContentEditableWarning={true}
          />
        )}
      </div>

      {/* Link Dialog */}
      {showLinkDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 w-96 max-w-full mx-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Insert Link</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">URL</label>
                <input
                  type="url"
                  value={linkUrl}
                  onChange={(e) => setLinkUrl(e.target.value)}
                  placeholder="https://example.com"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Link Text (optional)
                </label>
                <input
                  type="text"
                  value={linkText}
                  onChange={(e) => setLinkText(e.target.value)}
                  placeholder={selectedText || "Link text"}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => setShowLinkDialog(false)}
                className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
              >
                Cancel
              </button>
              <button
                onClick={insertLink}
                disabled={!linkUrl}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Insert Link
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Image Dialog */}
      {showImageDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 w-96 max-w-full mx-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Insert Image</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Image URL</label>
                <input
                  type="url"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://example.com/image.jpg"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Alt Text</label>
                <input
                  type="text"
                  value={imageAlt}
                  onChange={(e) => setImageAlt(e.target.value)}
                  placeholder="Describe the image"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => setShowImageDialog(false)}
                className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
              >
                Cancel
              </button>
              <button
                onClick={insertImage}
                disabled={!imageUrl}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Insert Image
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Custom Styles */}
      <style jsx>{`
        [contenteditable]:empty:before {
          content: attr(data-placeholder);
          color: #9CA3AF;
          font-style: italic;
        }
        
        [contenteditable] blockquote {
          border-left: 4px solid #3B82F6;
          padding-left: 1rem;
          margin: 1rem 0;
          font-style: italic;
          color: #6B7280;
        }
        
        [contenteditable] pre {
          background-color: #F3F4F6;
          padding: 1rem;
          border-radius: 0.5rem;
          overflow-x: auto;
          font-family: 'Courier New', monospace;
        }
        
        .dark [contenteditable] pre {
          background-color: #374151;
        }
        
        [contenteditable] ul, [contenteditable] ol {
          padding-left: 2rem;
          margin: 1rem 0;
        }
        
        [contenteditable] li {
          margin: 0.5rem 0;
        }
      `}</style>
    </div>
  )
}

export default RichTextEditor
