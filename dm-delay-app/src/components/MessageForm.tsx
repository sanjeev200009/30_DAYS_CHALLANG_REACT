import React, { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const MessageForm = () => {
    const [message, setMessage] = useState<string>("");
    const [delay, setDelay] = useState<number>(0);
    const [isSending, setIsSending] = useState<boolean>(false);
    const [timerId, setTimerId] = useState<NodeJS.Timeout | null>(null);
    const [sendMessage, setSendMessage] = useState<string>("");

    const handleSend = () => {
        if (!message) return;

        setIsSending(true);

        const id = setTimeout(() => {
            setSendMessage(message);
            setMessage("");
            setIsSending(false);
        }, delay * 1000);

        setTimerId(id);
    };

    const handleCancel = () => {
        if (timerId) {
            clearTimeout(timerId);
            setIsSending(false);
        }
    };

    return (
        <div className="max-w-md mx-auto mt-20 p-6 border rounded-lg shadow-sm bg-white space-y-4">
            <h2 className="text-2xl font-bold text-gray-800">DM Delay Button</h2>

            {/* Message textarea */}
            <Textarea
                placeholder="Type your message here..."
                value={message}
                className="w-full rounded-lg"
                onChange={(e) => setMessage(e.target.value)}
            />

            {/* Delay input */}
            <Input
                type="number"
                placeholder="Delay in seconds"
                value={delay}
                onChange={(e) => setDelay(Number(e.target.value))}
            />

            {/* Send / Cancel button */}
            {!isSending ? (
                <Button
                    className="w-full backdrop-blur-2xl bg-black text-white"
                    onClick={handleSend}
                >
                    Send with delay
                </Button>
            ) : (
                <Button
                    className="w-full backdrop-blur-2xl bg-black text-white"
                    onClick={handleCancel}
                >
                    Cancel sending
                </Button>
            )}

            {/* Display sent message */}
            {sendMessage && (
                <div className="bg-green-100 border rounded p-3 text-green-900">
                    <p className="font-semibold">Message sent:</p>
                    <p>{sendMessage}</p>
                </div>
            )}
        </div>
    );
};

export default MessageForm;
