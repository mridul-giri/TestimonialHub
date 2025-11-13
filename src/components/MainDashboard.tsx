"use client";
import axios from "axios";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function MainDashboard() {
  const [space, setSpace] = useState([]);
  const [totalSpaces, setTotalSpaces] = useState(0);

  const getAllSpace = async () => {
    try {
      const res = await axios.get("/api/space");
      setSpace(res.data);
      setTotalSpaces(res.data.length);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    getAllSpace();
  }, []);

  const deleteSpace = async (id: string) => {
    try {
      await axios.delete(`/api/space/${id}`);
      alert("Space deleted");
      setSpace((prev) => prev.filter((item: any) => item.id !== id));
      setTotalSpaces((prev) => prev - 1);
    } catch (error: any) {
      alert("Space not found or access denied");
    }
  };
  return (
    <section className="px-4 sm:px-6 lg:px-12 xl:px-20 py-10 flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <h1 className="text-2xl sm:text-3xl font-bold text-white">Overview</h1>
        <div className="inline-flex items-center gap-4 rounded-2xl bg-[#25282c] px-6 py-5 shadow-sm shadow-black/20">
          <div>
            <span className="block text-base sm:text-lg text-white/70">
              Total Spaces
            </span>
            <span className="text-3xl sm:text-4xl font-bold">
              {totalSpaces}
            </span>
          </div>
        </div>
      </div>

      <hr className="border-white/10" />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h2 className="text-2xl sm:text-3xl font-bold">Spaces</h2>
        <Link
          href={"/spaceform"}
          className="inline-flex items-center justify-center py-3 px-6 sm:px-8
        rounded bg-gradient-to-b from-white/60 to-gray-200 text-black font-medium
        shadow-sm shadow-black/20 hover:from-white/80 hover:to-gray-100 transition-colors"
        >
          Create a new space
        </Link>
      </div>

      {totalSpaces === 0 ? (
        <p className="text-center text-lg sm:text-xl text-white/70 py-12">
          No space yet
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {space.map((item: any, index) => (
            <article
              className="rounded-2xl p-6 bg-gradient-to-b from-white/10 to-white/5
            text-white shadow-sm shadow-black/20 border border-white/10 flex flex-col gap-4"
              key={index}
            >
              <Link href={`space/${item.id}`}>
                <div className="pb-2">
                  <span className="block text-lg sm:text-xl font-semibold">
                    Name: {item.spaceName}
                  </span>
                  <span className="text-sm sm:text-base text-white/80">
                    Title: {item.title}
                  </span>
                </div>
              </Link>
              <button
                onClick={() => deleteSpace(item.id)}
                className="self-start py-2 px-6 sm:px-7 rounded bg-gradient-to-b from-white/60
            to-gray-200 text-black font-medium hover:from-white/80 hover:to-gray-100
            transition-colors"
              >
                Delete
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
