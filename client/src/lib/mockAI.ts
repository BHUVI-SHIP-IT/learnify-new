// Mock AI responses for demonstration
export const mockAIResponses: Record<string, string> = {
    'hello': 'Hello! I\'m your AI tutor. I\'m here to help you learn anything you want. What would you like to learn today?',
    'hi': 'Hi there! Ready to learn something new? Ask me about programming, math, science, or any topic!',
    'react': 'React is a JavaScript library for building user interfaces. It was developed by Facebook and is now maintained by Meta and a community of developers. React allows you to create reusable UI components and manage application state efficiently.\n\nKey concepts in React include:\n1. Components - Reusable pieces of UI\n2. Props - Data passed to components\n3. State - Component-specific data\n4. Hooks - Functions that let you use React features\n\nWould you like me to explain any of these concepts in detail?',
    'hooks': 'React Hooks are functions that let you use state and other React features in functional components.\n\nMost common hooks:\n• useState - Manage component state\n• useEffect - Handle side effects\n• useContext - Access context values\n• useRef - Reference DOM elements\n• useMemo - Memoize expensive calculations\n\nWant to learn about a specific hook?',
    'python': 'Python is a high-level, interpreted programming language known for its simplicity and readability. It\'s widely used in web development, data science, machine learning, and automation.\n\nKey features:\n- Easy to learn syntax\n- Extensive standard library\n- Dynamic typing\n- Object-oriented and functional programming support\n\nWhat aspect of Python would you like to explore?',
    'javascript': 'JavaScript is a versatile programming language primarily used for web development. It runs in browsers and on servers (Node.js).\n\nCore concepts:\n1. Variables (let, const, var)\n2. Functions\n3. Objects and Arrays\n4. Async programming (Promises, async/await)\n5. DOM manipulation\n\nWhat would you like to learn about JavaScript?',
    'array': 'JavaScript arrays are ordered collections of values. They can hold any data type and have many useful methods.\n\nCommon array methods:\n• push/pop - Add/remove from end\n• shift/unshift - Add/remove from start\n• map - Transform each element\n• filter - Select elements\n• reduce - Combine elements\n\nWant examples of any method?',
};

export async function* simulateStreamingResponse(message: string): AsyncGenerator<string> {
    // Find matching response or use default
    const lowerMessage = message.toLowerCase();
    let response = 'I understand you\'re asking about "' + message + '". Let me help you with that!\n\nCould you please be more specific about what you\'d like to know? I can explain concepts, provide examples, or answer specific questions about programming, math, science, and more.';

    for (const [key, value] of Object.entries(mockAIResponses)) {
        if (lowerMessage.includes(key)) {
            response = value;
            break;
        }
    }

    // Simulate streaming by yielding characters with delay
    for (const char of response) {
        yield char;
        await new Promise(resolve => setTimeout(resolve, 20));
    }
}

export function generateConversationTitle(firstMessage: string): string {
    const words = firstMessage.split(' ').slice(0, 5);
    return words.join(' ') + (words.length < firstMessage.split(' ').length ? '...' : '');
}
