export default function ProductSkeleton() {
  return (
    <div className="animate-pulse bg-white rounded-xl p-4 shadow-sm">
      <div className="bg-gray-200 h-56 rounded-lg mb-4"></div>

      <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>

      <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>

      <div className="h-10 bg-gray-200 rounded"></div>
    </div>
  );
}
