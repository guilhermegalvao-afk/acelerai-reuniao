import { Sidebar } from '@/components/layout/Sidebar';
import { TopBar } from '@/components/layout/TopBar';
import { BottomBar } from '@/components/layout/BottomBar';
import { PhaseSplash } from '@/components/layout/PhaseSplash';
import { SlideRouter } from '@/components/slides/SlideRouter';
import { useTimer } from '@/hooks/useTimer';
import { useKeyboard } from '@/hooks/useKeyboard';

export default function App() {
  useTimer();
  useKeyboard();

  return (
    <div id="app" className="flex flex-col h-screen relative">
      {/* Desktop sidebar */}
      <Sidebar />

      {/* Main area with sidebar offset on desktop */}
      <div className="flex flex-col flex-1 lg:ml-[260px]">
        <TopBar />

        {/* Slides container */}
        <main className="flex-1 overflow-hidden relative">
          <SlideRouter />
        </main>
      </div>

      {/* Bottom bar */}
      <BottomBar />

      {/* Phase splash overlay */}
      <PhaseSplash />
    </div>
  );
}
