'use client';

import { useState, useRef, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Progress } from '@/components/ui/progress';
import { ImportSummary } from '@/lib/import/types';
import { FILE_SIZE_WARNING_THRESHOLD } from '@/lib/import/constants';
import { Upload, FileText, CheckCircle2, XCircle, AlertTriangle, Download } from 'lucide-react';

interface UploadState {
    file: File | null;
    uploading: boolean;
    progress: number;
    status: 'idle' | 'uploading' | 'processing' | 'complete' | 'error';
    results: ImportSummary | null;
    error: string | null;
    errorDetails?: {
        lineNumber?: number;
        statement?: string;
        originalError?: string;
    };
}

export default function ImportPage() {
    const [state, setState] = useState<UploadState>({
        file: null,
        uploading: false,
        progress: 0,
        status: 'idle',
        results: null,
        error: null,
    });

    const [dragActive, setDragActive] = useState(false);
    const [validationError, setValidationError] = useState<string | null>(null);
    const [sizeWarning, setSizeWarning] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    // Client-side file validation
    const validateFile = useCallback((file: File): { valid: boolean; error?: string; warning?: string } => {
        // Validate .sql extension
        const fileName = file.name.toLowerCase();
        if (!fileName.endsWith('.sql')) {
            return {
                valid: false,
                error: 'Only .sql files are allowed',
            };
        }

        // Check file size (warn if > 100MB)
        if (file.size > FILE_SIZE_WARNING_THRESHOLD) {
            const sizeMB = (file.size / (1024 * 1024)).toFixed(2);
            return {
                valid: true,
                warning: `Large file detected (${sizeMB} MB). Processing may take several minutes.`,
            };
        }

        return { valid: true };
    }, []);

    // Handle file selection
    const handleFileSelect = useCallback((file: File) => {
        const validation = validateFile(file);

        if (!validation.valid) {
            setValidationError(validation.error || 'Invalid file');
            setSizeWarning(null);
            setState(prev => ({ ...prev, file: null }));
            return;
        }

        setValidationError(null);
        setSizeWarning(validation.warning || null);
        setState(prev => ({ ...prev, file, status: 'idle', error: null, results: null }));
    }, [validateFile]);

    // Handle drag events
    const handleDrag = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === 'dragenter' || e.type === 'dragover') {
            setDragActive(true);
        } else if (e.type === 'dragleave') {
            setDragActive(false);
        }
    }, []);

    // Handle drop
    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);

        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFileSelect(e.dataTransfer.files[0]);
        }
    }, [handleFileSelect]);

    // Handle file input change
    const handleFileInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            handleFileSelect(e.target.files[0]);
        }
    }, [handleFileSelect]);

    // Handle upload
    const handleUpload = useCallback(async () => {
        if (!state.file) return;

        setState(prev => ({ ...prev, uploading: true, status: 'uploading', progress: 0, error: null }));

        try {
            const formData = new FormData();
            formData.append('file', state.file);

            // Simulate upload progress
            const progressInterval = setInterval(() => {
                setState(prev => {
                    if (prev.progress < 90) {
                        return { ...prev, progress: prev.progress + 10 };
                    }
                    return prev;
                });
            }, 200);

            const response = await fetch('/api/import-backup', {
                method: 'POST',
                body: formData,
            });

            clearInterval(progressInterval);

            const data = await response.json();

            if (!response.ok || !data.success) {
                setState(prev => ({
                    ...prev,
                    uploading: false,
                    status: 'error',
                    progress: 0,
                    error: data.error || 'Import failed',
                    errorDetails: data.details,
                }));
                return;
            }

            setState(prev => ({
                ...prev,
                uploading: false,
                status: 'complete',
                progress: 100,
                results: data.summary,
            }));
        } catch (error) {
            setState(prev => ({
                ...prev,
                uploading: false,
                status: 'error',
                progress: 0,
                error: error instanceof Error ? error.message : 'Upload failed',
            }));
        }
    }, [state.file]);

    // Handle retry
    const handleRetry = useCallback(() => {
        setState({
            file: null,
            uploading: false,
            progress: 0,
            status: 'idle',
            results: null,
            error: null,
        });
        setValidationError(null);
        setSizeWarning(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    }, []);

    // Format file size
    const formatFileSize = (bytes: number): string => {
        if (bytes < 1024) return `${bytes} B`;
        if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`;
        return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
    };

    // Download audit log
    const downloadAuditLog = useCallback(() => {
        if (!state.results) return;

        const logContent = [
            `SQL Backup Import - Audit Log`,
            `Timestamp: ${new Date(state.results.timestamp).toLocaleString()}`,
            `Duration: ${(state.results.duration / 1000).toFixed(2)}s`,
            `Total Statements: ${state.results.totalStatements}`,
            ``,
            `Row Counts:`,
            ...Object.entries(state.results.rowCounts).map(([table, count]) => `  ${table}: ${count}`),
            ``,
            `Warnings:`,
            ...state.results.warnings.map(w => `  - ${w}`),
        ].join('\n');

        const blob = new Blob([logContent], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `import-audit-${Date.now()}.log`;
        link.click();
        URL.revokeObjectURL(url);
    }, [state.results]);

    return (
        <div className="container max-w-4xl mx-auto py-10">
            <Card>
                <CardHeader>
                    <CardTitle>Import SQL Backup</CardTitle>
                    <CardDescription>
                        Upload a SQL backup file to import data into the database. The system will automatically
                        handle ID remapping and data transformation.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    {/* File Upload Area */}
                    {state.status === 'idle' && (
                        <div
                            className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${dragActive
                                ? 'border-primary bg-primary/5'
                                : 'border-muted-foreground/25 hover:border-muted-foreground/50'
                                }`}
                            onDragEnter={handleDrag}
                            onDragLeave={handleDrag}
                            onDragOver={handleDrag}
                            onDrop={handleDrop}
                        >
                            <Upload className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                            <div className="space-y-2">
                                <p className="text-lg font-medium">
                                    Drag and drop your SQL file here
                                </p>
                                <p className="text-sm text-muted-foreground">or</p>
                                <Button
                                    variant="outline"
                                    onClick={() => fileInputRef.current?.click()}
                                >
                                    Browse Files
                                </Button>
                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    accept=".sql"
                                    className="hidden"
                                    onChange={handleFileInputChange}
                                />
                            </div>
                            <p className="text-xs text-muted-foreground mt-4">
                                Only .sql files are supported (max 500MB)
                            </p>
                        </div>
                    )}

                    {/* Validation Error */}
                    {validationError && (
                        <Alert variant="destructive">
                            <XCircle className="h-4 w-4" />
                            <AlertTitle>Validation Error</AlertTitle>
                            <AlertDescription>{validationError}</AlertDescription>
                        </Alert>
                    )}

                    {/* Size Warning */}
                    {sizeWarning && (
                        <Alert>
                            <AlertTriangle className="h-4 w-4" />
                            <AlertTitle>Large File Warning</AlertTitle>
                            <AlertDescription>{sizeWarning}</AlertDescription>
                        </Alert>
                    )}

                    {/* Selected File Display */}
                    {state.file && state.status === 'idle' && (
                        <div className="flex items-center justify-between p-4 border rounded-lg">
                            <div className="flex items-center space-x-3">
                                <FileText className="h-8 w-8 text-primary" />
                                <div>
                                    <p className="font-medium">{state.file.name}</p>
                                    <p className="text-sm text-muted-foreground">
                                        {formatFileSize(state.file.size)}
                                    </p>
                                </div>
                            </div>
                            <div className="flex space-x-2">
                                <Button
                                    onClick={handleRetry}
                                    variant="outline"
                                    disabled={state.uploading}
                                >
                                    Cancel
                                </Button>
                                <Button
                                    onClick={handleUpload}
                                    disabled={state.uploading}
                                >
                                    {state.uploading ? 'Importing...' : 'Upload & Import'}
                                </Button>
                            </div>
                        </div>
                    )}

                    {/* Upload Progress */}
                    {(state.status === 'uploading' || state.status === 'processing') && (
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-3">
                                    <FileText className="h-8 w-8 text-primary" />
                                    <div>
                                        <p className="font-medium">{state.file?.name}</p>
                                        <p className="text-sm text-muted-foreground">
                                            {state.status === 'uploading' ? 'Uploading...' : 'Processing...'}
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <Progress value={state.progress} />
                            <p className="text-sm text-center text-muted-foreground">
                                {state.progress}% complete
                            </p>
                        </div>
                    )}

                    {/* Success Results */}
                    {state.status === 'complete' && state.results && (
                        <div className="space-y-4">
                            <Alert className="border-green-500 bg-green-50 dark:bg-green-950">
                                <CheckCircle2 className="h-4 w-4 text-green-600" />
                                <AlertTitle className="text-green-600">Import Successful</AlertTitle>
                                <AlertDescription className="text-green-600">
                                    Successfully imported {state.results.totalStatements} statements in{' '}
                                    {(state.results.duration / 1000).toFixed(2)} seconds
                                </AlertDescription>
                            </Alert>

                            {/* Row Counts */}
                            <div className="border rounded-lg p-4">
                                <h3 className="font-semibold mb-3">Rows Imported by Table</h3>
                                <div className="grid grid-cols-2 gap-2">
                                    {Object.entries(state.results.rowCounts).map(([table, count]) => (
                                        <div key={table} className="flex justify-between text-sm">
                                            <span className="text-muted-foreground">{table}:</span>
                                            <span className="font-medium">{count}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Warnings */}
                            {state.results.warnings.length > 0 && (
                                <Alert>
                                    <AlertTriangle className="h-4 w-4" />
                                    <AlertTitle>Warnings</AlertTitle>
                                    <AlertDescription>
                                        <ul className="list-disc list-inside space-y-1 mt-2">
                                            {state.results.warnings.map((warning, idx) => (
                                                <li key={idx} className="text-sm">{warning}</li>
                                            ))}
                                        </ul>
                                    </AlertDescription>
                                </Alert>
                            )}

                            {/* Actions */}
                            <div className="flex space-x-2">
                                <Button onClick={handleRetry} variant="outline">
                                    Import Another File
                                </Button>
                                <Button onClick={downloadAuditLog} variant="outline">
                                    <Download className="mr-2 h-4 w-4" />
                                    Download Audit Log
                                </Button>
                            </div>
                        </div>
                    )}

                    {/* Error Display */}
                    {state.status === 'error' && (
                        <div className="space-y-4">
                            <Alert variant="destructive">
                                <XCircle className="h-4 w-4" />
                                <AlertTitle>Import Failed</AlertTitle>
                                <AlertDescription>
                                    <p className="mb-2">{state.error}</p>
                                    {state.errorDetails && (
                                        <div className="text-xs space-y-1 mt-2">
                                            {state.errorDetails.lineNumber && (
                                                <p>Line: {state.errorDetails.lineNumber}</p>
                                            )}
                                            {state.errorDetails.statement && (
                                                <p className="font-mono bg-destructive/10 p-2 rounded">
                                                    {state.errorDetails.statement}
                                                </p>
                                            )}
                                            {state.errorDetails.originalError && (
                                                <p className="text-muted-foreground">
                                                    {state.errorDetails.originalError}
                                                </p>
                                            )}
                                        </div>
                                    )}
                                </AlertDescription>
                            </Alert>
                            <Button onClick={handleRetry} variant="outline">
                                Try Again
                            </Button>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
