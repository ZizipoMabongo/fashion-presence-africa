export function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="font-serif text-4xl font-bold text-[#111827] mb-8">About Fashion Presence Africa</h1>
        
        <div className="space-y-12">
          <section>
            <h2 className="font-serif text-2xl font-semibold text-[#111827] mb-4">Our Mission</h2>
            <p className="text-gray-600 leading-relaxed">Fashion Presence Africa exists to democratize access to the South African fashion industry. We believe that talented designers deserve a platform where their creativity can be discovered, protected, and monetized by businesses worldwide.</p>
          </section>
          
          <section>
            <h2 className="font-serif text-2xl font-semibold text-[#111827] mb-4">Our Vision</h2>
            <p className="text-gray-600 leading-relaxed">To become the premier digital marketplace for African fashion design, connecting thousands of designers with global brands, manufacturers, and retailers seeking original concepts and ownership rights.</p>
          </section>
          
          <section>
            <h2 className="font-serif text-2xl font-semibold text-[#111827] mb-4">Our Story</h2>
            <p className="text-gray-600 leading-relaxed">Founded in South Africa, Fashion Presence Africa was born from the recognition that countless talented designers struggle to commercialize their work while businesses waste resources creating designs that already exist. Our platform bridges this gap, creating a thriving ecosystem where creativity meets opportunity.</p>
          </section>
          
          <section>
            <h2 className="font-serif text-2xl font-semibold text-[#111827] mb-4">How Design Rights Work</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-[#F9F7F4] rounded-xl p-6">
                <h3 className="font-semibold text-[#111827] mb-2">Exclusive Rights</h3>
                <p className="text-sm text-gray-600">Full ownership transfer. The design is removed from the marketplace after purchase. One buyer only. The designer receives full payment minus the platform fee.</p>
              </div>
              <div className="bg-[#F9F7F4] rounded-xl p-6">
                <h3 className="font-semibold text-[#111827] mb-2">Non-Exclusive Rights</h3>
                <p className="text-sm text-gray-600">Multiple purchases allowed. The designer retains ownership. Licensing-based purchase at a lower price point. Perfect for businesses wanting to use a design without full ownership.</p>
              </div>
            </div>
          </section>
          
          <section>
            <h2 className="font-serif text-2xl font-semibold text-[#111827] mb-4">Platform Benefits</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {['Global reach for South African designers', 'Secure design rights protection', 'Digital ownership certificates', 'Verified designer program', 'Commission-based earnings model', 'Dedicated buyer dashboard'].map((b, i) => (
                <div key={i} className="flex items-center gap-3 bg-[#F9F7F4] rounded-lg p-4">
                  <div className="w-8 h-8 rounded-full bg-[#D4AF37] flex items-center justify-center text-white text-sm font-bold">{i + 1}</div>
                  <span className="text-sm text-gray-700">{b}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
