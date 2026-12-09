import { Component, type ErrorInfo, type ReactNode } from 'react';
import { VarelionCrest } from './VarelionCrest';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('VARELION application render error:', error, info.componentStack);
  }

  private handleReload = () => {
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#080808] px-6 text-center text-[#EEE9DC]">
          <VarelionCrest size={56} />
          <h1 className="mt-6 font-serif text-3xl font-normal tracking-[0.06em] text-[#EEE9DC]">
            THE HOUSE OF VARELION
          </h1>
          <p className="mt-4 max-w-md text-sm leading-relaxed font-light text-[#EEE9DC]/70">
            An unexpected display issue occurred. Please return to the homepage to continue
            exploring the collection.
          </p>
          <button
            type="button"
            onClick={this.handleReload}
            className="mt-8 cursor-pointer bg-[#C5A05B] px-7 py-3 text-xs font-medium tracking-[0.2em] text-[#080808] uppercase transition-colors hover:bg-[#d4b270]"
          >
            Return to Home
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
