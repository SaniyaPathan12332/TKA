import React from 'react'

function Footer() {
  return (
    <div>
      <footer className="bg-gray-800 text-gray-200 py-6">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        {/* Left - Brand or Copyright */}
        <div className="text-sm">
          &copy; {new Date().getFullYear()} MyCompany. All rights reserved.
        </div>

        {/* Right - Links */}
        <div className="flex space-x-4 mt-4 md:mt-0">
          <a href="#" className="hover:text-white transition">Privacy Policy</a>
          <a href="#" className="hover:text-white transition">Terms</a>
          <a href="#" className="hover:text-white transition">Contact</a>
        </div>
      </div>
    </footer>
    </div>
  );
};

export default Footer
