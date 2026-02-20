import React, { useState, useRef } from 'react';
import { Upload, FileSpreadsheet, X, Download } from 'lucide-react';
import { Button } from '../button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../dialog';
import { Separator } from '../separator';

const TableImport = ({
  columns,
  onImport,
  acceptedFormats = ['.csv', '.xlsx', '.json'],
  maxFileSize = 10,
  downloadTemplate,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState(null);
  const fileInputRef = useRef(null);

  const handleFileSelect = (selectedFile) => {
    if (selectedFile.size > maxFileSize * 1024 * 1024) {
      alert(`File size must be less than ${maxFileSize}MB`);
      return;
    }

    const fileExtension = '.' + selectedFile.name.split('.').pop().toLowerCase();
    if (!acceptedFormats.includes(fileExtension)) {
      alert(`Invalid file format. Accepted formats: ${acceptedFormats.join(', ')}`);
      return;
    }

    setFile(selectedFile);
    // In a real app, you would parse the file here
    onImport(selectedFile);
    setIsOpen(false);
  };

  const onDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const onDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="h-9">
          <Upload className="mr-2 h-4 w-4" />
          Import
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Import Data</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div
            className={`
              border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors
              ${isDragging ? 'border-primary bg-primary/10' : 'border-gray-200 hover:border-primary/50'}
            `}
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            onDrop={onDrop}
            onClick={() => fileInputRef.current?.click()}
          >
            <input
              type="file"
              ref={fileInputRef}
              className="hidden"
              accept={acceptedFormats.join(',')}
              onChange={(e) => e.target.files && handleFileSelect(e.target.files[0])}
            />
            <div className="flex flex-col items-center gap-2">
              <div className="p-3 rounded-full bg-blue-50 text-blue-600">
                <Upload className="h-6 w-6" />
              </div>
              <p className="text-sm font-medium">
                Click to upload or drag and drop
              </p>
              <p className="text-xs text-gray-500">
                {acceptedFormats.join(', ')} (max {maxFileSize}MB)
              </p>
            </div>
          </div>

          {downloadTemplate && (
            <>
              <Separator />
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">Need a template?</span>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => downloadTemplate('csv')}
                  >
                    <FileSpreadsheet className="mr-2 h-3 w-3" />
                    CSV
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => downloadTemplate('xlsx')}
                  >
                    <FileSpreadsheet className="mr-2 h-3 w-3" />
                    Excel
                  </Button>
                </div>
              </div>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default TableImport;
