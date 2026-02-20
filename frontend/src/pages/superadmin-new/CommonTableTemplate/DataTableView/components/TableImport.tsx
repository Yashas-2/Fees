import React, { useState, useRef } from "react";
import {
  Upload,
  FileSpreadsheet,
  X,
  Download,
} from "lucide-react";
import { Button } from "../../../../ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../../../ui/dialog";
import { Separator } from "../../../../ui/separator";
import { TableColumn } from "../types";

interface TableImportProps {
  columns: TableColumn[];
  onImport: (data: any) => void;
  acceptedFormats?: string[];
  maxFileSize?: number; // in MB
  downloadTemplate?: (format: "csv" | "xlsx") => void;
  importApi?: string;
}

const TableImport: React.FC<TableImportProps> = ({
  columns,
  onImport,
  acceptedFormats = [".csv", ".xlsx", ".json"],
  maxFileSize = 10,
  downloadTemplate,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // ✅ validate + immediately call onImport
  const handleFileSelect = (selectedFile: File) => {
    if (selectedFile.size > maxFileSize * 1024 * 1024) {
      alert(`File size must be less than ${maxFileSize}MB`);
      return;
    }

    const fileExtension =
      "." + selectedFile.name.split(".").pop()?.toLowerCase();
    if (!acceptedFormats.includes(fileExtension)) {
      alert(
        `Unsupported file format. Accepted formats: ${acceptedFormats.join(", ")}`
      );
      return;
    }

    setFile(selectedFile);
    onImport(selectedFile); // ✅ Directly trigger import handler
    setIsOpen(false); // Optionally close dialog after import
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) handleFileSelect(files[0]);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <Download className="h-4 w-4 mr-1" />
          Import
        </Button>
      </DialogTrigger>

      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Import Data</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Template Download Section */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 dark:bg-gray-900 ">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-medium text-blue-900 mb-1 dark:text-white">
                  Download Import Template
                </h3>
                <p className="text-sm text-blue-700 mb-3 dark:text-white">
                  Get a pre-formatted template with correct column headers
                </p>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => downloadTemplate?.("csv")}
                >
                  <Upload className="h-4 w-4 mr-1" />
                  CSV Template
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => downloadTemplate?.("xlsx")}
                >
                  <FileSpreadsheet className="h-4 w-4 mr-1" />
                  Excel Template
                </Button>
              </div>
            </div>
          </div>

          <Separator className="my-4" />

          {/* File Upload Area */}
          <div
            className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
              isDragging
                ? "border-blue-500 bg-blue-50"
                : "border-gray-300 hover:border-gray-400"
            }`}
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={(e) => {
              e.preventDefault();
              setIsDragging(false);
            }}
            onDrop={handleDrop}
          >
            <FileSpreadsheet className="h-12 w-12 mx-auto mb-4 text-gray-400" />
            <h3 className="text-lg font-medium mb-2">
              Upload Filled Template
            </h3>
            <p className="text-gray-600 mb-4 dark:text-gray-300">
              Upload your completed template file to start import
            </p>

            <Button
              variant="outline"
              onClick={() => fileInputRef.current?.click()}
            >
              Choose File
            </Button>

            <input
              ref={fileInputRef}
              type="file"
              accept={acceptedFormats.join(",")}
              onChange={(e) => {
                const selectedFile = e.target.files?.[0];
                if (selectedFile) handleFileSelect(selectedFile);
              }}
              className="hidden"
            />

            <div className="mt-4 text-sm text-gray-500 dark:text-gray-300">
              <p>Supported formats: {acceptedFormats.join(", ")}</p>
              <p>Maximum file size: {maxFileSize}MB</p>
            </div>
          </div>

          {/* File Info (optional display) */}
          {/* {file && (
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg mt-2">
              <div className="flex items-center gap-3">
                <FileSpreadsheet className="h-6 w-6 text-blue-500" />
                <div>
                  <p className="font-medium">{file.name}</p>
                  <p className="text-sm text-gray-500">
                    {(file.size / 1024).toFixed(1)} KB
                  </p>
                </div>
              </div>
              <Button variant="ghost" size="sm" onClick={() => setFile(null)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
          )} */}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default TableImport;
