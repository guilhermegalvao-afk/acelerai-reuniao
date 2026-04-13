import { Component, type ReactNode } from 'react';

interface Props { children: ReactNode }
interface State { hasError: boolean }

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-full flex items-center justify-center p-6 text-center">
          <div>
            <div className="text-4xl mb-4">⚠️</div>
            <h2 className="font-display font-black text-2xl uppercase text-white mb-2">Algo deu errado</h2>
            <p className="text-g2 text-sm mb-6">Recarregue a página para continuar.</p>
            <button
              onClick={() => { this.setState({ hasError: false }); window.location.reload(); }}
              className="text-sm font-semibold text-white bg-pk hover:bg-pk2 px-6 py-2.5 rounded-xl cursor-pointer transition-all"
            >
              Recarregar
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
