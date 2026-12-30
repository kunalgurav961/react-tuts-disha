import { useState } from "react";
import { FiCheck, FiCopy } from "react-icons/fi";
import { LuSparkles } from "react-icons/lu";

const Message = ({ role = "assistant", content = "" }) => {
    const [copied, setCopied] = useState(false);
    const isUser = role === "user";

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(content);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            setCopied(false); // clipboard blocked or unavailable
        }
    };

    if (!content) return null;

    if (isUser) {
        return (
            <article aria-label="You said" className="flex w-full justify-end py-3">
                <p className="max-w-[85%] whitespace-pre-wrap break-words rounded-3xl bg-gray-100 px-4 py-2.5 text-base leading-7 sm:max-w-[70%]">
                    {content}
                </p>
            </article>
        );
    }

    return (
        <article aria-label="ChatAI said" className="flex w-full gap-3 py-3">
            <span aria-hidden="true" className="flex size-8 shrink-0 items-center justify-center rounded-full bg-gray-100 text-gray-800">
                <LuSparkles size={16} />
            </span>

            <div className="min-w-0 flex-1">
                <p className="whitespace-pre-wrap break-words text-base leading-7">{content}</p>

                <button
                    type="button"
                    onClick={handleCopy}
                    className="-ml-3 mt-1 flex min-h-11 cursor-pointer items-center gap-2 rounded-lg px-3 text-xs text-gray-600 transition-colors hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-500"
                >
                    {copied ? <FiCheck size={16} aria-hidden="true" /> : <FiCopy size={16} aria-hidden="true" />}
                    <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
                </button>
            </div>
        </article>
    );
};

export default Message;