import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section id="home" className="pt-16 bg-linear-to-br from-blue-50 via-white to-cyan-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Welcome to{' '}
            <span className="bg-linear-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              BITSA
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-8 leading-relaxed">
            The Bachelor of Information Technology Student Association — connecting students,
            fostering innovation, and building a vibrant community of future tech leaders.
          </p>

          <Link
            to="/login"
            className="bg-linear-to-r from-blue-600 to-cyan-500 text-white px-8 py-4 rounded-lg font-semibold hover:shadow-lg hover:scale-105 transition-all duration-200 inline-flex items-center space-x-2"
          >
            <span>Register Now</span>
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
      <div className="w-full h-1 bg-linear-to-r from-blue-600 to-cyan-500"></div>
    </section>
  );
}