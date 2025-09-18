import React from "react";
import HeroSection from "../components/HeroSection";

const Dashboard: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Hero Section */}
      <HeroSection />

      {/* Footer */}
      <footer className="bg-gray-100 border-t mt-6">
        <div className="max-w-[960px] mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-600">
          <p>© {new Date().getFullYear()} Your App Name. All rights reserved.</p>
          <div className="flex gap-4 mt-2 sm:mt-0">
            <a href="#" className="hover:text-black">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-black">
              Terms of Service
            </a>
            <a href="mailto:admin@example.com" className="hover:text-black">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Dashboard;
