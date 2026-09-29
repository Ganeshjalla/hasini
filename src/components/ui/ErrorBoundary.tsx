import { Component, type ReactNode } from 'react'

interface Props {
  fallback: ReactNode
  children: ReactNode
}

/** Catches WebGL / 3D failures so a broken canvas is never shown. */
export class ErrorBoundary extends Component<Props, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch(error: unknown) {
    console.warn('3D scene disabled after an error:', error)
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}
