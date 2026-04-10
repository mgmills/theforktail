import Image from "next/image";
import Logo from "@/components/Logo";

export default function AboutPage() {
  return (
    <div>
      {/* Hero with shrimp tank photo */}
      <div className="relative h-64 md:h-80 w-full overflow-hidden">
        <Image
          src="/images/cherry_shrimp.png"
          alt="Our freshwater aquarium"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-teal-900/60 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <Logo size={56} className="text-teal-300 mx-auto mb-3" />
            <h1 className="text-3xl md:text-4xl font-bold">About The Fork Tail</h1>
            <p className="text-teal-200 mt-2 text-lg">Passion-driven, quality-first freshwater fish</p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12 space-y-12">

        {/* Our Story */}
        <section className="bg-white rounded-xl shadow p-8">
          <h2 className="text-2xl font-bold text-teal-800 mb-4">Our Story</h2>
          <p className="text-gray-600 leading-relaxed">
            The Fork Tail started as a hobby that grew into a passion. Based in Lompoc, CA, we
            specialize in the breeding and care of Blue Eye Furcatas — one of the most stunning
            and underappreciated freshwater fish in the hobby. What began as a single tank has
            grown into a dedicated operation focused on producing healthy, vibrant fish raised in
            optimal conditions.
          </p>
          <p className="text-gray-600 leading-relaxed mt-4">
            We believe that healthy fish start with healthy water. Every tank in our setup is
            carefully maintained with pristine parameters, quality food, and plenty of space —
            because we care about the animals we raise, not just the sale.
          </p>
        </section>

        {/* What We Specialize In */}
        <section className="bg-white rounded-xl shadow p-8">
          <h2 className="text-2xl font-bold text-teal-800 mb-4">What We Specialize In</h2>
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="flex-1 text-gray-600 leading-relaxed space-y-3">
              <p>
                Our flagship fish is the <strong className="text-teal-700">Blue Eye Furcata</strong>{" "}
                (<em>Pseudomugil furcatus</em>), a small but breathtaking rainbowfish native to
                Papua New Guinea. Known for their electric blue eyes, golden bodies, and flowing
                forked tails, they are a centerpiece species that works beautifully in planted tanks
                and community setups.
              </p>
              <p>
                We also occasionally have other freshwater species available — check the shop for
                current stock, which is updated in real time.
              </p>
            </div>
            <div className="relative w-full md:w-64 h-48 rounded-xl overflow-hidden flex-shrink-0 shadow">
              <Image
                src="/images/be_furcatas.png"
                alt="Blue Eye Furcata"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* How We Operate */}
        <section className="bg-white rounded-xl shadow p-8">
          <h2 className="text-2xl font-bold text-teal-800 mb-4">How We Operate</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-teal-50 rounded-lg p-6">
              <h3 className="font-bold text-teal-800 text-lg mb-2">Online Orders</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Browse our shop and place your order online. Fish are carefully packed and shipped
                at a flat rate of $15.00. We ship within the continental United States and take
                great care to ensure every fish arrives healthy and stress-free.
              </p>
            </div>
            <div className="bg-teal-50 rounded-lg p-6">
              <h3 className="font-bold text-teal-800 text-lg mb-2">Local Pickup — By Appointment Only</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Local customers are welcome to pick up their fish directly. Pickup is{" "}
                <strong>by appointment only</strong> — please place your order online first and
                then reach out to schedule a time. This ensures your fish are ready and waiting
                when you arrive.
              </p>
            </div>
          </div>
        </section>

        {/* Contact / Appointment */}
        <section className="bg-teal-800 text-white rounded-xl shadow p-8 text-center">
          <h2 className="text-2xl font-bold mb-3">Schedule a Local Pickup</h2>
          <p className="text-teal-200 mb-6 max-w-xl mx-auto">
            Place your order in the shop first, then contact us to arrange a pickup time.
            We are flexible and happy to work around your schedule.
          </p>
          <a
            href="mailto:mgmills@gmail.com"
            className="inline-block bg-white text-teal-800 font-semibold px-6 py-3 rounded-lg hover:bg-teal-50 transition-colors"
          >
            Contact Us to Schedule
          </a>
        </section>

      </div>
    </div>
  );
}
