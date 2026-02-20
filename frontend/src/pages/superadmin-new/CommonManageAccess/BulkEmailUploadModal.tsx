import React, { useState, useRef, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import * as XLSX from "xlsx";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Upload,
  FileUp,
  Check,
  X,
  Download,
  Loader2,
  Mail,
  AlertTriangle,
} from "lucide-react";
import "./Bulkupload.css";

interface EmailStatus {
  email: string;
  isValid: boolean;
  isAvailable?: boolean;
  status: "validating" | "available" | "not_available" | "invalid";
}

interface BulkEmailUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onEmailsProcessed: (validEmails: (string | { email: string })[]) => void;
  users: any[];
}

// Dummy data for validation - replace with actual API call later
const DUMMY_EXISTING_EMAILS = [
  "john.doe@example.com",
  "sarah.johnson@techcorp.com",
  "mike.wilson@university.edu",
  "lisa.chen@company.org",
  "david.brown@school.edu",
];

const BulkEmailUploadModal: React.FC<BulkEmailUploadModalProps> = ({
  isOpen,
  onClose,
  onEmailsProcessed,
  users,
}) => {
  const [emailInput, setEmailInput] = useState("");
  const [emailList, setEmailList] = useState<EmailStatus[]>([]);
  const [isValidating, setIsValidating] = useState(false);
  const [validationProgress, setValidationProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Email validation regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Extract emails from text using multiple separators
  const extractEmails = (text: string): string[] => {
    if (!text.trim()) return [];

    // Split by space, comma, semicolon, or newline
    const emails = text
      .split(/[\s,;]+|\r?\n/)
      .map((email) => email.trim())
      .filter((email) => email.length > 0);

    // Remove duplicates
    return [...new Set(emails)];
  };

  // Validate emails in real-time
  useEffect(() => {
    const emails = extractEmails(emailInput);
    const emailStatuses: EmailStatus[] = emails.map((email) => ({
      email,
      isValid: emailRegex.test(email),
      status: emailRegex.test(email) ? "validating" : "invalid",
    }));

    setEmailList(emailStatuses);

    // If we have valid emails, start validation process
    if (emailStatuses.some((e) => e.isValid)) {
      validateEmailsWithBackend(emailStatuses.filter((e) => e.isValid));
    }
  }, [emailInput]);

  // Simulate backend validation (replace with actual API call)
  const validateEmailsWithBackend = async (validEmails: EmailStatus[]) => {
    setIsValidating(true);

    // ✅ Fast parallel validation
    const results: EmailStatus[] = validEmails.map((email) => {
      const isAvailable = users.some(
        (u) => u.email.toLowerCase().trim() === email.email.toLowerCase().trim()
      );
      return {
        ...email,
        isAvailable,
        status: isAvailable
          ? "available"
          : ("not_available" as "available" | "not_available"),
      };
    });

    // ✅ Update all at once (no delay)
    setEmailList((prev) =>
      prev.map((e) => {
        const found = results.find((r) => r.email === e.email);
        return found ? found : e;
      })
    );
    setValidationProgress(100);
    setIsValidating(false);
  };

  // Handle file upload
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    console.log("📁 File selected:", file.name);

    const reader = new FileReader();

    reader.onload = (e) => {
      const data = e.target?.result;
      let emails: string[] = [];

      if (file.name.endsWith(".xlsx") || file.name.endsWith(".xls")) {
        // ✅ Parse Excel file using xlsx
        const workbook = XLSX.read(data, { type: "binary" });
        const firstSheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[firstSheetName];

        // Convert sheet to JSON
        const rows = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

        console.log("🧾 Excel rows detected:", rows.length);

        // Loop through all cells to find valid emails
        rows.forEach((row: any) => {
          row.forEach((cell: any) => {
            if (typeof cell === "string" && emailRegex.test(cell.trim())) {
              emails.push(cell.trim().toLowerCase());
            }
          });
        });
      } else {
        // ✅ Handle CSV / TXT files (as before)
        const text = data as string;
        const lines = text.split(/\r\n|\n/);
        lines.forEach((line) => {
          const parts = line.split(/[\s,;]+/);
          parts.forEach((part) => {
            const email = part.trim().toLowerCase();
            if (emailRegex.test(email)) emails.push(email);
          });
        });
      }

      // ✅ Remove duplicates
      const uniqueEmails = [...new Set(emails)];
      console.log("📧 Total unique emails found:", uniqueEmails.length);

      // Add to existing input field
      const currentEmails = emailInput ? emailInput + ", " : "";
      setEmailInput(currentEmails + uniqueEmails.join(", "));
    };

    // Use correct reading mode depending on file type
    if (file.name.endsWith(".xlsx") || file.name.endsWith(".xls")) {
      reader.readAsBinaryString(file); // Excel needs binary mode
    } else {
      reader.readAsText(file); // CSV/TXT as text
    }

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Download Excel template for email upload
  const handleDownloadTemplate = () => {
    const ws = XLSX.utils.aoa_to_sheet([
      ["Email"],
      ["example1@email.com"],
      ["example2@email.com"],
      ["example3@email.com"],
    ]);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Emails");
    XLSX.writeFile(wb, "email_upload_template.xlsx");
  };

  // Export functions
  const exportEmails = (type: "valid" | "invalid") => {
    const filteredEmails = emailList.filter((e) =>
      type === "valid" ? e.status === "available" : e.status !== "available"
    );

    const emailText = filteredEmails.map((e) => e.email).join("\n");
    const blob = new Blob([emailText], { type: "text/plain" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = `${type}_emails.txt`;
    a.click();

    URL.revokeObjectURL(url);
  };

  // Process valid emails and close modal
  const handleOk = () => {
    // Collect both available and not registered emails
    const processedEmails = emailList
      .filter((e) => e.status === "available" || e.status === "not_available")
      .map((e) => {
        if (e.status === "not_available") {
          return { email: e.email };
        }
        return { email: e.email };
      });

    onEmailsProcessed(processedEmails);
    // onClose();

    // Reset state
    setEmailInput("");
    setEmailList([]);
  };

  // Get statistics
  const stats = {
    total: emailList.length,
    valid: emailList.filter((e) => e.isValid).length,
    available: emailList.filter((e) => e.status === "available").length,
    notAvailable: emailList.filter((e) => e.status === "not_available").length,
    invalid: emailList.filter((e) => !e.isValid).length,
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent
        onInteractOutside={(e) => e.preventDefault()}
        className="max-w-4xl max-h-[90vh] overflow-hidden flex flex-col"
      >
        <DialogHeader>
          <DialogTitle className="text-xl font-bold flex items-center gap-2">
            <Mail className="h-5 w-5" />
            Bulk Email Uploadsss
          </DialogTitle>
        </DialogHeader>

        <div className="flex-1 overflow-x-auto space-y-6 p-1">
          {/* Input Section */}
          <div className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 items-center">
              {/* Email Input - Takes 3 columns */}
              <div className="lg:col-span-3">
                <Label className="text-sm font-medium mb-2 block">
                  Email List
                </Label>
                <Input
                  placeholder="Paste emails separated by space, comma, semicolon, or new line..."
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  className="w-full"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Supports: space, comma (,), semicolon (;), or line breaks
                </p>
              </div>

              {/* Upload & Download Template Buttons */}
              <div className="lg:col-span-1 mt-2 flex flex-col gap-2">
                <Button
                  variant="outline"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full flex items-center justify-center gap-2 h-12"
                >
                  <Upload className="h-4 w-4" />
                  <span className=" sm:inline">Upload Excel</span>
                  {/* <span className="sm:hidden">Excel</span> */}
                </Button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".csv,.xlsx,.xls,.txt"
                  className="hidden"
                  onChange={handleFileUpload}
                />
              </div>
            </div>

            {/* Progress Bar */}
            {isValidating && (
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span className="text-sm">Validating emails...</span>
                </div>
                <Progress value={validationProgress} className="h-2" />
              </div>
            )}

            {/* Statistics */}
            {stats.total > 0 && (
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline">Total: {stats.total}</Badge>
                <Badge
                  variant="outline"
                  className="bg-blue-50 dark:bg-gray-900"
                >
                  Valid: {stats.valid}
                </Badge>
                <Badge
                  variant="outline"
                  className="bg-green-50 dark:bg-gray-900"
                >
                  Login Users: {stats.available}
                </Badge>
                <Badge variant="outline" className="bg-red-50 dark:bg-gray-900">
                  Not Registered: {stats.notAvailable}
                </Badge>
                {stats.invalid > 0 && (
                  <Badge
                    variant="outline"
                    className="bg-yellow-50 dark:bg-gray-900"
                  >
                    Invalid: {stats.invalid}
                  </Badge>
                )}
              </div>
            )}
          </div>

          {/* Email List */}
          {emailList.length > 0 && (
            <div className="border rounded-lg overflow-hidden">
              <div className="flex items-center justify-between p-4 border-b bg-gray-50 dark:bg-gray-800">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-gray-600 dark:text-white" />
                  <span className="text-sm font-medium">Processed Emails</span>
                </div>
                <span className="text-sm font-medium ">Status</span>
              </div>

              <div className="max-h-80 overflow-y-auto">
                {emailList.map((emailStatus, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 border-b last:border-b-0 hover:bg-gray-50 hover:dark:bg-gray-700 transition-colors"
                  >
                    <div className="flex-1 min-w-0 pr-4">
                      <span className="text-sm font-medium  break-all">
                        {emailStatus.email}
                      </span>
                    </div>

                    <div className="flex-shrink-0">
                      {emailStatus.status === "validating" && (
                        <Badge
                          variant="outline"
                          className="bg-blue-50 text-blue-700 border-blue-200"
                        >
                          <Loader2 className="h-3 w-3 animate-spin mr-1" />
                          Checking...
                        </Badge>
                      )}
                      {emailStatus.status === "available" && (
                        <Badge
                          variant="outline"
                          className="bg-green-50 text-green-700 border-green-200"
                        >
                          <Check className="h-3 w-3 mr-1" />
                          Registered
                        </Badge>
                      )}
                      {emailStatus.status === "not_available" && (
                        <Badge
                          variant="outline"
                          className="bg-red-50 text-red-700 border-red-200"
                        >
                          <X className="h-3 w-3 mr-1" />
                          Not Registered
                        </Badge>
                      )}
                      {emailStatus.status === "invalid" && (
                        <Badge
                          variant="outline"
                          className="bg-yellow-50 text-yellow-700 border-yellow-200"
                        >
                          <AlertTriangle className="h-3 w-3 mr-1" />
                          Invalid Format
                        </Badge>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Export Options */}
          {stats.total > 0 && (
            <div className="bg-gray-100 flex-wrap dark:bg-gray-900 p-4 rounded-lg">
              <h4 className="font-semibold  mb-3 flex items-center gap-2">
                <Download className="h-4 w-4" />
                Export Options
              </h4>
              <div className="flex flex-wrap gap-3">
                {stats.available > 0 && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => exportEmails("valid")}
                    // className="flex items-center gap-2 bg-white hover:bg-green-50 border-green-200"
                  >
                    <Download className="h-4 w-4 text-green-600" />
                    <span>Login Users Emails ({stats.available})</span>
                  </Button>
                )}
                {stats.notAvailable + stats.invalid > 0 && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => exportEmails("invalid")}
                    // className="flex items-center gap-2 bg-white hover:bg-red-50 border-red-200"
                  >
                    <Download className="h-4 w-4 text-red-600" />
                    <span>
                      Not Registered Emails (
                      {stats.notAvailable + stats.invalid})
                    </span>
                  </Button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="flex  flex-wrap  justify-between items-center gap-3 pt-4 border-t  px-6 py-4 -mx-6 -mb-6 rounded-b-lg">
          <Button
            title="Dowload Template"
            variant="outline"
            onClick={handleDownloadTemplate}
            className="flex items-center justify-center gap-2 h-10"
          >
            <Download className="h-4 w-4" />
            <span className="make-this-visible-only-when-large-screen">
              Download Template
            </span>
          </Button>
          <div className="flex gap-3 order-1 sm:order-2">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button
              onClick={handleOk}
              disabled={stats.available + stats.notAvailable === 0}
              className="flex items-center gap-2 min-w-[160px]"
            >
              <Check className="h-4 w-4" />
              Add Emails ({stats.available + stats.notAvailable})
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default BulkEmailUploadModal;
