import React from "react";

class ErrorBoundary extends React.Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    if (import.meta.env.DEV) {
      console.error("Unhandled render error:", error, info);
    }
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <main role="alert" style={{ padding: 32, textAlign: "center" }}>
        <h1>Something went wrong</h1>
        <p>Try returning to the previous page or reload this view.</p>
        <a href="/">Return to home</a>
      </main>
    );
  }
}

export default ErrorBoundary;
