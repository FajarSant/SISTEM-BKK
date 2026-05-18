"use client";

import { useState } from "react";
import {
  Upload,
  Download,
  AlertCircle,
  CheckCircle,
  XCircle,
  FileUp,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";

interface ImportData {
  nisn: string;
  nama: string;
  email: string;
  password: string;
  peran: string;
  telepon?: string;
  alamat?: string;
  tanggal_lahir?: string;
  jenis_kelamin?: string;
  angkatan?: string;
  jurusan?: string;
  status_saat_ini?: string;
}

interface ImportResult {
  status: "pending" | "success" | "error";
  data?: ImportData;
  error?: string;
}

export default function ImportPenggunaPage() {
  const [file, setFile] = useState<File | null>(null);
  const [previewData, setPreviewData] = useState<ImportResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [importing, setImporting] = useState(false);
  const [importProgress, setImportProgress] = useState(0);
  const [importSummary, setImportSummary] = useState<{
    total: number;
    success: number;
    failed: number;
  } | null>(null);

  const handleFileSelect = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const selectedFile = event.target.files?.[0];
    if (!selectedFile) return;

    if (!selectedFile.name.match(/\.(csv|xlsx?)$/i)) {
      toast.error("Format file tidak didukung. Gunakan CSV atau Excel.");
      return;
    }

    setFile(selectedFile);
    await parseFile(selectedFile);
  };

  const parseFile = async (file: File) => {
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/import/pengguna/preview", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (!response.ok) {
        toast.error(result.error || "Gagal membaca file");
        setPreviewData([]);
        return;
      }

      setPreviewData(result.data);
      if (result.data.length === 0) {
        toast.warning("File kosong atau format tidak valid");
      }
    } catch (error) {
      console.error("Error parsing file:", error);
      toast.error("Gagal membaca file");
      setPreviewData([]);
    } finally {
      setLoading(false);
    }
  };

  const handleImport = async () => {
    if (!file || previewData.length === 0) {
      toast.error("Silakan pilih file terlebih dahulu");
      return;
    }

    setImporting(true);
    setImportProgress(0);
    setImportSummary(null);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/import/pengguna", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (!response.ok) {
        toast.error(result.error || "Gagal melakukan import");
        return;
      }

      setImportSummary({
        total: result.data.total,
        success: result.data.success,
        failed: result.data.failed,
      });

      if (result.data.failed === 0) {
        toast.success(
          `Berhasil import ${result.data.success} pengguna!`
        );
        // Reset form
        setFile(null);
        setPreviewData([]);
      } else {
        toast.warning(
          `Import selesai: ${result.data.success} berhasil, ${result.data.failed} gagal`
        );
      }

      setImportProgress(100);
    } catch (error) {
      console.error("Error importing:", error);
      toast.error("Gagal melakukan import");
    } finally {
      setImporting(false);
    }
  };

  const downloadTemplate = () => {
    const template = `NISN,Nama,Email,Password,Peran,Telepon,Alamat,Tanggal Lahir,Jenis Kelamin,Angkatan,Jurusan,Status Saat Ini
1234567890,Budi Santoso,budi@example.com,password123,siswa,081234567890,Jl. Merdeka 123,2005-01-15,L,2022,RPL,SEKOLAH
1234567891,Siti Nurhaliza,siti@example.com,password123,siswa,081234567891,Jl. Ahmad Yani 456,2006-03-20,P,2023,TKJ,KULIAH
1234567892,Ahmad Wijaya,ahmad@example.com,password123,alumni,081234567892,Jl. Gatot Subroto 789,2004-06-10,L,2021,AKL,BEKERJA`;

    const element = document.createElement("a");
    element.setAttribute(
      "href",
      "data:text/csv;charset=utf-8," + encodeURIComponent(template)
    );
    element.setAttribute("download", "template_import_pengguna.csv");
    element.style.display = "none";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const validData = previewData.filter((item) => item.status !== "error");
  const errorData = previewData.filter((item) => item.status === "error");
  const successPercentage =
    previewData.length > 0
      ? Math.round((validData.length / previewData.length) * 100)
      : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Import Pengguna
          </h1>
          <p className="text-gray-600 mt-2">
            Import data pengguna dari file CSV atau Excel
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Upload Section */}
          <div className="lg:col-span-2 space-y-6">
            {/* File Upload Card */}
            <Card>
              <CardHeader>
                <CardTitle>Pilih File</CardTitle>
                <CardDescription>
                  Upload file CSV atau Excel dengan data pengguna
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-gray-400 transition-colors cursor-pointer"
                  onClick={() =>
                    document.getElementById("file-input")?.click()
                  }
                >
                  <FileUp className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                  <p className="font-medium text-gray-700">
                    Pilih atau drag file di sini
                  </p>
                  <p className="text-sm text-gray-500 mt-1">
                    Format: CSV atau Excel (.xlsx, .xls)
                  </p>
                </div>
                <input
                  id="file-input"
                  type="file"
                  accept=".csv,.xlsx,.xls"
                  onChange={handleFileSelect}
                  className="hidden"
                />

                {file && (
                  <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <p className="text-sm font-medium text-blue-900">
                      File terpilih: {file.name}
                    </p>
                    <p className="text-xs text-blue-700 mt-1">
                      Ukuran: {(file.size / 1024).toFixed(2)} KB
                    </p>
                  </div>
                )}

                <Button
                  onClick={downloadTemplate}
                  variant="outline"
                  className="w-full"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download Template
                </Button>
              </CardContent>
            </Card>

            {/* Preview Section */}
            {previewData.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Preview Data</CardTitle>
                  <CardDescription>
                    {validData.length} data valid, {errorData.length} data
                    bermasalah
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Progress Bar */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Data Valid</span>
                      <span className="font-medium">{successPercentage}%</span>
                    </div>
                    <Progress value={successPercentage} className="h-2" />
                  </div>

                  {/* Error Alert */}
                  {errorData.length > 0 && (
                    <Alert className="border-red-200 bg-red-50">
                      <AlertCircle className="h-4 w-4 text-red-600" />
                      <AlertDescription className="text-red-700 ml-2">
                        Ada {errorData.length} data yang bermasalah. Perbaiki
                        sebelum melakukan import.
                      </AlertDescription>
                    </Alert>
                  )}

                  {/* Data Table */}
                  <div className="rounded-md border overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-gray-50">
                          <TableHead className="w-[50px]">Status</TableHead>
                          <TableHead>NISN</TableHead>
                          <TableHead>Nama</TableHead>
                          <TableHead>Email</TableHead>
                          <TableHead>Peran</TableHead>
                          <TableHead>Pesan</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {previewData.map((item, index) => (
                          <TableRow key={index}>
                            <TableCell>
                              {item.status === "error" ? (
                                <XCircle className="w-5 h-5 text-red-500" />
                              ) : (
                                <CheckCircle className="w-5 h-5 text-green-500" />
                              )}
                            </TableCell>
                            <TableCell className="text-sm font-medium">
                              {item.data?.nisn || "-"}
                            </TableCell>
                            <TableCell className="text-sm">
                              {item.data?.nama || "-"}
                            </TableCell>
                            <TableCell className="text-sm">
                              {item.data?.email || "-"}
                            </TableCell>
                            <TableCell>
                              <Badge variant="outline">
                                {item.data?.peran || "-"}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-sm text-red-600">
                              {item.error || "✓ Valid"}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>

                  {/* Import Button */}
                  <Button
                    onClick={handleImport}
                    disabled={importing || errorData.length > 0}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                  >
                    {importing ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Mengimport...
                      </>
                    ) : (
                      <>
                        <Upload className="w-4 h-4 mr-2" />
                        Import {validData.length} Data
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* Loading State */}
            {loading && (
              <Card>
                <CardContent className="flex items-center justify-center py-12">
                  <div className="text-center">
                    <Loader2 className="w-8 h-8 animate-spin text-blue-600 mx-auto mb-2" />
                    <p className="text-gray-600">Membaca file...</p>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Info Section */}
          <div className="space-y-4">
            {/* Instructions Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Panduan Import</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-gray-600">
                <div>
                  <p className="font-medium text-gray-900 mb-1">
                    Format Kolom (wajib):
                  </p>
                  <ul className="list-disc list-inside space-y-1">
                    <li>NISN</li>
                    <li>Nama</li>
                    <li>Email</li>
                    <li>Password</li>
                    <li>Peran</li>
                  </ul>
                </div>
                <div>
                  <p className="font-medium text-gray-900 mb-1">
                    Format Kolom (opsional):
                  </p>
                  <ul className="list-disc list-inside space-y-1">
                    <li>Telepon</li>
                    <li>Alamat</li>
                    <li>Tanggal Lahir</li>
                    <li>Jenis Kelamin</li>
                    <li>Angkatan</li>
                    <li>Jurusan</li>
                    <li>Status Saat Ini</li>
                  </ul>
                </div>
                <div className="pt-3 border-t">
                  <p className="font-medium text-gray-900 mb-1">Peran Valid:</p>
                  <ul className="list-disc list-inside space-y-1">
                    <li>admin</li>
                    <li>siswa</li>
                    <li>alumni</li>
                    <li>guru</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Import Summary */}
            {importSummary && (
              <Card className="border-green-200 bg-green-50">
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    Ringkasan Import
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-600">Total Data</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {importSummary.total}
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-2 bg-white rounded">
                      <p className="text-xs text-gray-600">Berhasil</p>
                      <p className="text-lg font-bold text-green-600">
                        {importSummary.success}
                      </p>
                    </div>
                    <div className="p-2 bg-white rounded">
                      <p className="text-xs text-gray-600">Gagal</p>
                      <p className="text-lg font-bold text-red-600">
                        {importSummary.failed}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
