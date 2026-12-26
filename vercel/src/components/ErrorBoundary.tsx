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
        <div className="min-h-screen flex items-center justify-center p-6 bg-[#fbfbf9] dark:bg-[#070707] text-[#0a0a0a] dark:text-[#f5f5f5]">
          <div className="max-w-md w-full p-6 rounded-2xl bg-white dark:bg-[#121212] border border-[#c5a059]/40 dark:border-[#d4af37]/40 shadow-xl text-center space-y-4">
            <h1 className="text-xl font-serif font-bold">Something went wrong</h1>
            <p className="text-sm text-[#555555] dark:text-[#a8a8a8]">
              An unexpected error interrupted this page. Reloading usually fixes it.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-4 py-2 rounded-xl bg-[#c5a059] dark:bg-[#d4af37] text-[#0a0a0a] font-bold text-xs uppercase tracking-wider cursor-pointer"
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
