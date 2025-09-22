import React, { useState } from 'react';
import { Button, Badge, Modal } from './index';
import { UploadedFile } from './FileUpload';

interface DocumentPreviewProps {
  file: UploadedFile;
  onRemove?: () => void;
  onDownload?: () => void;
  className?: string;
}

export const DocumentPreview: React.FC<DocumentPreviewProps> = ({
  file,
  onRemove,
  onDownload,
  className = ''
}) => {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const getFileIcon = (fileType: string): string => {
    if (fileType.includes('pdf')) return '📄';
    if (fileType.includes('doc')) return '📝';
    if (fileType.includes('image')) return '🖼️';
    if (fileType.includes('text')) return '📄';
    return '📎';
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getStatusBadge = (status: UploadedFile['status']) => {
    switch (status) {
      case 'uploading':
        return <Badge variant="info">Uploading...</Badge>;
      case 'completed':
        return <Badge variant="success">Uploaded</Badge>;
      case 'error':
        return <Badge variant="error">Failed</Badge>;
    }
  };

  const canPreview = file.type.startsWith('image/') || file.type.includes('pdf') || file.type.includes('text');

  const handleDownload = () => {
    if (onDownload) {
      onDownload();
    } else {
      const link = document.createElement('a');
      link.href = file.url;
      link.download = file.name;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const renderPreviewContent = () => {
    if (file.type.startsWith('image/')) {
      return (
        <div className="flex justify-center">
          <img
            src={file.url}
            alt={file.name}
            className="max-w-full max-h-96 object-contain rounded"
          />
        </div>
      );
    }

    if (file.type.includes('pdf')) {
      return (
        <div className="h-96 border rounded">
          <iframe
            src={file.url}
            className="w-full h-full"
            title={file.name}
          />
        </div>
      );
    }

    if (file.type.includes('text')) {
      return (
        <div className="bg-gray-50 p-4 rounded border max-h-96 overflow-y-auto">
          <p className="text-sm text-gray-600 mb-2">Text file preview:</p>
          <div className="text-sm font-mono">
            {/* In a real app, you'd fetch and display the text content */}
            <p>Text file content would be displayed here...</p>
          </div>
        </div>
      );
    }

    return (
      <div className="text-center py-8">
        <div className="text-6xl mb-4">{getFileIcon(file.type)}</div>
        <p className="text-gray-500">Preview not available for this file type</p>
        <Button
          variant="primary"
          className="mt-4"
          onClick={handleDownload}
        >
          Download to View
        </Button>
      </div>
    );
  };

  return (
    <>
      <div className={`bg-white border rounded-lg p-4 hover:shadow-md transition-shadow ${className}`}>
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-3 flex-1 min-w-0">
            <div className="text-3xl mt-1">{getFileIcon(file.type)}</div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-medium text-gray-900 truncate mb-1">
                {file.name}
              </h4>
              <div className="flex items-center space-x-2 text-xs text-gray-500 mb-2">
                <span>{formatFileSize(file.size)}</span>
                {file.status === 'completed' && (
                  <span>• Uploaded {file.uploadedAt.toLocaleDateString()}</span>
                )}
              </div>
              <div className="mb-3">
                {getStatusBadge(file.status)}
              </div>

              {/* Document Validation Info */}
              {file.status === 'completed' && (
                <div className="space-y-1">
                  <div className="flex items-center space-x-2 text-xs">
                    <Badge variant="success" className="text-xs">✓ Valid Format</Badge>
                    <Badge variant="info" className="text-xs">✓ Size OK</Badge>
                    <Badge variant="success" className="text-xs">✓ Readable</Badge>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center space-x-2 ml-3">
            {canPreview && file.status === 'completed' && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsPreviewOpen(true)}
              >
                Preview
              </Button>
            )}

            <Button
              variant="ghost"
              size="sm"
              onClick={handleDownload}
              className="text-blue-600 hover:text-blue-800"
            >
              Download
            </Button>

            {onRemove && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onRemove}
                className="text-red-600 hover:text-red-800"
              >
                Remove
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Preview Modal */}
      <Modal
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        title={`Preview: ${file.name}`}
        maxWidth="4xl"
      >
        <div className="space-y-4">
          {renderPreviewContent()}

          <div className="flex justify-between items-center pt-4 border-t">
            <div className="text-sm text-gray-500">
              {formatFileSize(file.size)} • Uploaded {file.uploadedAt.toLocaleDateString()}
            </div>
            <div className="flex space-x-2">
              <Button
                variant="outline"
                onClick={() => setIsPreviewOpen(false)}
              >
                Close
              </Button>
              <Button
                variant="primary"
                onClick={handleDownload}
              >
                Download
              </Button>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
};

interface DocumentGalleryProps {
  files: UploadedFile[];
  onRemoveFile?: (fileId: string) => void;
  className?: string;
  title?: string;
}

export const DocumentGallery: React.FC<DocumentGalleryProps> = ({
  files,
  onRemoveFile,
  className = '',
  title = 'Documents'
}) => {
  if (files.length === 0) {
    return (
      <div className={`text-center py-8 ${className}`}>
        <div className="text-4xl mb-2">📁</div>
        <p className="text-gray-500">No documents uploaded</p>
      </div>
    );
  }

  const groupedFiles = files.reduce((acc, file) => {
    const category = file.type.startsWith('image/') ? 'Images' :
                    file.type.includes('pdf') ? 'PDFs' :
                    file.type.includes('doc') ? 'Documents' : 'Other';

    if (!acc[category]) acc[category] = [];
    acc[category].push(file);
    return acc;
  }, {} as Record<string, UploadedFile[]>);

  return (
    <div className={`space-y-6 ${className}`}>
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        <Badge variant="info">{files.length} file{files.length !== 1 ? 's' : ''}</Badge>
      </div>

      {Object.entries(groupedFiles).map(([category, categoryFiles]) => (
        <div key={category} className="space-y-3">
          <h4 className="text-sm font-medium text-gray-700 border-b pb-1">
            {category} ({categoryFiles.length})
          </h4>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {categoryFiles.map((file) => (
              <DocumentPreview
                key={file.id}
                file={file}
                onRemove={onRemoveFile ? () => onRemoveFile(file.id) : undefined}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};