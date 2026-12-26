import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('Portfolio runtime error:', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-[#f8f5fa] dark:bg-[#412653] text-[#412653] dark:text-[#ffffff]">
          <div className="max-w-md w-full p-6 rounded-2xl bg-white dark:bg-[#3f567f] border border-[#d174d2]/40 dark:border-white/30 shadow-xl text-center space-y-4">
            <h1 className="text-xl font-serif font-bold">Something went wrong</h1>
            <p className="text-sm text-[#3f567f] dark:text-white/80">
              An unexpected error interrupted this page. Reloading usually fixes it.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-4 py-2 rounded-xl bg-[#e0563f] hover:bg-[#c94731] text-[#ffffff] border border-[#e0563f] font-bold text-xs uppercase tracking-wider cursor-pointer transition-colors"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
