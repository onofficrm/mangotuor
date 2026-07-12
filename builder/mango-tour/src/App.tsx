/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { StrictMode, useEffect, useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import MainPage from './pages/MainPage';
import BoardPage from './pages/BoardPage';
import WritePage from './pages/WritePage';

export default function App() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);
  const [searchParams, setSearchParams] = useState(new URLSearchParams(window.location.search));

  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentPath(window.location.pathname);
      setSearchParams(new URLSearchParams(window.location.search));
    };

    // Override pushState and replaceState to catch client-side navigation if any
    const originalPushState = history.pushState;
    const originalReplaceState = history.replaceState;
    
    history.pushState = function(...args) {
      originalPushState.apply(this, args);
      handleLocationChange();
    };
    
    history.replaceState = function(...args) {
      originalReplaceState.apply(this, args);
      handleLocationChange();
    };

    window.addEventListener('popstate', handleLocationChange);
    
    // Catch clicks on anchor tags for client-side routing
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a');
      if (anchor && anchor.href && anchor.href.startsWith(window.location.origin)) {
        e.preventDefault();
        history.pushState(null, '', anchor.href);
      }
    };
    
    document.addEventListener('click', handleClick);

    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      document.removeEventListener('click', handleClick);
      history.pushState = originalPushState;
      history.replaceState = originalReplaceState;
    };
  }, []);

  let content = <MainPage />;

  if (currentPath === '/bbs/board.php') {
    content = <BoardPage bo_table={searchParams.get('bo_table') || ''} wr_id={searchParams.get('wr_id')} />;
  } else if (currentPath === '/bbs/write.php') {
    content = <WritePage bo_table={searchParams.get('bo_table') || ''} />;
  }

  return (
    <div className="min-h-screen flex flex-col font-sans bg-bg-base">
      <Header />
      
      <main className="flex-1">
        {content}
      </main>

      <Footer />
    </div>
  );
}

