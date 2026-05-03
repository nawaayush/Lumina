import React from 'react';
    import Header from '../components/Header';

    export default function Collections() {
      return (
        <div className="min-h-screen bg-slate-50">
          <Header />
          <main className="pt-28 pb-12 px-6 max-w-7xl mx-auto text-center">
            <h1 className="text-3xl font-serif font-bold text-slate-900 mb-4">Collections</h1>
            <p className="text-slate-500">Coming soon: Manage your topics, units, and modules in one place.</p>
            <div className="mt-12 p-20 border-2 border-dashed border-slate-200 rounded-3xl text-slate-400">
              Use Meku to generate content for this page
            </div>
          </main>
        </div>
      );
    }