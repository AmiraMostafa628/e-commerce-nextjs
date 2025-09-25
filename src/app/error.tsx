"use client";

interface Props {
  error: Error;
}

export default function Error({ error }: Props) {
  return (
    <div className="flex items-center justify-center h-100">
      <p className="text-red-700 font-semibold">
        Something went wrong: {error.message}
      </p>
    </div>
  );
}
