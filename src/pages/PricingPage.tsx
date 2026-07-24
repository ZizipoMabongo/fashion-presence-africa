export function PricingPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="font-serif text-4xl font-bold text-[#111827] mb-4 text-center">Pricing</h1>
        <p className="text-gray-500 text-center mb-12 max-w-2xl mx-auto">Fashion Presence Africa operates on a transparent commission model. No upfront fees, no hidden costs.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="bg-[#F9F7F4] rounded-xl p-8">
            <h2 className="font-serif text-2xl font-semibold text-[#111827] mb-4">For Designers</h2>
            <div className="text-4xl font-bold text-[#D4AF37] mb-2">Free</div>
            <p className="text-gray-500 mb-6">No cost to join and list designs</p>
            <ul className="space-y-3 text-sm text-gray-600">
              <li className="flex items-center gap-2">- Unlimited design uploads</li>
              <li className="flex items-center gap-2">- Portfolio management tools</li>
              <li className="flex items-center gap-2">- Analytics and performance tracking</li>
              <li className="flex items-center gap-2">- Secure design protection</li>
              <li className="flex items-center gap-2">- 90% revenue share on sales</li>
            </ul>
          </div>
          <div className="bg-[#F9F7F4] rounded-xl p-8">
            <h2 className="font-serif text-2xl font-semibold text-[#111827] mb-4">For Companies</h2>
            <div className="text-4xl font-bold text-[#2F6F4E] mb-2">Free</div>
            <p className="text-gray-500 mb-6">No cost to browse and create account</p>
            <ul className="space-y-3 text-sm text-gray-600">
              <li className="flex items-center gap-2">- Unlimited design browsing</li>
              <li className="flex items-center gap-2">- Save and shortlist designs</li>
              <li className="flex items-center gap-2">- Purchase rights directly</li>
              <li className="flex items-center gap-2">- Digital ownership certificates</li>
              <li className="flex items-center gap-2">- 10% platform fee per transaction</li>
            </ul>
          </div>
        </div>

        <div className="bg-[#111827] rounded-xl p-8 text-center">
          <h2 className="font-serif text-2xl font-semibold text-white mb-4">Commission Structure</h2>
          <div className="text-5xl font-bold text-[#D4AF37] mb-2">10%</div>
          <p className="text-gray-400 mb-6">Platform fee per completed transaction</p>
          <p className="text-sm text-gray-500">The remaining 90% goes directly to the designer. This covers platform maintenance, payment processing, security, and certificate generation.</p>
        </div>
      </div>
    </div>
  );
}
