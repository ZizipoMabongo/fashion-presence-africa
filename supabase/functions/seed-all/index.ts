import { createClient } from "npm:@supabase/supabase-js@2.57.4";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL") || "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "",
    );

    const users = [
      { id: "a1111111-1111-1111-1111-111111111111", email: "designer@fashionpresence.africa", password: "Password123!", role: "designer" },
      { id: "a2222222-2222-2222-2222-222222222222", email: "kabelo@design.co.za", password: "Password123!", role: "designer" },
      { id: "a3333333-3333-3333-3333-333333333333", email: "zara@fashion.co.za", password: "Password123!", role: "designer" },
      { id: "a4444444-4444-4444-4444-444444444444", email: "david@designs.co.za", password: "Password123!", role: "designer" },
      { id: "a5555555-5555-5555-5555-555555555555", email: "lerato@style.co.za", password: "Password123!", role: "designer" },
      { id: "a6666666-6666-6666-6666-666666666666", email: "sipho@threads.co.za", password: "Password123!", role: "designer" },
      { id: "a7777777-7777-7777-7777-777777777777", email: "amara@couture.co.za", password: "Password123!", role: "designer" },
      { id: "a8888888-8888-8888-8888-888888888888", email: "johan@fashion.co.za", password: "Password123!", role: "designer" },
      { id: "a9999999-9999-9999-9999-999999999999", email: "naledi@designs.co.za", password: "Password123!", role: "designer" },
      { id: "b1111111-1111-1111-1111-111111111111", email: "ravi@threads.co.za", password: "Password123!", role: "designer" },
      { id: "b2222222-2222-2222-2222-222222222222", email: "fatima@couture.co.za", password: "Password123!", role: "designer" },
      { id: "b3333333-3333-3333-3333-333333333333", email: "tumi@style.co.za", password: "Password123!", role: "designer" },
      { id: "b4444444-4444-4444-4444-444444444444", email: "chris@designs.co.za", password: "Password123!", role: "designer" },
      { id: "b5555555-5555-5555-5555-555555555555", email: "nomsa@fashion.co.za", password: "Password123!", role: "designer" },
      { id: "b6666666-6666-6666-6666-666666666666", email: "peter@threads.co.za", password: "Password123!", role: "designer" },
      { id: "b7777777-7777-7777-7777-777777777777", email: "grace@couture.co.za", password: "Password123!", role: "designer" },
      { id: "b8888888-8888-8888-8888-888888888888", email: "bongani@style.co.za", password: "Password123!", role: "designer" },
      { id: "b9999999-9999-9999-9999-999999999999", email: "catherine@designs.co.za", password: "Password123!", role: "designer" },
      { id: "c1111111-1111-1111-1111-111111111111", email: "mpho@fashion.co.za", password: "Password123!", role: "designer" },
      { id: "c2222222-2222-2222-2222-222222222222", email: "aisha@threads.co.za", password: "Password123!", role: "designer" },
      { id: "c3333333-3333-3333-3333-333333333333", email: "dumisani@couture.co.za", password: "Password123!", role: "designer" },
      { id: "c4444444-4444-4444-4444-444444444444", email: "sarah@style.co.za", password: "Password123!", role: "designer" },
      { id: "c5555555-5555-5555-5555-555555555555", email: "themba@designs.co.za", password: "Password123!", role: "designer" },
      { id: "c6666666-6666-6666-6666-666666666666", email: "lebo@fashion.co.za", password: "Password123!", role: "designer" },
      { id: "c7777777-7777-7777-7777-777777777777", email: "yvonne@threads.co.za", password: "Password123!", role: "designer" },
      { id: "d1111111-1111-1111-1111-111111111111", email: "company@fashionpresence.africa", password: "Password123!", role: "company" },
      { id: "d2222222-2222-2222-2222-222222222222", email: "michelle@retail.co.za", password: "Password123!", role: "company" },
      { id: "d3333333-3333-3333-3333-333333333333", email: "robert@manufacturing.co.za", password: "Password123!", role: "company" },
      { id: "d4444444-4444-4444-4444-444444444444", email: "linda@brand.co.za", password: "Password123!", role: "company" },
      { id: "d5555555-5555-5555-5555-555555555555", email: "mark@investment.co.za", password: "Password123!", role: "company" },
      { id: "d6666666-6666-6666-6666-666666666666", email: "patricia@boutique.co.za", password: "Password123!", role: "company" },
      { id: "d7777777-7777-7777-7777-777777777777", email: "andre@fashionhouse.co.za", password: "Password123!", role: "company" },
      { id: "d8888888-8888-8888-8888-888888888888", email: "nadia@textiles.co.za", password: "Password123!", role: "company" },
      { id: "d9999999-9999-9999-9999-999999999999", email: "steven@retailgroup.co.za", password: "Password123!", role: "company" },
      { id: "e1111111-1111-1111-1111-111111111111", email: "angela@luxury.co.za", password: "Password123!", role: "company" },
      { id: "f1111111-1111-1111-1111-111111111111", email: "admin@fashionpresence.africa", password: "Password123!", role: "admin" },
    ];

    for (const user of users) {
      try {
        await supabase.auth.admin.createUser({
          id: user.id,
          email: user.email,
          password: user.password,
          email_confirm: true,
          user_metadata: { role: user.role },
        });
      } catch (e) {
        // User might already exist
        console.log("User creation skipped:", user.email, e.message);
      }
    }

    // Seed categories
    const categories = [
      { name: "Womenswear", description: "Women clothing and fashion designs" },
      { name: "Menswear", description: "Men clothing and fashion designs" },
      { name: "Accessories", description: "Bags, jewelry, belts, and fashion accessories" },
      { name: "Footwear", description: "Shoes, sandals, boots, and footwear designs" },
      { name: "Traditional", description: "African traditional and cultural wear" },
      { name: "Streetwear", description: "Urban street fashion and casual wear" },
      { name: "Luxury", description: "High-end luxury fashion designs" },
      { name: "Sustainable", description: "Eco-friendly and sustainable fashion" },
    ];
    for (const cat of categories) {
      await supabase.from("categories").upsert(cat, { onConflict: "name" });
    }

    // Seed badges
    const badges = [
      { name: "Rising Star", description: "Emerging designer gaining recognition", icon: "star" },
      { name: "Featured SA Designer", description: "Recognized by Fashion Presence Africa", icon: "award" },
      { name: "Top Creative", description: "Outstanding creative vision and innovation", icon: "zap" },
      { name: "Most Purchased", description: "Highest number of design purchases", icon: "trending-up" },
      { name: "Verified Designer", description: "Identity and portfolio verified by platform", icon: "shield-check" },
    ];
    for (const badge of badges) {
      await supabase.from("badges").upsert(badge, { onConflict: "name" });
    }

    // Seed designer profiles
    const designers = [
      { id: "d1111111-1111-1111-1111-111111111111_d", profile_id: "a1111111-1111-1111-1111-111111111111", brand_name: "Thandi Nkosi Atelier", bio: "Award-winning designer specializing in contemporary African fusion wear. Featured in Vogue Africa and South African Fashion Week.", location: "Cape Town", specialization: "Womenswear, Traditional", website: "https://thandinkosi.co.za", instagram: "@thandinkosi", verification_status: "verified", featured: true },
      { id: "d2222222-2222-2222-2222-222222222222_d", profile_id: "a2222222-2222-2222-2222-222222222222", brand_name: "Kabelo Mokoena Studio", bio: "Modern menswear designer with a focus on sustainable African fabrics and urban silhouettes.", location: "Johannesburg", specialization: "Menswear, Sustainable", website: "https://kabelomokoena.co.za", instagram: "@kabelo_designs", verification_status: "verified", featured: false },
      { id: "d3333333-3333-3333-3333-333333333333_d", profile_id: "a3333333-3333-3333-3333-333333333333", brand_name: "Zara Abrahams Collection", bio: "Luxury accessories designer creating handcrafted leather goods and statement jewelry pieces.", location: "Durban", specialization: "Accessories, Luxury", website: "https://zaraabrahams.co.za", instagram: "@zara_abrahams", verification_status: "verified", featured: false },
      { id: "d4444444-4444-4444-4444-444444444444_d", profile_id: "a4444444-4444-4444-4444-444444444444", brand_name: "David Khumalo Designs", bio: "Traditional wear designer preserving Zulu heritage through modern fashion interpretations.", location: "Pretoria", specialization: "Traditional, Menswear", website: "https://davidkhumalo.co.za", instagram: "@davidkhumalo", verification_status: "verified", featured: true },
      { id: "d5555555-5555-5555-5555-555555555555_d", profile_id: "a5555555-5555-5555-5555-555555555555", brand_name: "Lerato Dlamini Fashion", bio: "Streetwear designer blending township culture with high fashion aesthetics.", location: "Johannesburg", specialization: "Streetwear, Womenswear", website: "https://leratodlamini.co.za", instagram: "@lerato_dlamini", verification_status: "verified", featured: false },
      { id: "d6666666-6666-6666-6666-666666666666_d", profile_id: "a6666666-6666-6666-6666-666666666666", brand_name: "Sipho Ngcobo Creations", bio: "Footwear artisan creating handcrafted shoes using traditional African techniques and materials.", location: "Gqeberha", specialization: "Footwear, Traditional", website: "https://siphon.gq", instagram: "@siphocreations", verification_status: "verified", featured: false },
      { id: "d7777777-7777-7777-7777-777777777777_d", profile_id: "a7777777-7777-7777-7777-777777777777", brand_name: "Amara Couture", bio: "High-end womenswear designer known for elegant evening gowns and bridal wear.", location: "Cape Town", specialization: "Womenswear, Luxury", website: "https://amaracouture.co.za", instagram: "@amara_couture", verification_status: "verified", featured: true },
      { id: "d8888888-8888-8888-8888-888888888888_d", profile_id: "a8888888-8888-8888-8888-888888888888", brand_name: "Johan van der Merwe", bio: "Minimalist menswear designer focusing on clean lines and sustainable materials.", location: "Bloemfontein", specialization: "Menswear, Sustainable", website: "https://johanvdm.co.za", instagram: "@johan_vdm", verification_status: "verified", featured: false },
      { id: "d9999999-9999-9999-9999-999999999999_d", profile_id: "a9999999-9999-9999-9999-999999999999", brand_name: "Naledi Selepe Studio", bio: "Accessory designer specializing in eco-friendly bags and upcycled jewelry.", location: "Polokwane", specialization: "Accessories, Sustainable", website: "https://naledi.co.za", instagram: "@naledi_selepe", verification_status: "verified", featured: false },
      { id: "b1111111-1111-1111-1111-111111111111_d", profile_id: "b1111111-1111-1111-1111-111111111111", brand_name: "Ravi Pillay Designs", bio: "Traditional Indian-South African fusion wear designer.", location: "Durban", specialization: "Traditional, Womenswear", website: "https://ravipillay.co.za", instagram: "@ravi_pillay", verification_status: "verified", featured: false },
      { id: "b2222222-2222-2222-2222-222222222222_d", profile_id: "b2222222-2222-2222-2222-222222222222", brand_name: "Fatima Hassan Atelier", bio: "Luxury modest fashion designer creating elegant abayas and kaftans.", location: "Cape Town", specialization: "Womenswear, Luxury", website: "https://fatimahassan.co.za", instagram: "@fatima_atelier", verification_status: "pending", featured: false },
      { id: "b3333333-3333-3333-3333-333333333333_d", profile_id: "b3333333-3333-3333-3333-333333333333", brand_name: "Tumi Molefe Streetwear", bio: "Urban streetwear brand inspired by Pretoria youth culture.", location: "Pretoria", specialization: "Streetwear", website: "https://tumistreet.co.za", instagram: "@tumi_molefe", verification_status: "pending", featured: false },
      { id: "b4444444-4444-4444-4444-444444444444_d", profile_id: "b4444444-4444-4444-4444-444444444444", brand_name: "Chris Adams Footwear", bio: "Athletic and casual footwear designer with African-inspired patterns.", location: "Johannesburg", specialization: "Footwear, Streetwear", website: "https://chrisadams.co.za", instagram: "@chrisadams", verification_status: "pending", featured: false },
      { id: "b5555555-5555-5555-5555-555555555555_d", profile_id: "b5555555-5555-5555-5555-555555555555", brand_name: "Nomsa Mthembu Fashion", bio: "Traditional Ndebele-inspired contemporary wear designer.", location: "Kimberley", specialization: "Traditional, Womenswear", website: "https://nomsamthembu.co.za", instagram: "@nomsa_mthembu", verification_status: "verified", featured: false },
      { id: "b6666666-6666-6666-6666-666666666666_d", profile_id: "b6666666-6666-6666-6666-666666666666", brand_name: "Peter Mabena Collection", bio: "Menswear designer focusing on business and formal African attire.", location: "Mbombela", specialization: "Menswear, Traditional", website: "https://petermabena.co.za", instagram: "@peter_mabena", verification_status: "verified", featured: false },
      { id: "b7777777-7777-7777-7777-777777777777_d", profile_id: "b7777777-7777-7777-7777-777777777777", brand_name: "Grace Okafor Designs", bio: "Afro-futurist fashion designer blending technology with African textiles.", location: "Johannesburg", specialization: "Womenswear, Streetwear", website: "https://graceokafor.co.za", instagram: "@grace_okafor", verification_status: "pending", featured: false },
      { id: "b8888888-8888-8888-8888-888888888888_d", profile_id: "b8888888-8888-8888-8888-888888888888", brand_name: "Bongani Zulu Studio", bio: "Luxury accessories and leather goods designer.", location: "Durban", specialization: "Accessories, Luxury", website: "https://bonganizulu.co.za", instagram: "@bongani_zulu", verification_status: "pending", featured: false },
      { id: "b9999999-9999-9999-9999-999999999999_d", profile_id: "b9999999-9999-9999-9999-999999999999", brand_name: "Catherine Smith Designs", bio: "Sustainable fashion pioneer using hemp and organic cotton.", location: "Cape Town", specialization: "Sustainable, Womenswear", website: "https://catherinesmith.co.za", instagram: "@catherine_smith", verification_status: "pending", featured: false },
      { id: "c1111111-1111-1111-1111-111111111111_d", profile_id: "c1111111-1111-1111-1111-111111111111", brand_name: "Mpho Ramokgopa Wear", bio: "Contemporary menswear with Setswana influences.", location: "Pretoria", specialization: "Menswear, Traditional", website: "https://mphoramokgopa.co.za", instagram: "@mpho_wear", verification_status: "pending", featured: false },
      { id: "c2222222-2222-2222-2222-222222222222_d", profile_id: "c2222222-2222-2222-2222-222222222222", brand_name: "Aisha Patel Couture", bio: "Indo-African fusion designer specializing in bridal and occasion wear.", location: "Durban", specialization: "Womenswear, Traditional", website: "https://aishapatel.co.za", instagram: "@aisha_patels", verification_status: "pending", featured: false },
      { id: "c3333333-3333-3333-3333-333333333333_d", profile_id: "c3333333-3333-3333-3333-333333333333", brand_name: "Dumisani Ndlovu Fashion", bio: "Streetwear and activewear designer from Durban.", location: "Durban", specialization: "Streetwear, Footwear", website: "https://dumisani.co.za", instagram: "@dumisani_ndlovu", verification_status: "pending", featured: false },
      { id: "c4444444-4444-4444-4444-444444444444_d", profile_id: "c4444444-4444-4444-4444-444444444444", brand_name: "Sarah Johnson Studio", bio: "Minimalist sustainable fashion designer.", location: "Cape Town", specialization: "Sustainable, Womenswear", website: "https://sarahjohnson.co.za", instagram: "@sarah_johnson", verification_status: "pending", featured: false },
      { id: "c5555555-5555-5555-5555-555555555555_d", profile_id: "c5555555-5555-5555-5555-555555555555", brand_name: "Themba Nkosi Designs", bio: "Traditional Zulu beadwork and modern fashion fusion.", location: "Johannesburg", specialization: "Traditional, Accessories", website: "https://thembankosi.co.za", instagram: "@themba_nkosi", verification_status: "pending", featured: false },
      { id: "c6666666-6666-6666-6666-666666666666_d", profile_id: "c6666666-6666-6666-6666-666666666666", brand_name: "Lebo Kgosi Fashion", bio: "Youth-focused streetwear brand from Bloemfontein.", location: "Bloemfontein", specialization: "Streetwear", website: "https://lebokgosi.co.za", instagram: "@lebo_kgosi", verification_status: "pending", featured: false },
      { id: "c7777777-7777-7777-7777-777777777777_d", profile_id: "c7777777-7777-7777-7777-777777777777", brand_name: "Yvonne Mokoena Atelier", bio: "Elegant womenswear with Shangaan cultural influences.", location: "Gqeberha", specialization: "Womenswear, Traditional", website: "https://yvonnemokoena.co.za", instagram: "@yvonne_mokoena", verification_status: "pending", featured: false },
    ];

    for (const d of designers) {
      await supabase.from("designers").upsert(d, { onConflict: "id" });
    }

    // Seed companies
    const companies = [
      { id: "c1111111-1111-1111-1111-111111111111_c", profile_id: "d1111111-1111-1111-1111-111111111111", company_name: "Woolworths SA", industry: "Retail", website: "https://woolworths.co.za", contact_person: "James Peterson" },
      { id: "c2222222-2222-2222-2222-222222222222_c", profile_id: "d2222222-2222-2222-2222-222222222222", company_name: "Edgars Fashion", industry: "Retail", website: "https://edgars.co.za", contact_person: "Michelle du Toit" },
      { id: "c3333333-3333-3333-3333-333333333333_c", profile_id: "d3333333-3333-3333-3333-333333333333", company_name: "Truworths Manufacturing", industry: "Manufacturing", website: "https://truworths.co.za", contact_person: "Robert Chang" },
      { id: "c4444444-4444-4444-4444-444444444444_c", profile_id: "d4444444-4444-4444-4444-444444444444", company_name: "Markham Brands", industry: "Retail", website: "https://markham.co.za", contact_person: "Linda Mabaso" },
      { id: "c5555555-5555-5555-5555-555555555555_c", profile_id: "d5555555-5555-5555-5555-555555555555", company_name: "African Fashion Fund", industry: "Investment", website: "https://aff.co.za", contact_person: "Mark Viljoen" },
      { id: "c6666666-6666-6666-6666-666666666666_c", profile_id: "d6666666-6666-6666-6666-666666666666", company_name: "Boutique 42", industry: "Boutique", website: "https://boutique42.co.za", contact_person: "Patricia Nkosi" },
      { id: "c7777777-7777-7777-7777-777777777777_c", profile_id: "d7777777-7777-7777-7777-777777777777", company_name: "House of Fashion", industry: "Fashion House", website: "https://houseoffashion.co.za", contact_person: "Andre Pretorius" },
      { id: "c8888888-8888-8888-8888-888888888888_c", profile_id: "d8888888-8888-8888-8888-888888888888", company_name: "Nadia Textiles", industry: "Textiles", website: "https://nadtextiles.co.za", contact_person: "Nadia Ismail" },
      { id: "c9999999-9999-9999-9999-999999999999_c", profile_id: "d9999999-9999-9999-9999-999999999999", company_name: "Retail Group SA", industry: "Retail", website: "https://retailgroup.co.za", contact_person: "Steven Moloi" },
      { id: "e1111111-1111-1111-1111-111111111111_c", profile_id: "e1111111-1111-1111-1111-111111111111", company_name: "Luxury Brands Africa", industry: "Luxury", website: "https://luxurybrands.co.za", contact_person: "Angela Naidoo" },
    ];

    for (const c of companies) {
      await supabase.from("companies").upsert(c, { onConflict: "id" });
    }

    // Seed 150 designs
    const designData = [];
    const designerIds = [
      "d1111111-1111-1111-1111-111111111111_d", "d2222222-2222-2222-2222-222222222222_d", "d3333333-3333-3333-3333-333333333333_d",
      "d4444444-4444-4444-4444-444444444444_d", "d5555555-5555-5555-5555-555555555555_d", "d6666666-6666-6666-6666-666666666666_d",
      "d7777777-7777-7777-7777-777777777777_d", "d8888888-8888-8888-8888-888888888888_d", "d9999999-9999-9999-9999-999999999999_d",
      "b1111111-1111-1111-1111-111111111111_d", "b5555555-5555-5555-5555-555555555555_d", "b6666666-6666-6666-6666-666666666666_d",
      "b2222222-2222-2222-2222-222222222222_d", "b3333333-3333-3333-3333-333333333333_d", "b4444444-4444-4444-4444-444444444444_d",
      "b7777777-7777-7777-7777-777777777777_d", "b8888888-8888-8888-8888-888888888888_d", "b9999999-9999-9999-9999-999999999999_d",
      "c1111111-1111-1111-1111-111111111111_d", "c2222222-2222-2222-2222-222222222222_d", "c3333333-3333-3333-3333-333333333333_d",
      "c4444444-4444-4444-4444-444444444444_d", "c5555555-5555-5555-5555-555555555555_d", "c6666666-6666-6666-6666-666666666666_d",
      "c7777777-7777-7777-7777-777777777777_d",
    ];
    const categoryNames = ["Womenswear", "Menswear", "Accessories", "Footwear", "Traditional", "Streetwear", "Luxury", "Sustainable"];
    const rightsTypes = ["exclusive", "non_exclusive", "both"];
    const designTitles = [
      "African Sunset Gown", "Heritage Blazer", "Tribal Necklace", "Zulu Sandals", "Urban Fusion Dress",
      "Eco-Leather Tote", "Bespoke Suit", "Cultural Wrap", "Modern Kaftan", "Beaded Elegance",
      "Street Soul Hoodie", "Bamboo Silk Scarf", "Royal Kente Skirt", "Minimalist Loafers", "Shweshwe Maxi",
      "Drakensberg Jacket", "Pearl Earrings", "Safari Shirt", "Mokorotlo Hat", "Veld Runner Sneakers",
      "Ndebele Print Scarf", "Ocean Wave Dress", "Leather Crossbody", "Bushveld Boots", "African Print Kimono",
      "Protea Jacket", "Gold Tassel Earrings", "Heritage Polo", "Tribal Cuff", "City Lights Dress",
      "Velvet Evening Bag", "Canvas Workwear", "Zulu Warrior Shield", "Summer Breeze Sandals", "Chiffon Wrap",
      "Urban Nomad Backpack", "Silk Twill Scarf", "Amethyst Brooch", "Highland Trousers", "Sunset Cape",
      "Maasai Beaded Belt", "Desert Rose Gown", "Canvas Espadrilles", "Heritage Kimono", "Tribal Tote",
      "Velvet Slipper", "Crystal Drop Earrings", "Safari Vest", "Woven Clutch", "Golden Hour Dress",
      "Mountain Peak Parka", "Sapphire Ring", "Linen Summer Shirt", "Zulu Shield Pendant", "Trail Blazer",
      "Urban Chic Dress", "Beaded Leather Belt", "Merino Wool Scarf", "Protea Print Skirt", "Crystal Cuff",
      "Cape Town Summer Dress", "Bamboo Fiber Top", "African Rose Jacket", "Heritage Sandals", "Modern Tribal Tunic",
      "Eco-Friendly Sneakers", "Pearl Cluster Earrings", "Velvet Evening Gown", "Woven Leather Bag", "Safari Blazer",
      "Tribal Print Scarf", "Urban Explorer Jacket", "Shweshwe Midi Dress", "Gold Leaf Necklace", "Drakensberg Boots",
      "Sunset Kimono", "Beaded Hairpiece", "Luxe Cashmere Wrap", "Tribal Warrior Shirt", "Ocean Breeze Dress",
      "Heritage Silk Scarf", "African Violet Tote", "Protea Print Blazer", "Crystal Crown Earrings", "Velvet Clutch",
      "Safari Jumpsuit", "Zulu Warrior Print", "Mountain Mist Jacket", "Golden Savannah Gown", "Beaded Tassel Bag",
      "Urban Edge Dress", "Eco Silk Top", "Heritage Print Trousers", "African Pearl Necklace", "Trail Runner Shoes",
      "Tribal Chic Blazer", "Summer Haze Dress", "Velvet Evening Bag", "Woven Leather Belt", "Safari Tunic",
      "Bamboo Charm Bracelet", "Zulu Print Maxi", "Ocean Wave Kimono", "Protea Crown Earrings", "Mountain Trek Jacket",
      "Golden Hour Blazer", "Beaded Suede Boots", "Urban Pulse Dress", "Heritage Wrap Top", "African Print Poncho",
      "Crystal Sunset Necklace", "Velvet Loafers", "Trail Blazer Suit", "Shweshwe Mini Dress", "Eco Leather Satchel",
      "Tribal Warrior Jacket", "Safari Adventure Dress", "Pearl Drop Earrings", "Mountain Peak Cape", "Bamboo Weave Bag",
      "Urban Beat Hoodie", "Heritage Print Kimono", "African Star Earrings", "Velvet Evening Coat", "Drakensberg Trek Boots",
      "Sunset Serenity Dress", "Beaded Leather Clutch", "Eco Silk Scarf", "Zulu Shield Print", "Ocean Mist Jacket",
      "Protea Garden Dress", "Golden Trail Shoes", "Tribal Fusion Blazer", "Urban Sunrise Top", "Woven Heritage Bag",
      "Safari Sunset Dress", "Crystal Crown Hairpiece", "Mountain Breeze Scarf", "Velvet Dusk Shoes", "Heritage Print Cape",
      "African Moon Earrings", "Bamboo Wave Bag", "Trail Blazer Print", "Tribal Spirit Dress", "Eco Leather Boots",
      "Shweshwe Heritage Jacket", "Ocean Pearl Necklace", "Protea Peak Blazer", "Urban Sunset Dress", "Safari Star Scarf",
    ];
    const designDescriptions = [
      "A stunning design inspired by African heritage and modern fashion trends.",
      "Elegant piece that combines traditional patterns with contemporary styling.",
      "Premium design featuring handcrafted details and sustainable materials.",
      "Bold statement piece showcasing the richness of African culture.",
      "Sophisticated design perfect for modern fashion-forward individuals.",
      "Unique creation blending traditional craftsmanship with luxury aesthetics.",
      "Contemporary design featuring vibrant African print patterns.",
      "Minimalist yet striking design with cultural influences.",
      "Luxurious piece handcrafted with premium African materials.",
      "Fashion-forward design inspired by South African landscapes.",
    ];

    for (let i = 0; i < 150; i++) {
      const designerId = designerIds[i % designerIds.length];
      const category = categoryNames[i % categoryNames.length];
      const rights = rightsTypes[i % rightsTypes.length];
      const exclusivePrice = Math.floor(Math.random() * 40000 + 10000);
      const nonExclusivePrice = Math.floor(exclusivePrice * 0.3);
      const views = Math.floor(Math.random() * 500 + 50);
      const saves = Math.floor(Math.random() * 50 + 5);
      const purchases = Math.floor(Math.random() * 10);
      const status = Math.random() > 0.8 ? "pending" : "approved";
      const featured = i < 12;

      designData.push({
        designer_id: designerId,
        title: designTitles[i] || `Design ${i + 1}`,
        description: designDescriptions[i % designDescriptions.length],
        category: category,
        rights_type: rights,
        exclusive_price: exclusivePrice,
        non_exclusive_price: nonExclusivePrice,
        views: views,
        saves: saves,
        purchases: purchases,
        status: status,
        featured: featured,
      });
    }

    for (let i = 0; i < designData.length; i += 50) {
      const batch = designData.slice(i, i + 50);
      const { error } = await supabase.from("designs").insert(batch);
      if (error) console.log("Design insert error:", error.message);
    }

    // Seed 50 purchases
    const purchaseData = [];
    for (let i = 0; i < 50; i++) {
      const price = Math.floor(Math.random() * 35000 + 5000);
      const fee = Math.floor(price * 0.1);
      const revenue = price - fee;
      purchaseData.push({
        company_id: companies[i % companies.length].id,
        rights_type: Math.random() > 0.5 ? "exclusive" : "non_exclusive",
        purchase_price: price,
        platform_fee: fee,
        designer_revenue: revenue,
        payment_status: "completed",
      });
    }

    // Get all designs to link to purchases
    const { data: allDesigns } = await supabase.from("designs").select("id");
    if (allDesigns) {
      for (let i = 0; i < purchaseData.length; i++) {
        purchaseData[i].design_id = allDesigns[i % allDesigns.length].id;
      }
      for (let i = 0; i < purchaseData.length; i += 25) {
        const batch = purchaseData.slice(i, i + 25);
        const { error } = await supabase.from("purchases").insert(batch);
        if (error) console.log("Purchase insert error:", error.message);
      }
    }

    // Seed 100 favorites
    const { data: allDesigns2 } = await supabase.from("designs").select("id");
    const favData = [];
    for (let i = 0; i < 100; i++) {
      favData.push({
        company_id: companies[i % companies.length].id,
        design_id: allDesigns2[i % allDesigns2.length].id,
      });
    }
    const { error: favError } = await supabase.from("favorites").insert(favData);
    if (favError) console.log("Favorite insert error:", favError.message);

    // Seed 30 notifications
    const notifData = [];
    for (let i = 0; i < 30; i++) {
      const designer = designers[i % designers.length];
      notifData.push({
        user_id: designer.profile_id,
        title: ["New Purchase", "Design Approved", "New Follower", "Featured Design", "Verification Complete", "Payment Received"][i % 6],
        message: ["Your design was purchased", "Your design is now live", "Someone liked your design", "Your design is featured", "You are now verified", "Revenue deposited"][i % 6],
        read: Math.random() > 0.5,
      });
    }
    const { error: notifError } = await supabase.from("notifications").insert(notifData);
    if (notifError) console.log("Notification insert error:", notifError.message);

    // Seed 10 rights certificates
    const { data: allPurchases } = await supabase.from("purchases").select("id").eq("payment_status", "completed");
    if (allPurchases) {
      const certData = [];
      for (let i = 0; i < Math.min(10, allPurchases.length); i++) {
        certData.push({
          purchase_id: allPurchases[i].id,
          certificate_number: `FPA-${2024}-${String(i + 1).padStart(6, "0")}`,
        });
      }
      const { error: certError } = await supabase.from("rights_certificates").insert(certData);
      if (certError) console.log("Certificate insert error:", certError.message);
    }

    // Seed featured spotlight
    const { error: spotlightError } = await supabase.from("featured_spotlights").upsert({
      designer_id: "d1111111-1111-1111-1111-111111111111_d",
      headline: "Designer of the Month",
      bio_highlight: "Thandi Nkosi has revolutionized African fashion with her contemporary fusion approach, blending traditional patterns with modern silhouettes.",
      achievements: ["Vogue Africa Feature 2024", "South African Fashion Week Winner", "International Design Award Nominee"],
      is_active: true,
    }, { onConflict: "designer_id" });
    if (spotlightError) console.log("Spotlight error:", spotlightError.message);

    // Award badges
    const { data: badgeList } = await supabase.from("badges").select("id,name");
    const verifiedBadge = badgeList?.find(b => b.name === "Verified Designer");
    const featuredBadge = badgeList?.find(b => b.name === "Featured SA Designer");

    const verifiedDesigners = ["d1111111-1111-1111-1111-111111111111_d", "d2222222-2222-2222-2222-222222222222_d", "d3333333-3333-3333-3333-333333333333_d", "d4444444-4444-4444-4444-444444444444_d", "d5555555-5555-5555-5555-555555555555_d", "d6666666-6666-6666-6666-666666666666_d", "d7777777-7777-7777-7777-777777777777_d", "d8888888-8888-8888-8888-888888888888_d", "d9999999-9999-9999-9999-999999999999_d", "b1111111-1111-1111-1111-111111111111_d", "b5555555-5555-5555-5555-555555555555_d", "b6666666-6666-6666-6666-666666666666_d"];

    if (verifiedBadge) {
      const badgeData = verifiedDesigners.map(d => ({ designer_id: d, badge_id: verifiedBadge.id }));
      await supabase.from("designer_badges").insert(badgeData);
    }

    if (featuredBadge) {
      const featuredDesigners = ["d1111111-1111-1111-1111-111111111111_d", "d4444444-4444-4444-4444-444444444444_d", "d7777777-7777-7777-7777-777777777777_d"];
      const fbData = featuredDesigners.map(d => ({ designer_id: d, badge_id: featuredBadge.id }));
      await supabase.from("designer_badges").insert(fbData);
    }

    return new Response(JSON.stringify({ success: true, message: "All seed data created successfully" }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
