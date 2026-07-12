

export default function Footer() {
  return (
    <footer className="bg-[#18479B] text-white mt-24">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div>
            <h3 className="text-3xl font-bold">Zentra</h3>
            <p className="mt-4 text-blue-100 leading-7">
              Reliable global supplier of technology and consumer products.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3 text-blue-100">
              <li>Home</li>
              <li>Products</li>
              <li>About</li>
              <li>FAQ</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Categories</h4>
            <ul className="space-y-3 text-blue-100">
              <li>Electronics</li>
              <li>Accessories</li>
              <li>Gaming</li>
              <li>Toys</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <p className="text-blue-100">sales@zentra.trade</p>
            <p className="text-blue-100 mt-2">+91 XXXXX XXXXX</p>
          </div>
        </div>

        <div className="border-t border-blue-400/30 mt-12 pt-6 text-blue-100 text-sm">
          © 2026 Zentra. All rights reserved.
        </div>
      </div>
    </footer>
  );
}