import React from "react";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-10 grid gap-8 sm:grid-cols-3">
        <div>
          <div className="text-lg font-serif font-semibold">AeroVista</div>
          <p className="text-sm text-gray-600 mt-3 max-w-xs">
            Tailored journeys for the modern traveler. Private, curated, unforgettable.
          </p>
        </div>

        <div className="text-sm text-gray-600">
          <div className="font-medium text-gray-900 mb-3">Explore</div>
          <ul className="space-y-2">
            <li><a href="#destinations" className="hover:text-gray-900">Destinations</a></li>
            <li><a href="#experiences" className="hover:text-gray-900">Experiences</a></li>
            <li><a href="#membership" className="hover:text-gray-900">Membership</a></li>
          </ul>
        </div>

        <div className="text-sm text-gray-600">
          <div className="font-medium text-gray-900 mb-3">Company</div>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-gray-900">About</a></li>
            <li><a href="#" className="hover:text-gray-900">Careers</a></li>
            <li><a href="#" className="hover:text-gray-900">Contact</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-6 text-sm text-gray-500 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>© {new Date().getFullYear()} AeroVista. All rights reserved.</div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-gray-900">Privacy</a>
            <a href="#" className="hover:text-gray-900">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
