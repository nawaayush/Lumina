import React from 'react';
    import '@radix-ui/themes/styles.css';
    import { Theme } from '@radix-ui/themes';
    import { ToastContainer } from 'react-toastify';
    import 'react-toastify/dist/ReactToastify.css';
    import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

    import Home from './src/pages/Home.tsx';
    import Dashboard from './src/pages/Dashboard.tsx';
    import Generator from './src/pages/Generator.tsx';
    import Collections from './src/pages/Collections.tsx';
    import NotFound from './src/pages/NotFound.tsx';

    const App: React.FC = () => {
      return (
        <Theme appearance="light" radius="large" scaling="100%">
          <Router basename="/Lumina">
            <main className="min-h-screen font-sans selection:bg-indigo-100 selection:text-indigo-900">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/generator" element={<Generator />} />
                <Route path="/collections" element={<Collections />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
              <ToastContainer
                position="bottom-right"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
              />
            </main>
          </Router>
        </Theme>
      );
    }

    export default App;