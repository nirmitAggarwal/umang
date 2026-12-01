import { Link } from 'react-router-dom'
import { PageHead } from '../components/ui'

export function NotFound() {
  return (
    <div className="page">
      <PageHead
        eyebrow="404"
        title={<>This page has wandered off.</>}
        lede="The link may be old. Start again from the school, or the new school we are building."
      />
      <div className="section shell">
        <div className="hero__actions">
          <Link className="btn" to="/">
            Back to home
          </Link>
          <Link className="btn btn--ghost" to="/generation-of-change-makers">
            Generation of Change Makers
          </Link>
        </div>
      </div>
    </div>
  )
}
