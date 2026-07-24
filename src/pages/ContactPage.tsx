export function ContactPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="font-serif text-4xl font-bold text-[#111827] mb-4 text-center">Contact Us</h1>
        <p className="text-gray-500 text-center mb-12">We would love to hear from you</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h2 className="font-serif text-xl font-semibold text-[#111827] mb-6">Get in Touch</h2>
            <div className="space-y-4">
              <div className="bg-[#F9F7F4] rounded-lg p-4">
                <p className="font-medium text-[#111827]">Email</p>
                <p className="text-sm text-gray-500">hello@fashionpresence.africa</p>
              </div>
              <div className="bg-[#F9F7F4] rounded-lg p-4">
                <p className="font-medium text-[#111827]">Phone</p>
                <p className="text-sm text-gray-500">+27 11 123 4567</p>
              </div>
              <div className="bg-[#F9F7F4] rounded-lg p-4">
                <p className="font-medium text-[#111827]">Address</p>
                <p className="text-sm text-gray-500">Cape Town, South Africa</p>
              </div>
            </div>
          </div>
          <div>
            <form className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">Name</label>
                <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#D4AF37] focus:outline-none" placeholder="Your name" />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">Email</label>
                <input type="email" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#D4AF37] focus:outline-none" placeholder="Your email" />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">Message</label>
                <textarea rows={4} className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#D4AF37] focus:outline-none" placeholder="How can we help?" />
              </div>
              <button type="submit" className="w-full py-3 bg-[#D4AF37] text-white font-medium rounded-lg hover:bg-[#b8962e] transition-colors">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
