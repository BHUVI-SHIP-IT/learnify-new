import { useState } from 'react';
import { Upload, Link as LinkIcon, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function PDFViewerPanel() {
    const [pdfUrl, setPdfUrl] = useState<string>('');
    const [urlInput, setUrlInput] = useState('');

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files && files[0]) {
            const url = URL.createObjectURL(files[0]);
            setPdfUrl(url);
        }
    };

    const handleUrlLoad = () => {
        if (urlInput.trim()) {
            setPdfUrl(urlInput);
        }
    };

    const handleClose = () => {
        setPdfUrl('');
        setUrlInput('');
    };

    return (
        <div className="h-full flex flex-col bg-gray-900 overflow-hidden">
            {/* Toolbar */}
            <div className="flex items-center justify-between p-3 bg-white/5 border-b border-white/10 shrink-0">
                <span className="text-sm font-bold text-muted-foreground uppercase tracking-wider">
                    {pdfUrl ? 'PDF Document' : 'Load PDF'}
                </span>

                {pdfUrl && (
                    <Button
                        onClick={handleClose}
                        variant="ghost"
                        size="sm"
                        className="h-8 px-3 rounded-lg hover:bg-white/10 text-xs font-bold uppercase tracking-wider"
                    >
                        <X size={16} className="mr-2" />
                        Close
                    </Button>
                )}
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-hidden bg-gray-800/50 flex items-center justify-center p-4 react-grid-ignore">
                {!pdfUrl ? (
                    <div className="max-w-md w-full space-y-6 text-center">
                        <div className="space-y-2">
                            <h3 className="text-xl font-heading font-bold">Open a PDF Document</h3>
                            <p className="text-muted-foreground text-sm">Upload a PDF file or enter a URL</p>
                        </div>

                        <div className="space-y-4">
                            <div className="flex gap-2">
                                <Input
                                    value={urlInput}
                                    onChange={(e) => setUrlInput(e.target.value)}
                                    placeholder="https://example.com/document.pdf"
                                    className="bg-white/5 border-white/10"
                                    onKeyPress={(e) => e.key === 'Enter' && handleUrlLoad()}
                                />
                                <Button onClick={handleUrlLoad} className="bg-primary text-black font-bold">
                                    <LinkIcon size={16} />
                                </Button>
                            </div>

                            <div className="relative">
                                <div className="absolute inset-0 flex items-center">
                                    <span className="w-full border-t border-white/10" />
                                </div>
                                <div className="relative flex justify-center text-xs uppercase">
                                    <span className="bg-gray-900 px-2 text-muted-foreground">Or</span>
                                </div>
                            </div>

                            <div>
                                <input
                                    type="file"
                                    accept="application/pdf"
                                    onChange={handleFileUpload}
                                    className="hidden"
                                    id="pdf-upload"
                                />
                                <label
                                    htmlFor="pdf-upload"
                                    className="flex items-center justify-center gap-2 w-full h-24 rounded-xl border-2 border-dashed border-white/10 hover:border-primary/50 hover:bg-white/5 cursor-pointer transition-all"
                                >
                                    <Upload size={24} className="text-primary" />
                                    <span className="font-bold text-sm">Upload Local PDF</span>
                                </label>
                            </div>
                        </div>

                        <p className="text-xs text-muted-foreground mt-4">
                            Note: For URLs, ensure CORS headers are allowed by the server.
                        </p>
                    </div>
                ) : (
                    <iframe
                        src={pdfUrl}
                        className="w-full h-full border-0 bg-white"
                        title="PDF Viewer"
                    />
                )}
            </div>
        </div>
    );
}
