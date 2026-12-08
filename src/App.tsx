import { Component, type ErrorInfo, type ReactNode } from 'react';
import { ClassTrackProvider, useClassTrack } from '@/hooks/useClassTrack';
import { PortalPage } from '@/pages/PortalPage';
import { LoginPage } from '@/pages/LoginPage';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

class AppErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, message: error.message || 'Unexpected rendering error' };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('ClassTrack render error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-dvh flex items-center justify-center p-6 bg-[#F8FBFF] text-[#1E293B]">
          <div className="max-w-md w-full rounded-2xl bg-white border border-[#E2E8F0] p-6 space-y-3 shadow-sm">
            <h1 className="text-lg font-bold">Unable to load ClassTrack</h1>
            <p className="text-sm text-[#64748B]">{this.state.message}</p>
            <button
              type="button"
              onClick={() => {
                window.localStorage.clear();
                window.location.reload();
              }}
              className="px-4 py-2 rounded-xl bg-[#1E293B] text-white text-sm font-medium cursor-pointer"
            >
              Reset Session & Reload
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function ClassTrackRouter() {
  const { isAuthenticated } = useClassTrack();
  return isAuthenticated ? <PortalPage /> : <LoginPage />;
}

export function App() {
  return (
    <AppErrorBoundary>
      <ClassTrackProvider>
        <ClassTrackRouter />
      </ClassTrackProvider>
    </AppErrorBoundary>
  );
}

export default App;
