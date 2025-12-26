import { useState } from 'react';
import { Terminal as TerminalIcon, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface CommandHistory {
    command: string;
    output: string;
    timestamp: Date;
}

const mockCommands: Record<string, string> = {
    'help': 'Available commands:\n  help - Show this help message\n  clear - Clear terminal\n  ls - List files\n  pwd - Print working directory\n  echo [text] - Print text\n  date - Show current date',
    'ls': 'src/\npackage.json\nREADME.md\ntsconfig.json',
    'pwd': '/workspace/my-project',
    'date': new Date().toString(),
    'clear': '',
};

export default function TerminalPanel() {
    const [history, setHistory] = useState<CommandHistory[]>([
        {
            command: 'welcome',
            output: 'Welcome to Learnify Terminal!\nType "help" for available commands.',
            timestamp: new Date(),
        },
    ]);
    const [currentCommand, setCurrentCommand] = useState('');

    const handleCommand = (cmd: string) => {
        const trimmedCmd = cmd.trim();
        if (!trimmedCmd) return;

        let output = '';

        if (trimmedCmd === 'clear') {
            setHistory([]);
            setCurrentCommand('');
            return;
        }

        if (trimmedCmd.startsWith('echo ')) {
            output = trimmedCmd.substring(5);
        } else if (mockCommands[trimmedCmd]) {
            output = mockCommands[trimmedCmd];
        } else {
            output = `Command not found: ${trimmedCmd}\nType "help" for available commands.`;
        }

        setHistory([
            ...history,
            {
                command: trimmedCmd,
                output,
                timestamp: new Date(),
            },
        ]);
        setCurrentCommand('');
    };

    const handleClear = () => {
        setHistory([]);
    };

    return (
        <div className="h-full flex flex-col bg-black/80 font-mono">
            {/* Terminal Header */}
            <div className="flex items-center justify-between px-4 py-2 bg-white/5 border-b border-white/10">
                <div className="flex items-center gap-2">
                    <TerminalIcon size={16} className="text-green-400" />
                    <span className="text-xs font-bold text-green-400">TERMINAL</span>
                </div>
                <Button
                    onClick={handleClear}
                    variant="ghost"
                    size="sm"
                    className="h-7 px-2 rounded-lg hover:bg-white/10 text-xs"
                >
                    <Trash2 size={14} className="mr-1" />
                    Clear
                </Button>
            </div>

            {/* Terminal Output */}
            <div className="flex-1 overflow-auto custom-scrollbar p-4 space-y-2 react-grid-ignore">
                {history.map((item, index) => (
                    <div key={index} className="space-y-1">
                        <div className="flex items-center gap-2">
                            <span className="text-green-400">$</span>
                            <span className="text-white">{item.command}</span>
                        </div>
                        {item.output && (
                            <div className="text-gray-400 text-sm whitespace-pre-wrap pl-4">
                                {item.output}
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {/* Terminal Input */}
            <div className="flex items-center gap-2 px-4 py-3 bg-white/5 border-t border-white/10">
                <span className="text-green-400">$</span>
                <input
                    type="text"
                    value={currentCommand}
                    onChange={(e) => setCurrentCommand(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                            handleCommand(currentCommand);
                        }
                    }}
                    className="flex-1 bg-transparent border-none outline-none text-white text-sm"
                    placeholder="Type a command..."
                    autoFocus
                />
            </div>
        </div>
    );
}
