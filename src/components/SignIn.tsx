"use client";
import { signIn } from "next-auth/react";

const SignIn = () => {
  return (
    <section className="px-4 sm:px-6 lg:px-10 py-12 flex flex-col items-center gap-6 text-center">
      <h1 className="text-2xl sm:text-3xl font-semibold">
        Welcome to TestimonialHub
      </h1>
      <button
        className="inline-flex items-center justify-center py-3 px-8 sm:px-10 rounded
        bg-gradient-to-b from-white/60 to-gray-200 text-black font-medium shadow-sm
        shadow-black/20 hover:from-white/80 hover:to-gray-100 transition-colors"
        onClick={() => signIn("google")}
      >
        Continue with Google
      </button>
    </section>
  );
};

export default SignIn;
