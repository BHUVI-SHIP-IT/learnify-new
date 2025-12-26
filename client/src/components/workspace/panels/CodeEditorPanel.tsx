import { useState } from 'react';
import Editor from '@monaco-editor/react';
import { Play, Download, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';

const languages = [
    { id: 'javascript', name: 'JavaScript' },
    { id: 'typescript', name: 'TypeScript' },
    { id: 'python', name: 'Python' },
    { id: 'java', name: 'Java' },
    { id: 'cpp', name: 'C++' },
    { id: 'html', name: 'HTML' },
    { id: 'css', name: 'CSS' },
];

const defaultCode = {
    javascript: '// Write your JavaScript code here\nconsole.log("Hello, World!");',
    typescript: '// Write your TypeScript code here\nconst greeting: string = "Hello, World!";\nconsole.log(greeting);',
    python: '# Write your Python code here\nprint("Hello, World!")',
    java: '// Write your Java code here\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello, World!");\n    }\n}',
    cpp: '// Write your C++ code here\n#include <iostream>\n\nint main() {\n    std::cout << "Hello, World!" << std::endl;\n    return 0;\n}',
    html: '<!-- Write your HTML code here -->\n<!DOCTYPE html>\n<html>\n<head>\n    <title>My Page</title>\n</head>\n<body>\n    <h1>Hello, World!</h1>\n</body>\n</html>',
    css: '/* Write your CSS code here */\nbody {\n    font-family: Arial, sans-serif;\n    background-color: #f0f0f0;\n}',
};

export default function CodeEditorPanel() {
    const [language, setLanguage] = useState('javascript');
    const [code, setCode] = useState(defaultCode.javascript);
    const [output, setOutput] = useState('');

    const handleLanguageChange = (newLang: string) => {
        setLanguage(newLang);
        setCode(defaultCode[newLang as keyof typeof defaultCode] || '');
        setOutput('');
    };

    const handleRunCode = () => {
        // Mock code execution
        setOutput(`> Running ${language} code...\n> Output: Hello, World!\n> Execution completed successfully.`);
    };

    return (
        <div className="h-full flex flex-col">
            {/* Toolbar */}
            <div className="flex items-center justify-between gap-3 p-3 bg-white/5 border-b border-white/10">
                <div className="flex items-center gap-2">
                    <select
                        value={language}
                        onChange={(e) => handleLanguageChange(e.target.value)}
                        className="h-9 px-3 rounded-lg bg-white/5 border border-white/10 text-sm font-bold uppercase tracking-wider cursor-pointer hover:bg-white/10 transition-all"
                    >
                        {languages.map((lang) => (
                            <option key={lang.id} value={lang.id} className="bg-black">
                                {lang.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="flex items-center gap-2">
                    <Button
                        onClick={handleRunCode}
                        size="sm"
                        className="h-9 px-4 rounded-lg bg-primary text-black hover:scale-105 active:scale-95 transition-all font-bold uppercase tracking-wider"
                    >
                        <Play size={14} className="mr-2" />
                        Run
                    </Button>
                    <Button
                        variant="ghost"
                        size="sm"
                        className="h-9 w-9 rounded-lg hover:bg-white/10"
                    >
                        <Download size={16} />
                    </Button>
                    <Button
                        variant="ghost"
                        size="sm"
                        className="h-9 w-9 rounded-lg hover:bg-white/10"
                    >
                        <Settings size={16} />
                    </Button>
                </div>
            </div>

            {/* Editor */}
            <div className="flex-1 react-grid-ignore">
                <Editor
                    height="100%"
                    language={language}
                    value={code}
                    onChange={(value) => setCode(value || '')}
                    theme="vs-dark"
                    options={{
                        minimap: { enabled: false },
                        fontSize: 14,
                        lineNumbers: 'on',
                        roundedSelection: true,
                        scrollBeyondLastLine: false,
                        automaticLayout: true,
                        tabSize: 2,
                    }}
                />
            </div>

            {/* Output */}
            <div className="h-32 p-4 bg-black/50 border-t border-white/10 overflow-auto custom-scrollbar react-grid-ignore">
                {output ? (
                    <pre className="text-xs text-green-400 font-mono whitespace-pre-wrap">{output}</pre>
                ) : (
                    <div className="text-xs text-muted-foreground font-mono">
                        ▶ Click "Run" to execute your code. Output will appear here.
                    </div>
                )}
            </div>
        </div>
    );
}
