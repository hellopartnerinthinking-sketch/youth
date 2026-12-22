import { Component, ErrorInfo, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || '요청을 처리하는 중 문제가 발생했습니다.',
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Application Error:', error, errorInfo);
  }

  handleRecover = () => {
    this.setState({ hasError: false, message: '' });
    if (window.location.hash === '#admin' || window.location.pathname === '/admin') {
      window.location.hash = '#home';
    }
  };

  render() {
    if (this.state.hasError) {
      let friendlyNotice = '일시적인 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.';
      if (this.state.message.includes('Missing or insufficient permissions')) {
        friendlyNotice =
          '접근 권한이 확인되지 않았습니다. hello.partnerinthinking@gmail.com 계정으로 로그인했는지 확인해 주세요.';
      }

      return (
        <div className="flex min-h-screen items-center justify-center bg-[#F5EFEA] px-5 text-[#2C241E]">
          <div className="w-full max-w-md rounded-2xl border border-[#D8C9BA] bg-[#FAF6F2] p-8 text-center">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#7A5E48]">
              PARTNER IN THINKING
            </p>
            <h1 className="mt-3 text-xl font-bold text-[#2C241E]">
              화면을 불러오는 중 문제가 발생했습니다
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#5E4F44]">{friendlyNotice}</p>
            <button
              type="button"
              onClick={this.handleRecover}
              className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#2C241E] px-5 py-2.5 text-sm font-semibold text-[#FAF6F2] transition-colors hover:bg-[#43372E]"
            >
              홈으로 돌아가기
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
