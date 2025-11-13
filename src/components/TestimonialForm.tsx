"use client";
import axios from "axios";
import { useParams } from "next/navigation";
import { useState } from "react";

export default function TestimonialForm() {
  const [name, setName] = useState("");
  const [content, setContent] = useState("");
  const [rating, setRating] = useState("");

  const { spaceId } = useParams();

  const data = { name, content, rating: parseInt(rating) };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    try {
      await axios.post(`/api/testimonial/${spaceId}`, data);
      alert("Testimonial submitted successfully");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <section className="px-4 sm:px-6 lg:px-10 py-10 flex justify-center">
      <div
        className="w-full max-w-xl rounded-2xl bg-gradient-to-b from-white/10 to-white/5
      px-6 sm:px-10 py-10 shadow-sm shadow-black/20"
      >
        <form className="flex flex-col gap-5" onSubmit={(e) => handleSubmit(e)}>
          <input
            className="border border-white/20 bg-black/20 text-white/90 placeholder:text-white/40
          focus:border-white/60 focus:outline-none focus:ring-2 focus:ring-white/40
          py-3 px-4 rounded transition-colors"
            type="text"
            placeholder="name"
            value={name}
            required
            onChange={(e) => setName(e.target.value)}
          />
          <textarea
            className="border border-white/20 bg-black/20 text-white/90 placeholder:text-white/40
          focus:border-white/60 focus:outline-none focus:ring-2 focus:ring-white/40
          py-3 px-4 rounded transition-colors resize-y min-h-32"
            placeholder="content"
            rows={5}
            cols={20}
            value={content}
            required
            onChange={(e) => setContent(e.target.value)}
          />
          <input
            className="border border-white/20 bg-black/20 text-white/90 placeholder:text-white/40
          focus:border-white/60 focus:outline-none focus:ring-2 focus:ring-white/40
          py-3 px-4 rounded transition-colors"
            type="number"
            value={rating}
            min={0}
            max={5}
            placeholder="rating"
            required
            onChange={(e) => setRating(e.target.value)}
          />

          <button
            className="py-3 px-6 sm:px-8 rounded bg-gradient-to-b from-white/60 to-gray-200
          text-black font-medium shadow-sm shadow-black/20 hover:from-white/80
          hover:to-gray-100 transition-colors"
          >
            Submit Testimonial
          </button>
        </form>
      </div>
    </section>
  );
}
