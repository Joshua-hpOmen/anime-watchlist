"use client"
import React from 'react';

export default function Chatbot() {

    const chatbotRef = React.useRef<HTMLIFrameElement | null>(null)

    React.useEffect(() => {
        
        const handleMessage = (event: MessageEvent) => {
            
            if(!chatbotRef.current) return;
            if (event.origin !== "https://agent-craft-suite.vercel.app" ) return;

            const dimensions = JSON.parse(event.data);
            chatbotRef.current.height = dimensions.height;
            chatbotRef.current.width = dimensions.width;
            chatbotRef.current.contentWindow?.postMessage("6472c4bf-5748-4ba3-aa66-5cc0815170c4", "https://agent-craft-suite.vercel.app/")
        };

        window.addEventListener('message', handleMessage);

        return () => {
            window.removeEventListener('message', handleMessage);
        };
    }, []);


    return (
        <iframe
            src="https://agent-craft-suite.vercel.app/chatbot"
            title="Chatbot"
            style={{ position: "fixed", bottom: "50px", right: "50px", border: "none", }}
            ref={chatbotRef}
        ></iframe>
    );
}
