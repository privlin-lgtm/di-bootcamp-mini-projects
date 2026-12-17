import React, { Component } from "react";

export class ErrorBoundary extends Component {
  state = {
    hasError: false,
    error: null,
    errorInfo: null,
  };

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error(error, errorInfo);
    this.setState({ errorInfo });
  }

  render() {
    const { error, errorInfo, hasError } = this.state;

    if (hasError) {
      return (
        <div className="card my-5" role="alert">
          <div className="card-body">
            <p className="card-text">
              An error has occurred in this component.
            </p>
            <button
              className="btn btn-primary"
              type="button"
              onClick={() => window.location.reload()}
            >
              Reload page
            </button>
            <details className="error-details mt-3">
              <summary>Error details</summary>
              <pre>
                {error?.toString()}
                {errorInfo?.componentStack}
              </pre>
            </details>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
