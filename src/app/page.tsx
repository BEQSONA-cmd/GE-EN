"use client";

import { useState, useEffect } from "react";
import { translate } from "./translate";
import { FiCopy, FiVolume2, FiRefreshCw } from "react-icons/fi";

export default function Home() {
    const [input, setInput] = useState("");
    const [translated, setTranslated] = useState("");
    const [isAnimating, setIsAnimating] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const value = e.target.value;
        setInput(value);
        setTranslated(translate(value));
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(translated);
        setIsAnimating(true);
        setTimeout(() => setIsAnimating(false), 1000);
    };

    const handleSpeak = () => {
        const utterance = new SpeechSynthesisUtterance(translated);
        speechSynthesis.speak(utterance);
    };

    const handleClear = () => {
        setInput("");
        setTranslated("");
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-[85vh] px-4 py-8">
            <div className="w-full max-w-3xl">
                <h1 className="text-4xl font-bold text-center mb-8 text-white">Georgian Translator</h1>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Input Section */}
                    <div className="space-y-2">
                        <div className="flex justify-between items-center">
                            <label htmlFor="georgian-input" className="text-gray-300 font-medium">
                                Georgian
                            </label>
                            <button
                                onClick={handleClear}
                                className="text-gray-400 hover:text-white transition-colors flex items-center gap-1 text-sm"
                            >
                                <FiRefreshCw size={14} /> Clear
                            </button>
                        </div>
                        <div className="relative">
                            <textarea
                                id="georgian-input"
                                placeholder="Type Georgian text here..."
                                value={input}
                                onChange={handleChange}
                                className="w-full h-48 px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 text-white placeholder-gray-500 resize-none transition-all"
                                autoFocus
                            />
                            <div className="absolute bottom-3 right-3 text-xs text-gray-500">{input.length}/500</div>
                        </div>
                    </div>

                    {/* Output Section */}
                    <div className="space-y-2">
                        <label htmlFor="translated-output" className="text-gray-300 font-medium">
                            Translation
                        </label>
                        <div className="relative">
                            <div
                                id="translated-output"
                                className="w-full h-48 px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white overflow-y-auto whitespace-pre-wrap"
                            >
                                {translated || <span className="text-gray-500">Translation will appear here</span>}
                            </div>
                            {translated && (
                                <div className="absolute bottom-3 right-3 flex gap-2">
                                    <button
                                        onClick={handleSpeak}
                                        className="p-2 rounded-full bg-gray-700 hover:bg-gray-600 transition-colors text-gray-300 hover:text-white"
                                        title="Speak"
                                    >
                                        <FiVolume2 size={16} />
                                    </button>
                                    <button
                                        onClick={handleCopy}
                                        className={`p-2 rounded-full bg-gray-700 hover:bg-gray-600 transition-colors text-gray-300 hover:text-white ${
                                            isAnimating ? "animate-ping" : ""
                                        }`}
                                        title="Copy"
                                    >
                                        <FiCopy size={16} />
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Features Section */}
                <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
                        <h3 className="text-blue-400 font-medium">Fast</h3>
                        <p className="text-gray-400 text-sm">Real-time translation</p>
                    </div>
                    <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
                        <h3 className="text-purple-400 font-medium">Accurate</h3>
                        <p className="text-gray-400 text-sm">Precise translations</p>
                    </div>
                    <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
                        <h3 className="text-green-400 font-medium">Easy</h3>
                        <p className="text-gray-400 text-sm">Simple to use</p>
                    </div>
                    <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
                        <h3 className="text-yellow-400 font-medium">Free</h3>
                        <p className="text-gray-400 text-sm">No costs</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
