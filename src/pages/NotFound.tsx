import React from 'react';
    import { Link } from 'react-router-dom';
    import { Home } from 'lucide-react';

    export default function NotFound() {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 px-6 text-center">
          <h1 className="text-9xl font-serif font-bold text-indigo-600 mb-4">404</h1>
          <h2 className="text-3xl font-bold text-slate-900 mb-6">Page Not Found</h2>
          <p className="text-slate-500 max-w-md mb-10">The page you are looking for doesn't exist or has been moved to another collection.</p>
          <Link to="/" className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-2 hover:bg-indigo-700 transition-all">
            <Home className="w-5 h-5" /> Back to Home
          </Link>
        </div>
      );
    }