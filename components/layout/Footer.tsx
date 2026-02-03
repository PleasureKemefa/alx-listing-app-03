import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="border-t bg-gray-50 px-6 py-8 text-sm text-gray-600">
      <div className="mx-auto max-w-7xl flex flex-col gap-4 md:flex-row md:justify-between">

        <p>© {new Date().getFullYear()} StayFinder. All rights reserved.</p>

        <div className="flex gap-6">
          <span className="cursor-pointer hover:text-black">Privacy</span>
          <span className="cursor-pointer hover:text-black">Terms</span>
          <span className="cursor-pointer hover:text-black">Support</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
