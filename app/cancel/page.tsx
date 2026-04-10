export default function CancelPage() {
  return (
    <div className="max-w-lg mx-auto mt-16 text-center">
      <div className="bg-white rounded-xl shadow p-10 space-y-4">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto">
          <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </div>
        <h1 className="text-2xl font-bold text-gray-800">Order Cancelled</h1>
        <p className="text-gray-600">
          Your checkout was cancelled. Your cart is still saved — head back to finish your order whenever you are ready.
        </p>
        <a
          href="/"
          className="inline-block mt-4 bg-teal-700 hover:bg-teal-800 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
        >
          Back to Shop
        </a>
      </div>
    </div>
  );
}
