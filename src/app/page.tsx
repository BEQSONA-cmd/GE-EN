"use client";

import { useState } from "react";
import { translate } from "./translate";
import { FiCopy, FiVolume2, FiRefreshCw } from "react-icons/fi";

interface FeatureProps {
    label: string;
    description: string;
    color: string;
}

function Feature({ label, description, color }: FeatureProps) {
    return (
        <div className={`bg-gray-800/50 p-4 rounded-lg border border-gray-700 ${color}`}>
            <h3 className={`${color} font-medium`}>{label}</h3>
            <p className="text-gray-400 text-sm">{description}</p>
        </div>
    );
}

interface InputProps {
    input: string;
    setInput: React.Dispatch<React.SetStateAction<string>>;
    translated: string;
    setTranslated: React.Dispatch<React.SetStateAction<string>>;
    handleChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
    handleClear: () => void;
}

function Input({
    input,
    handleChange,
    handleClear,
}: {
    input: string;
    handleChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
    handleClear: () => void;
}) {
    return (
        <div className="space-y-2">
            <div className="flex justify-between items-center">
                <label htmlFor="georgian-input" className="text-gray-300 font-medium">
                    ქართული
                </label>
                <button
                    onClick={handleClear}
                    className="text-gray-400 hover:text-white transition-colors flex items-center gap-1 text-sm"
                >
                    <FiRefreshCw size={14} /> გასუფთავება
                </button>
            </div>
            <div className="relative">
                <textarea
                    id="georgian-input"
                    placeholder="ჩაწერეთ ქართულად აქ..."
                    value={input}
                    onChange={handleChange}
                    className="w-full h-48 px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 text-white placeholder-gray-500 resize-none transition-all"
                    autoFocus
                />
                <div className="absolute bottom-3 right-3 text-xs text-gray-500">{input.length}/500</div>
            </div>
        </div>
    );
}

interface OutputProps {
    translated: string;
    isAnimating: boolean;
    handleCopy: () => void;
    handleSpeak: () => void;
}

function Output({ translated, isAnimating, handleCopy, handleSpeak }: OutputProps) {
    return (
        <div className="space-y-2">
            <label htmlFor="translated-output" className="text-gray-300 font-medium">
                ლათინური
            </label>
            <div className="relative">
                <div
                    id="translated-output"
                    className="w-full h-48 px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white overflow-y-auto whitespace-pre-wrap"
                >
                    {translated || <span className="text-gray-500">თარგმანი აქ გამოჩნდება</span>}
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
    );
}

export default function Home() {
    const [input, setInput] = useState("");
    const [translated, setTranslated] = useState("");
    const [isAnimating, setIsAnimating] = useState(false);

    const features: FeatureProps[] = [
        {
            label: "სწრაფი",
            description: "თარგმანი რეალურ დროში",
            color: "text-blue-400",
        },
        {
            label: "ზუსტი",
            description: "ზუსტი თარგმანი",
            color: "text-purple-400",
        },
        {
            label: "მარტივი",
            description: "მარტივი ინტერფეისი და გამოყენება",
            color: "text-green-400",
        },
        {
            label: "უფასო",
            description: "არანაირი გადასახადი",
            color: "text-yellow-400",
        },
    ];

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
                <h1 className="text-4xl font-bold text-center mb-8 text-white">წერა ლათინურად</h1>

                {/* Explanation */}
                <div className="mb-6 p-4 bg-blue-900/20 border border-blue-500/30 rounded-lg">
                    <p className="text-blue-200 text-center text-sm">
                        <strong>შენიშვნა:</strong> ეს ინსტრუმენტი თარგმნის ქართულ <strong>ასოებს</strong> ლათინურ
                        ასოებად <strong>და არა სიტყვებს</strong>. თითოეული ქართული სიმბოლო გარდაიქმნება შესაბამის
                        ლათინურ სიმბოლოდ.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Input Section */}
                    <Input input={input} handleChange={handleChange} handleClear={handleClear} />

                    {/* Output Section */}
                    <Output
                        translated={translated}
                        isAnimating={isAnimating}
                        handleCopy={handleCopy}
                        handleSpeak={handleSpeak}
                    />
                </div>

                {/* Features Section */}
                <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
                    {features.map((feature) => (
                        <Feature
                            key={feature.label}
                            label={feature.label}
                            description={feature.description}
                            color={feature.color}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}
