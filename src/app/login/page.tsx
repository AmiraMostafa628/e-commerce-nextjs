"use client";
import { signIn } from "next-auth/react";
import { useSearchParams } from "next/navigation";

export default function LoginPage() {
  const searchParams = useSearchParams();
  const error = searchParams.get("error");

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#FBE9E6] to-[#F8D3C5] px-4">
      <div className="bg-white shadow-xl rounded-lg p-8 w-full max-w-md text-center">
        <h1 className="text-3xl font-bold text-[#E75552] mb-6">Welcome Back</h1>
        <p className="text-gray-600 mb-4">
          Sign in to access your cart and orders
        </p>

        {error && (
          <div className="bg-red-100 text-red-700 px-4 py-2 rounded mb-4">
            Something went wrong. Please try again.
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3 justify-center mt-4">
          <button
            onClick={() => signIn("google", { callbackUrl: "/cart" })}
            className="flex items-center justify-center gap-2 flex-1 bg-[#4285F4] hover:bg-[#357ae8] text-white font-semibold py-2 px-4 rounded transition"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 48 48"
              className="h-5 w-5"
            >
              <path
                fill="#FFC107"
                d="M43.6 20.4h-2.2V20H24v8h11.3C34.6 32.4 30 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.5 6.3 29.5 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20c11 0 20-9 20-20 0-1.3-.1-2.6-.4-3.6z"
              />
              <path
                fill="#FF3D00"
                d="M6.3 14.7l6.6 4.8C14.1 16.1 18.7 14 24 14c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.5 6.3 29.5 4 24 4 15.5 4 8.2 9.3 6.3 14.7z"
              />
              <path
                fill="#4CAF50"
                d="M24 44c5.4 0 10.4-2.1 14.1-5.5l-6.5-5.3C29.6 35.8 27 36 24 36c-6 0-10.6-3.6-11.3-8.4l-6.6 5.1C8.2 38.7 15.5 44 24 44z"
              />
              <path
                fill="#1976D2"
                d="M43.6 20.4h-2.2V20H24v8h11.3c-1 3.1-3.3 5.7-6.3 7.3l6.5 5.3c-2.3 2.1-5.2 3.6-8.5 4.1C36.6 42.9 44 34.6 44 24c0-1.3-.1-2.6-.4-3.6z"
              />
            </svg>
            Google
          </button>

          <button
            onClick={() => signIn("facebook", { callbackUrl: "/cart" })}
            className="flex items-center justify-center gap-2 flex-1 bg-[#3b5998] hover:bg-[#2d4373] text-white font-semibold py-2 px-4 rounded transition"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 48 48"
              className="h-5 w-5"
            >
              <circle cx="24" cy="24" r="20" fill="white" />
              <path
                fill="#3b5998"
                d="M26.5 14h-3c-2.5 0-4.5 2-4.5 4.5v3h-3v4h3v10h5v-10h3.5l1-4H24v-2c0-.5.5-1 1-1h1.5v-4z"
              />
            </svg>
            Facebook
          </button>
        </div>

        <div className="mt-6 text-sm text-gray-500">
          By signing in, you agree to our{" "}
          <span className="underline cursor-pointer">Terms</span> and{" "}
          <span className="underline cursor-pointer">Privacy Policy</span>.
        </div>
      </div>
    </div>
  );
}
