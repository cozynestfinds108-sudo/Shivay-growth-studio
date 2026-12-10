import { Component, type ErrorInfo, type ReactNode } from 'react';
import { ShieldAlert, RotateCcw } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  friendlyMessage: string;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      friendlyMessage: 'Something went wrong while loading this workspace.',
    };
  }

  static getDerivedStateFromError(error: Error): State {
    let friendly = 'A connection or permission issue interrupted this request.';
    try {
      const parsed = JSON.parse(error.message) as { error?: string };
      if (parsed?.error) {
        if (parsed.error.toLowerCase().includes('permission')) {
          friendly = 'You do not have permission for this clinic action. Please sign in with an authorized account.';
        } else {
          friendly = 'Unable to sync clinic data right now. Please try again.';
        }
      }
    } catch {
      if (error.message.toLowerCase().includes('permission')) {
        friendly = 'Access denied for this action. Sign in with an authorized clinic role.';
      }
    }
    return { hasError: true, friendlyMessage: friendly };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Clinic Portal ErrorBoundary caught:', error.message, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="max-w-lg mx-auto my-12 p-6 rounded-card surface-3d-gradient border border-rose-500/40 text-center space-y-4 card-3d">
          <div className="w-12 h-12 rounded-full bg-rose-500/15 text-rose-500 flex items-center justify-center mx-auto">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <h2 className="font-display text-xl font-bold">Workspace Notice</h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {this.state.friendlyMessage}
          </p>
          <button
            type="button"
            onClick={() => this.setState({ hasError: false })}
            className="min-h-[44px] px-5 py-2.5 text-sm font-semibold rounded-control multicolor-btn inline-flex items-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reload Workspace</span>
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
