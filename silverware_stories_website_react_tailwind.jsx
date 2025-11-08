import React from "react";

// Silverware Stories - React + Tailwind site with AI preview placeholder
// This component is built using JSX and Tailwind CSS.
// Intended for deployment on hosting platforms like Vercel or Netlify.
// You can update the website anytime by editing this React code and redeploying.
// Vercel and Netlify automatically redeploy new changes when you push updates.
export default function SilverwareStories() {
  return (
    <div className="min-h-screen font-sans bg-[color:var(--bg)] text-[color:var(--fg)]">
      {/* Brand Palette */}
      <style>{`
        :root {
          --bg: #e1d8a8; /* warm cream */
          --fg: #102e47; /* deep navy */
          --brand-50: #f6f3e4;
          --brand-100: #e1d8a8;
          --brand-300: #6e622a; /* antique brass */
          --brand-500: #dfb002; /* golden yellow */
          --accent: #102e47;
        }
        .glass { background: linear-gradient(180deg, rgba(255,255,255,0.6), rgba(255,255,255,0.4)); backdrop-filter: blur(6px); }
      `}</style>

      <header className="border-b border-[color:var(--brand-300)] bg-[color:var(--brand-50)]">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3">
            <img src="/logo.svg" alt="Silverware Stories" className="w-12 h-12 object-contain" />
            <div>
              <div className="font-semibold text-lg text-[color:var(--accent)]">Silverware Stories</div>
              <div className="text-xs text-[color:var(--brand-300)]">Handmade from vintage silverware</div>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#shop" className="hover:underline">Shop</a>
            <a href="#preview" className="hover:underline">Preview</a>
            <a href="#about" className="hover:underline">About</a>
            <a href="#stories" className="hover:underline">Stories</a>
            <a href="#contact" className="hover:underline">Contact</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl font-bold leading-tight text-[color:var(--accent)]">Jewelry with a story.</h1>
            <p className="mt-4 text-[color:var(--brand-300)] max-w-xl">
              Vintage silverware transformed into rings. You choose the spoon, we shape your story.
            </p>
            <div className="mt-6 flex gap-4">
              <a href="#shop" className="inline-block px-6 py-3 rounded-md text-sm font-medium bg-[color:var(--brand-500)] text-white shadow-sm">Shop rings</a>
              <a href="#preview" className="inline-block px-6 py-3 rounded-md text-sm font-medium border border-[color:var(--brand-300)]">Preview your ring</a>
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-lg">
            <img src="/hero-product.jpg" alt="Featured spoon ring" className="w-full h-96 object-cover" />
          </div>
        </section>

        <section id="preview" className="bg-[color:var(--brand-50)] py-12">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <h2 className="text-2xl font-semibold text-[color:var(--accent)]">AI Ring Preview</h2>
            <p className="text-[color:var(--brand-300)] mt-2">Upload your spoon or pattern photo to visualize it as a ring before you order.</p>

            <div className="mt-6 bg-white rounded-xl p-6 shadow-md inline-block">
              <form className="flex flex-col gap-4 items-center">
                <input type="file" accept="image/*" className="text-sm" />
                <input type="number" placeholder="Ring size" className="p-2 border border-gray-300 rounded-md w-40" />
                <button type="button" className="px-4 py-2 rounded-md bg-[color:var(--brand-500)] text-white">Generate Preview</button>
              </form>
              <div className="mt-6 h-64 w-64 bg-[color:var(--brand-100)] flex items-center justify-center rounded-md text-gray-500">
                AI preview will appear here
              </div>
            </div>

            <p className="mt-6 text-sm text-gray-500 max-w-md mx-auto">This uses an AI model to generate a realistic mockup of your selected spoon as a ring. We’ll guide setup when you’re ready for integration.</p>
          </div>
        </section>

        <section id="shop" className="py-12">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-2xl font-semibold text-[color:var(--accent)]">Shop</h2>
            <p className="text-[color:var(--brand-300)] mt-2">Choose from available spoons or submit your own. Powered by Shopify checkout.</p>

            <div className="mt-6 grid sm:grid-cols-2 md:grid-cols-3 gap-6">
              <article className="bg-white rounded-xl p-4 shadow">
                <img src="/prod1.jpg" alt="Ring example" className="w-full h-44 object-cover rounded-md" />
                <h3 className="mt-3 font-medium">Classic Spoon Ring</h3>
                <p className="text-sm text-gray-600">Sterling spoon transformed into a size 7 ring.</p>
                <div className="mt-3 flex items-center justify-between">
                  <div className="font-semibold">$48</div>
                  {/* Shopify Buy Button Embed */}
                  <div id="product-component-1"></div>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section id="about" className="max-w-6xl mx-auto px-6 py-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-2xl font-semibold text-[color:var(--accent)]">About Silverware Stories</h2>
              <p className="mt-3 text-[color:var(--brand-300)]">We rescue old silverware and give it new life. Each piece is shaped by hand and carries its original marks of time.</p>
            </div>
            <div className="rounded-lg overflow-hidden shadow">
              <img src="/about.jpg" alt="Workshop" className="w-full h-64 object-cover" />
            </div>
          </div>
        </section>

        <section id="contact" className="max-w-6xl mx-auto px-6 py-12">
          <h2 className="text-2xl font-semibold text-[color:var(--accent)]">Contact</h2>
          <p className="text-[color:var(--brand-300)] mt-2">Questions or custom requests?</p>
          <a href="mailto:hello@silverwarestories.com" className="inline-block mt-4 px-6 py-3 rounded-md bg-[color:var(--brand-500)] text-white">Email us</a>
        </section>
      </main>

      <footer className="border-t border-[color:var(--brand-300)] py-6 text-center text-sm text-[color:var(--brand-300)]">
        © {new Date().getFullYear()} Silverware Stories. All rights reserved.
      </footer>
    </div>
  );
}
