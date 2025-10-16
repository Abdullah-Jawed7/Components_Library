"use client"

import { useState, useRef, useCallback } from "react"
import { Upload, X, File, ImageIcon, Video, Music, FileText, Archive, Check, AlertCircle, Eye } from "lucide-react"

const FileUpload = ({
  onUpload,
  maxFiles = 5,
  maxSize = 10 * 1024 * 1024, // 10MB
  acceptedTypes = ["image/*", "application/pdf", ".doc", ".docx", ".txt"],
  multiple = true,
}) => {
  const [files, setFiles] = useState([])
  const [dragActive, setDragActive] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState({})
  const [errors, setErrors] = useState([])
  const [previewFile, setPreviewFile] = useState(null)
  const fileInputRef = useRef(null)

  // Get file icon based on type
  const getFileIcon = (file) => {
    const type = file.type.toLowerCase()
    if (type.startsWith("image/")) return <ImageIcon className="w-8 h-8 text-blue-500" />
    if (type.startsWith("video/")) return <Video className="w-8 h-8 text-purple-500" />
    if (type.startsWith("audio/")) return <Music className="w-8 h-8 text-green-500" />
    if (type.includes("pdf")) return <FileText className="w-8 h-8 text-red-500" />
    if (type.includes("zip") || type.includes("rar")) return <Archive className="w-8 h-8 text-yellow-500" />
    return <File className="w-8 h-8 text-gray-500" />
  }

  // Format file size
  const formatFileSize = (bytes) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
  }

  // Validate file
  const validateFile = (file) => {
    const errors = []

    // Check file size
    if (file.size > maxSize) {
      errors.push(`File size exceeds ${formatFileSize(maxSize)}`)
    }

    // Check file type
    const isValidType = acceptedTypes.some((type) => {
      if (type.startsWith(".")) {
        return file.name.toLowerCase().endsWith(type.toLowerCase())
      }
      if (type.includes("*")) {
        const baseType = type.split("/")[0]
        return file.type.startsWith(baseType)
      }
      return file.type === type
    })

    if (!isValidType) {
      errors.push(`File type not supported. Accepted types: ${acceptedTypes.join(", ")}`)
    }

    return errors
  }

  // Handle file selection
  const handleFiles = useCallback(
    (selectedFiles) => {
      const fileArray = Array.from(selectedFiles)
      const newErrors = []
      const validFiles = []

      // Check total file count
      if (files.length + fileArray.length > maxFiles) {
        newErrors.push(`Maximum ${maxFiles} files allowed`)
        setErrors(newErrors)
        return
      }

      fileArray.forEach((file, index) => {
        const fileErrors = validateFile(file)
        if (fileErrors.length > 0) {
          newErrors.push(`${file.name}: ${fileErrors.join(", ")}`)
        } else {
          // Add unique ID to file
          const fileWithId = Object.assign(file, {
            id: Date.now() + index,
            uploadStatus: "pending",
          })
          validFiles.push(fileWithId)
        }
      })

      if (newErrors.length > 0) {
        setErrors(newErrors)
      } else {
        setErrors([])
      }

      if (validFiles.length > 0) {
        setFiles((prev) => [...prev, ...validFiles])
      }
    },
    [files, maxFiles, maxSize, acceptedTypes],
  )

  // Handle drag events
  const handleDrag = useCallback((e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }, [])

  // Handle drop
  const handleDrop = useCallback(
    (e) => {
      e.preventDefault()
      e.stopPropagation()
      setDragActive(false)

      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        handleFiles(e.dataTransfer.files)
      }
    },
    [handleFiles],
  )

  // Handle input change
  const handleChange = (e) => {
    e.preventDefault()
    if (e.target.files && e.target.files[0]) {
      handleFiles(e.target.files)
    }
  }

  // Remove file
  const removeFile = (fileId) => {
    setFiles((prev) => prev.filter((file) => file.id !== fileId))
    setUploadProgress((prev) => {
      const newProgress = { ...prev }
      delete newProgress[fileId]
      return newProgress
    })
  }

  // Simulate file upload
  const uploadFile = async (file) => {
    return new Promise((resolve) => {
      let progress = 0
      const interval = setInterval(() => {
        progress += Math.random() * 30
        if (progress >= 100) {
          progress = 100
          clearInterval(interval)
          resolve()
        }
        setUploadProgress((prev) => ({
          ...prev,
          [file.id]: Math.min(progress, 100),
        }))
      }, 200)
    })
  }

  // Handle upload all files
  const handleUploadAll = async () => {
    if (files.length === 0) return

    setUploading(true)
    const pendingFiles = files.filter((file) => file.uploadStatus === "pending")

    try {
      // Upload files concurrently
      await Promise.all(
        pendingFiles.map(async (file) => {
          await uploadFile(file)
          setFiles((prev) => prev.map((f) => (f.id === file.id ? { ...f, uploadStatus: "completed" } : f)))
        }),
      )

      if (onUpload) {
        onUpload(files)
      }
    } catch (error) {
      setErrors(["Upload failed. Please try again."])
    } finally {
      setUploading(false)
    }
  }

  // Clear all files
  const clearAll = () => {
    setFiles([])
    setUploadProgress({})
    setErrors([])
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  // Preview file
  const previewFileHandler = (file) => {
    if (file.type.startsWith("image/")) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setPreviewFile({
          ...file,
          preview: e.target.result,
        })
      }
      reader.readAsDataURL(file)
    } else {
      setPreviewFile(file)
    }
  }

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Upload Area */}
      <div
        className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
          dragActive
            ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
            : "border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500"
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple={multiple}
          accept={acceptedTypes.join(",")}
          onChange={handleChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />

        <div className="space-y-4">
          <div className="flex justify-center">
            <Upload className={`w-12 h-12 ${dragActive ? "text-blue-500" : "text-gray-400"}`} />
          </div>

          <div>
            <p className="text-lg font-medium text-gray-900 dark:text-white">
              {dragActive ? "Drop files here" : "Upload your files"}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Drag and drop files here, or click to browse
            </p>
          </div>

          <div className="text-xs text-gray-400 dark:text-gray-500">
            <p>Supported formats: {acceptedTypes.join(", ")}</p>
            <p>
              Maximum file size: {formatFileSize(maxSize)} | Maximum files: {maxFiles}
            </p>
          </div>
        </div>
      </div>

      {/* Error Messages */}
      {errors.length > 0 && (
        <div className="mt-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
          <div className="flex items-start space-x-2">
            <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-medium text-red-800 dark:text-red-200">Upload Errors</h4>
              <ul className="mt-1 text-sm text-red-700 dark:text-red-300 list-disc list-inside">
                {errors.map((error, index) => (
                  <li key={index}>{error}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* File List */}
      {files.length > 0 && (
        <div className="mt-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">
              Selected Files ({files.length}/{maxFiles})
            </h3>
            <div className="flex space-x-2">
              <button
                onClick={handleUploadAll}
                disabled={uploading || files.every((f) => f.uploadStatus === "completed")}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
              >
                {uploading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Uploading...</span>
                  </>
                ) : (
                  <>
                    <Upload className="w-4 h-4" />
                    <span>Upload All</span>
                  </>
                )}
              </button>
              <button
                onClick={clearAll}
                className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
              >
                Clear All
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {files.map((file) => (
              <div key={file.id} className="flex items-center space-x-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div className="flex-shrink-0">{getFileIcon(file)}</div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{file.name}</p>
                    <div className="flex items-center space-x-2">
                      {file.type.startsWith("image/") && (
                        <button
                          onClick={() => previewFileHandler(file)}
                          className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      )}
                      <button onClick={() => removeFile(file.id)} className="p-1 text-gray-400 hover:text-red-500">
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <p className="text-xs text-gray-500 dark:text-gray-400">{formatFileSize(file.size)}</p>

                  {/* Progress Bar */}
                  {uploadProgress[file.id] !== undefined && (
                    <div className="mt-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-500 dark:text-gray-400">
                          {uploadProgress[file.id] === 100 ? "Completed" : "Uploading..."}
                        </span>
                        <span className="text-gray-500 dark:text-gray-400">{Math.round(uploadProgress[file.id])}%</span>
                      </div>
                      <div className="mt-1 w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full transition-all duration-300 ${
                            uploadProgress[file.id] === 100 ? "bg-green-500" : "bg-blue-500"
                          }`}
                          style={{ width: `${uploadProgress[file.id]}%` }}
                        ></div>
                      </div>
                    </div>
                  )}

                  {/* Status */}
                  {file.uploadStatus === "completed" && (
                    <div className="flex items-center space-x-1 mt-2 text-green-600 dark:text-green-400">
                      <Check className="w-4 h-4" />
                      <span className="text-xs">Upload completed</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Preview Modal */}
      {previewFile && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg max-w-4xl max-h-full overflow-auto">
            <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-medium text-gray-900 dark:text-white">{previewFile.name}</h3>
              <button
                onClick={() => setPreviewFile(null)}
                className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4">
              {previewFile.preview ? (
                <img
                  src={previewFile.preview || "/placeholder.svg"}
                  alt={previewFile.name}
                  className="max-w-full max-h-96 mx-auto"
                />
              ) : (
                <div className="text-center py-8">
                  {getFileIcon(previewFile)}
                  <p className="mt-2 text-gray-500 dark:text-gray-400">Preview not available for this file type</p>
                  <p className="text-sm text-gray-400 dark:text-gray-500">{formatFileSize(previewFile.size)}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default FileUpload
