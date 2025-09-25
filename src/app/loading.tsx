export default function Loading() {
  return (
    <div role="status" className="flex justify-center items-center h-screen">
      <div className="w-8 h-8 border-4 border-[#E75552] border-t-transparent rounded-full animate-spin"></div>
      <span className="sr-only">Loading...</span>
    </div>
  );
}
