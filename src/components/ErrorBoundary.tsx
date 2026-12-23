import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RotateCcw, ArrowLeft, Home } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallbackTitle?: string;
  onReset?: () => void;
  onGoBack?: () => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null
    };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      error
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error('LEXORA ErrorBoundary caught an unhandled error:', error, errorInfo);
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: null });
    if (this.props.onReset) {
      this.props.onReset();
    }
  };

  handleGoBack = () => {
    this.setState({ hasError: false, error: null });
    if (this.props.onGoBack) {
      this.props.onGoBack();
    } else if (window.history.length > 1) {
      window.history.back();
    } else {
      window.location.reload();
    }
  };

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-[50vh] flex items-center justify-center p-6 my-auto">
          <div className="max-w-lg w-full p-8 rounded-3xl glass-panel border border-purple-500/30 bg-[#0a0f24]/95 shadow-2xl text-center space-y-6 animate-in fade-in">
            {/* Warning Icon Badge */}
            <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-amber-500/20 to-red-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shadow-lg shadow-amber-500/10">
              <AlertTriangle className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h2 className="font-heading font-black text-2xl sm:text-3xl text-white tracking-tight">
                Something went wrong
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-light">
                LEXORA encountered an unexpected condition while rendering this view. Your study query and preferences have been preserved.
              </p>
            </div>

            {/* Error Message Details (if available) */}
            {this.state.error?.message && (
              <div className="p-3 rounded-xl bg-[#050814] border border-slate-800 text-left">
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block mb-1">Diagnostic Detail</span>
                <p className="text-xs font-mono text-purple-300 break-words line-clamp-3">
                  {this.state.error.message}
                </p>
              </div>
            )}

            {/* Actions: Retry and Go Back */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={this.handleRetry}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs sm:text-sm font-bold transition shadow-lg shadow-purple-600/30"
                id="btn-error-retry"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Retry</span>
              </button>
              <button
                type="button"
                onClick={this.handleGoBack}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#131932] hover:bg-[#1c2448] border border-slate-700 hover:border-slate-600 text-slate-200 text-xs sm:text-sm font-semibold transition"
                id="btn-error-goback"
              >
                <ArrowLeft className="w-4 h-4 text-purple-400" />
                <span>Go Back</span>
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
