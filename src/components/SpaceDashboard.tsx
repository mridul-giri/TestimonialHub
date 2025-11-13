"use client";
import { Space } from "@prisma/client";
import axios from "axios";
import { MoveLeft, Star } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";

export default function SpaceDashboard() {
  const { spaceId } = useParams();
  const [currentSpace, setCurrentSpace] = useState<Space>();
  const [allTestimonial, setAllTestimonial] = useState([]);
  const [totalTestimonial, setTotalTestimonial] = useState(0);

  useEffect(() => {
    axios
      .get(`/api/space/${spaceId}`)
      .then((res) => {
        setCurrentSpace(res.data);
        setAllTestimonial(res.data.testimonial);
        setTotalTestimonial(res.data.testimonial.length);
      })
      .catch((err) => console.log(err));
  }, [spaceId]);

  const deleteTestimonial = async (id: any) => {
    try {
      const res = await axios.delete(`/api/testimonial/${id}`);
      setAllTestimonial((prev) => prev.filter((item: any) => item.id !== id));
      setTotalTestimonial((prev) => prev - 1);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <section className="px-4 sm:px-6 lg:px-12 xl:px-20 py-10">
      <div className="flex flex-col lg:flex-row justify-between gap-6 lg:gap-12">
        <div className="flex-1 flex flex-col gap-4">
          <h1 className="text-2xl sm:text-3xl font-bold">
            Space Name:{" "}
            <span className="text-white/90">{currentSpace?.spaceName}</span>
          </h1>
          <h2 className="text-lg sm:text-xl text-white/80">
            Space Title: {currentSpace?.title}
          </h2>
          <p className="text-base sm:text-lg text-white/70 leading-relaxed">
            Space Description: {currentSpace?.description}
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 pt-2">
            <Link
              href={`/testimonial/${spaceId}`}
              className="inline-flex items-center justify-center py-3 px-8 rounded
            bg-gradient-to-b from-white/60 to-gray-200 text-black font-medium
            shadow-sm shadow-black/20 hover:from-white/80 hover:to-gray-100
            transition-colors"
            >
              Collect Testimonial
            </Link>
            <div className="inline-flex items-center gap-2 text-white/70">
              <MoveLeft className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="text-sm sm:text-base italic">
                Share the URL with your customer
              </span>
            </div>
          </div>
        </div>

        <div className="lg:w-72 self-start">
          <div className="rounded-2xl w-full bg-[#25282c] px-6 py-6 text-center">
            <span className="block text-base sm:text-lg text-white/70">
              Total Testimonials
            </span>
            <span className="text-3xl sm:text-4xl font-bold mt-2">
              {totalTestimonial}
            </span>
          </div>
        </div>
      </div>

      <div className="my-10 border-t border-white/10 pt-8">
        {totalTestimonial === 0 ? (
          <p className="mt-6 text-center text-lg sm:text-xl text-white/70">
            No testimonial yet
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {allTestimonial.map((item: any, index) => (
              <article
                className="flex flex-col rounded-2xl p-5 bg-gradient-to-b from-white/10
            to-white/5 text-white shadow-sm shadow-black/20 border border-white/10
            gap-3"
                key={index}
              >
                <span className="font-semibold text-lg sm:text-xl">
                  {item.name}
                </span>
                <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                  {item.content}
                </p>
                <span className="flex gap-1 items-center">
                  {Array.from({ length: item.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      fill="yellow"
                      className="w-5 h-5 text-yellow-400"
                    />
                  ))}
                </span>
                <div className="flex justify-end">
                  <button
                    onClick={() => deleteTestimonial(item.id)}
                    className="py-2 px-6 sm:px-8 rounded bg-gradient-to-b from-white/60
            to-gray-200 text-black font-medium hover:from-white/80 hover:to-gray-100
            transition-colors cursor-pointer"
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
