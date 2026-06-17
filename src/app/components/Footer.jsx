export default function Footer() {
return ( <footer className="border-t border-slate-800 mt-20"> <div className="max-w-7xl mx-auto px-6 py-12">

    <div className="grid md:grid-cols-4 gap-10">

      <div>
        <h2 className="text-2xl font-bold text-white">
          NovaAI
        </h2>

        <p className="mt-4 text-gray-400 text-sm leading-relaxed">
          Empowering businesses with AI-driven automation,
          analytics, and scalable solutions.
        </p>
      </div>

      <div>
        <h3 className="font-semibold text-white mb-4">
          Product
        </h3>

        <ul className="space-y-2 text-gray-400 text-sm">
          <li className="hover:text-white transition cursor-pointer">
            Features
          </li>
          <li className="hover:text-white transition cursor-pointer">
            Pricing
          </li>
          <li className="hover:text-white transition cursor-pointer">
            Integrations
          </li>
          <li className="hover:text-white transition cursor-pointer">
            Updates
          </li>
        </ul>
      </div>

      <div>
        <h3 className="font-semibold text-white mb-4">
          Company
        </h3>

        <ul className="space-y-2 text-gray-400 text-sm">
          <li className="hover:text-white transition cursor-pointer">
            About
          </li>
          <li className="hover:text-white transition cursor-pointer">
            Careers
          </li>
          <li className="hover:text-white transition cursor-pointer">
            Blog
          </li>
          <li className="hover:text-white transition cursor-pointer">
            Contact
          </li>
        </ul>
      </div>

      <div>
        <h3 className="font-semibold text-white mb-4">
          Connect
        </h3>

        <ul className="space-y-2 text-gray-400 text-sm">
          <li className="hover:text-white transition cursor-pointer">
            LinkedIn
          </li>
          <li className="hover:text-white transition cursor-pointer">
            Twitter
          </li>
          <li className="hover:text-white transition cursor-pointer">
            GitHub
          </li>
          <li className="hover:text-white transition cursor-pointer">
            Discord
          </li>
        </ul>
      </div>

    </div>

    <div className="border-t border-slate-800 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
      <p>© 2026 NovaAI. All rights reserved.</p>

      <div className="flex gap-6 mt-4 md:mt-0">
        <span className="hover:text-white transition cursor-pointer">
          Privacy Policy
        </span>

        <span className="hover:text-white transition cursor-pointer">
          Terms of Service
        </span>
      </div>
    </div>

  </div>
</footer>


);
}
