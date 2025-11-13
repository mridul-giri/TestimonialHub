"use client";
import axios from "axios";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CreateSpaceForm() {
  const [spaceName, setSpaceName] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const router = useRouter();

  const data = {
    spaceName,
    title,
    description,
  };

  const handleClick = async () => {
    try {
      await axios.post("/api/space", data);
      router.push("/dashboard");
      alert("Space created successfully");
    } catch (error) {
      alert("Space name should be unique");
    }
  };

  return (
    <section className="px-4 sm:px-6 lg:px-10 py-10 flex justify-center">
      <div
        className="w-full max-w-xl rounded-2xl bg-gradient-to-b from-white/10 to-white/5
      px-6 sm:px-10 py-10 shadow-sm shadow-black/20"
      >
        <div className="flex flex-col gap-5">
          <input
            className="border border-white/20 bg-black/20 text-white/90 placeholder:text-white/40
          focus:border-white/60 focus:outline-none focus:ring-2 focus:ring-white/40
          py-3 px-4 rounded transition-colors"
            type="text"
            value={spaceName}
            placeholder="space name"
            onChange={(e) => setSpaceName(e.target.value)}
          />
          <input
            className="border border-white/20 bg-black/20 text-white/90 placeholder:text-white/40
          focus:border-white/60 focus:outline-none focus:ring-2 focus:ring-white/40
          py-3 px-4 rounded transition-colors"
            type="text"
            placeholder="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <textarea
            className="border border-white/20 bg-black/20 text-white/90 placeholder:text-white/40
          focus:border-white/60 focus:outline-none focus:ring-2 focus:ring-white/40
          py-3 px-4 rounded transition-colors resize-y min-h-32"
            placeholder="description"
            rows={5}
            cols={20}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <button
            onClick={handleClick}
            className="py-3 px-6 sm:px-8 rounded bg-gradient-to-b from-white/60 to-gray-200
          text-black font-medium shadow-sm shadow-black/20 hover:from-white/80
          hover:to-gray-100 transition-colors"
          >
            Create new Space
          </button>
        </div>
      </div>
    </section>
  );
}
