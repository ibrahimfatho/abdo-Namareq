import { Component, type ErrorInfo, type ReactNode } from 'react';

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
  public state: ErrorBoundaryState = { hasError: false };

  public static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Application ErrorBoundary caught:', error, info);
  }

  public render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div
          dir="rtl"
          className="flex min-h-dvh items-center justify-center bg-[#F7F4EF] p-6 text-center text-[#062853]"
        >
          <div className="w-full max-w-sm rounded-[26px] border border-[#E7E1D6] bg-white p-7 shadow-lg">
            <h1 className="font-display-arabic text-2xl font-bold text-[#062853]">
              حدث خطأ غير متوقع
            </h1>
            <p className="mt-2.5 text-xs leading-relaxed text-[#5F6C80]">
              تعذّر إكمال العملية حالياً. يُرجى إعادة تحميل الصفحة والمحاولة مرة
              أخرى.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#062853] px-6 py-2.5 text-xs font-medium text-white hover:bg-[#0A356D]"
            >
              إعادة تحميل الصفحة
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
