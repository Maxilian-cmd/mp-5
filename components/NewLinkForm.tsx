"use client";

import { FormEvent, useState } from "react";
import createNewLink from "@/lib/createNewLink";
import { LinkProps } from "@/types/LinkProps";

export default function NewLinkForm() {
    const [url, setUrl] = useState("");
    const [alias, setAlias] = useState("");
    const [error, setError] = useState("");
    const [lastLink, setLastLink] = useState<LinkProps | null>(null);

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();
        setError("");

        createNewLink(url, alias)
            .then((newLink) => {
                setLastLink(newLink);   // this drives “Your shortened URL”
                setUrl("");
                setAlias("");
            })
            .catch((err) => {
                console.log(err);
                setError(err.message || "Failed to create link");
            });
    }

    const fullShortUrl =
        typeof window !== "undefined" && lastLink
            ? `${window.location.origin}/${lastLink.alias}`
            : "";

    return (
        <form
            className="w-96 rounded-xl p-4 bg-sky-400 flex flex-col space-y-3"
            onSubmit={handleSubmit}
        >
            <h2 className="font-bold text-xl text-center">Shorten a URL</h2>

            <input
                className="w-full p-2 rounded text-black"
                placeholder="https://example.com"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
            />

            <input
                className="w-full p-2 rounded text-black"
                placeholder="alias (e.g. Tony)"
                value={alias}
                onChange={(e) => setAlias(e.target.value)}
            />

            <button
                type="submit"
                className="bg-emerald-500 text-shadow-black py-2 rounded font-semibold"
            >
                Shorten
            </button>

            {error && <p className="text-red-500 text-sm">{error}</p>}

            {fullShortUrl && (
                <div className="mt-3 bg-blue-950 rounded-md p-3">
                    <p className="text-sm text-white mb-1">Your shortened URL:</p>
                    <div className="flex items-center gap-2">
                        <a
                            href={fullShortUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-mono break-all text-white underline"
                        >
                            {fullShortUrl}
                        </a>
                        <button
                            type="button"
                            className="px-2 py-1 text-sm rounded text-blue-950 bg-gray-200 hover:bg-gray-300"
                            onClick={() => navigator.clipboard.writeText(fullShortUrl)}
                        >
                            Copy
                        </button>
                    </div>
                </div>
            )}
        </form>
    );
}