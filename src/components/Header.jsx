import { pages } from '../dashboardConstants'

export default function Header({ page }) {
  return (
    <div className="top">
      <span>
        Workspace <b>/</b> <strong>{pages[page]}</strong>
      </span>

      <span className="preview">
        <i />
        DATA LOADED
      </span>
    </div>
  )
}