import React from 'react'

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Section */}
          <div>
            <h3 className="font-bold text-gray-900 mb-3">About</h3>
            <p className="text-sm text-gray-600">
              Mock E-Com Cart is a demonstration e-commerce application built with React and Express.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 mt-8 pt-6 text-center">
          <p className="text-gray-600 text-sm">
            &copy; 2025 Mock E-Com Cart. A mock e-commerce demonstration project.
          </p>
        </div>
      </div>
    </footer>
  )
}
