import { Component } from 'react'
import { TriangleAlert } from 'lucide-react'
import { t } from '../i18n'
import { actions } from '../store/useAppStore'

export default class ErrorBoundary extends Component {
  state = { error: null }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error, info) {
    console.error('GeoRun crashed:', error, info.componentStack)
  }

  handleReset = () => {
    actions.resetDemoData()
    window.location.hash = '/'
    this.setState({ error: null })
  }

  render() {
    if (!this.state.error) return this.props.children

    return (
      <div className="mx-auto flex min-h-dvh max-w-[430px] flex-col items-center justify-center gap-4 bg-base-200 p-8 text-center">
        <TriangleAlert size={56} className="text-warning" />
        <h1 className="text-2xl font-bold">{t('error.title')}</h1>
        <p className="text-base-content/70">{t('error.body')}</p>
        <button className="btn btn-primary btn-lg w-full" onClick={this.handleReset}>
          {t('error.reset')}
        </button>
        <button className="btn btn-ghost w-full" onClick={() => this.setState({ error: null })}>
          {t('error.retry')}
        </button>
      </div>
    )
  }
}
