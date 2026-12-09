import React from "react";

class AppErrorBoundary extends React.Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    if (import.meta.env.DEV) {
      console.error("Application rendering error", error, errorInfo);
    }
  }

  handleReset = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (this.state.hasError) {
      return (
        <main role="alert" style={{ padding: "3rem", textAlign: "center" }}>
          <h1>Something went wrong</h1>
          <p>Try again, or return to the home page.</p>
          <button type="button" onClick={this.handleReset}>Try again</button>
          <button type="button" onClick={() => { window.location.href = "/"; }}>
            Go home
          </button>
        </main>
      );
    }

    return this.props.children;
  }
}

export default AppErrorBoundary;
