export default function SuccessPage() {
  return (
    <div className="max-w-lg mx-auto mt-16 text-center">
      <div className="bg-white rounded-xl shadow p-10 space-y-4">
        <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto">
          <svg className="w-8 h-8 text-teal-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-2xl font-bold text-gray-800">Order Confirmed!</h1>
        <p className="text-gray-600">
          Thank you for your order. You will receive a confirmation email shortly.
          We take great care in packing your fish safely for their journey.
        </p>
        <a
          href="/"
          className="inline-block mt-4 bg-teal-700 hover:bg-teal-800 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
        >
          Continue Shopping
        </a>
      </div>
    </div>
  );
}
