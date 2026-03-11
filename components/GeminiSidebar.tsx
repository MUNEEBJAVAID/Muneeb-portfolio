"use client";

import { useState } from "react";

export default function Home() {
    const [prompt, setPrompt] = useState("");
    const [response, setResponse] = useState("");

    const handleSubmit = async () => {
        const res = await fetch("/api/gemini", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ prompt }),
        });

        const data = await res.json();
        setResponse(data.text);
    };

    return (
        <main className="p-10">
            <h1 className="text-2xl font-bold">Gemini Chat</h1>

            <textarea
                className="border p-2 w-full mt-4"
                rows={4}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
            />

            <button
                type="button"
                className="bg-blue-500 text-white px-4 py-2 mt-4"
                onClick={handleSubmit}
            >
                Generate
            </button>

            <div className="mt-6 whitespace-pre-wrap">{response}</div>
        </main>
    );
}