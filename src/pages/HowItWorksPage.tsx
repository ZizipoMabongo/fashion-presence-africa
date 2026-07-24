export function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="font-serif text-4xl font-bold text-[#111827] mb-8 text-center">How It Works</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Designer Flow */}
          <div>
            <h2 className="font-serif text-2xl font-semibold text-[#D4AF37] mb-6">Designer Flow</h2>
            <div className="space-y-6">
              {[
                { step: '01', title: 'Create Profile', desc: 'Build your brand and showcase your expertise' },
                { step: '02', title: 'Upload Designs', desc: 'Share your original fashion concepts with the world' },
                { step: '03', title: 'Choose Rights Type', desc: 'Select exclusive or non-exclusive licensing options' },
                { step: '04', title: 'Set Pricing', desc: 'Determine your value and earn revenue' },
                { step: '05', title: 'Get Discovered', desc: 'Connect with brands and businesses worldwide' },
                { step: '06', title: 'Earn Revenue', desc: 'Receive payments and grow your design career' },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-[#D4AF37] flex items-center justify-center text-white font-bold text-sm shrink-0">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#111827]">{item.title}</h3>
                    <p className="text-sm text-gray-500 mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Company Flow */}
          <div>
            <h2 className="font-serif text-2xl font-semibold text-[#2F6F4E] mb-6">Company Flow</h2>
            <div className="space-y-6">
              {[
                { step: '01', title: 'Create Account', desc: 'Register as a company buyer on our platform' },
                { step: '02', title: 'Browse Designs', desc: 'Explore thousands of original fashion concepts' },
                { step: '03', title: 'Shortlist Favorites', desc: 'Save and organize designs you love' },
                { step: '04', title: 'Purchase Rights', desc: 'Acquire exclusive or non-exclusive ownership' },
                { step: '05', title: 'Receive Documentation', desc: 'Get official certificates and ownership files' },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-[#2F6F4E] flex items-center justify-center text-white font-bold text-sm shrink-0">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#111827]">{item.title}</h3>
                    <p className="text-sm text-gray-500 mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
