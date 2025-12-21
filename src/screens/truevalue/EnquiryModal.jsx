export default function EnquiryModal({ car, onClose }) {
  if (!car) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
      
      {/* Modal Card */}
      <div className="relative w-full max-w-md rounded-2xl bg-white shadow-2xl overflow-hidden">

        {/* Header */}
        <div className="bg-gradient-to-r from-[#1f3c88] to-[#2c58c9] px-6 py-4">
          <h2 className="text-lg font-semibold text-white">
            Enquire Now
          </h2>
          <p className="text-sm text-white/80">
            Get best price & offers
          </p>

          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white text-xl"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="p-6">
          {/* Car Info */}
          <div className="mb-5">
            <p className="text-xs uppercase text-gray-400">
              Selected Car
            </p>
            <p className="text-sm font-semibold text-gray-800">
              {car.name}
            </p>
            <p className="text-sm text-[#d43c2c] font-semibold">
              ₹ {car.price}
            </p>
          </div>

          {/* Form */}
          <form className="space-y-4">
            <input
              type="text"
              placeholder="Full Name"
              className="w-full rounded-lg border px-4 py-2 text-sm focus:border-[#1f3c88] focus:outline-none"
              required
            />

            <input
              type="tel"
              placeholder="Mobile Number"
              className="w-full rounded-lg border px-4 py-2 text-sm focus:border-[#1f3c88] focus:outline-none"
              required
            />

            <input
              type="email"
              placeholder="Email ID (optional)"
              className="w-full rounded-lg border px-4 py-2 text-sm focus:border-[#1f3c88] focus:outline-none"
            />

            {/* CTA */}
            <button
              type="submit"
              className="w-full rounded-full bg-[#d43c2c] py-2.5 text-sm font-semibold text-white hover:opacity-90 transition"
            >
              Submit Enquiry
            </button>
          </form>

          {/* Disclaimer */}
          <p className="mt-4 text-[11px] text-gray-500 text-center">
            By submitting, you agree to receive calls & messages from our sales team.
          </p>
        </div>
      </div>
    </div>
  );
}
