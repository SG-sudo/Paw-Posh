import { Component, type ErrorInfo, type ReactNode } from 'react';
import { PawPrint } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo): void {
    // Error handled gracefully by fallback UI without leaking internal stack traces
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-surface text-on-surface flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-surface-card rounded-2xl border border-outline-subtle shadow-sm p-8 text-center flex flex-col items-center gap-4">
            <span className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center">
              <PawPrint className="w-6 h-6 fill-current" aria-hidden="true" />
            </span>
            <h1 className="font-headline text-2xl font-semibold text-on-surface-card">
              Something went wrong
            </h1>
            <p className="font-body text-sm leading-6 text-on-surface-muted">
              We hit an unexpected issue while displaying PAW &amp; POSH. Please reload
              the page to continue browsing.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-1 px-6 py-2.5 rounded-full bg-primary text-on-primary font-label text-sm font-semibold hover:bg-primary-hover transition-colors"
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
