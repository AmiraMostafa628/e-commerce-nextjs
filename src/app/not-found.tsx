import React from "react";

export default function notFound() {
  return (
    <div
      className="w-full flex justify-center items-center"
      style={{ height: "calc(100vh - 58px)" }}
    >
      <img
        src="/notFound.png"
        alt="Page Not Found"
        className="w-full h-full object-fill"
      />
    </div>
  );
}
