import { Link } from 'react-router-dom'
import { APP_MENU } from '../data/nav'
import { profile } from '../data/profile'
import { useMenu } from '../hooks/useMenu'
import './AppMenu.css'

interface AppMenuProps {
  /** Show the boot menu again. */
  onReboot: () => void
}

/** The Kali-style Applications menu at the left of the panel. */
export function AppMenu({ onReboot }: AppMenuProps) {
  const { open, setOpen, rootRef, buttonRef, panelId, onPanelKeyDown } = useMenu()

  return (
    <div className="app-menu" ref={rootRef}>
      <button
        ref={buttonRef}
        type="button"
        className="app-menu__button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label="Applications menu"
      >
        <span className="app-menu__mark" aria-hidden="true">
          MR
        </span>
        <span className="app-menu__label">Applications</span>
      </button>

      {open && (
        <div className="app-menu__panel" id={panelId} onKeyDown={onPanelKeyDown}>
          <p className="app-menu__heading" aria-hidden="true">
            {profile.name}
          </p>
          <nav aria-label="Sections">
            {APP_MENU.map((entry) => (
              <Link className="app-menu__entry" to={entry.to} key={entry.num} onClick={() => setOpen(false)}>
                <span className="app-menu__num" aria-hidden="true">
                  {entry.num}
                </span>
                <span className="app-menu__text">
                  {entry.label}
                  <span className="app-menu__category">
                    {entry.num} - {entry.category}
                  </span>
                </span>
              </Link>
            ))}
          </nav>
          <hr className="app-menu__rule" />
          <button
            type="button"
            className="app-menu__entry"
            onClick={() => {
              setOpen(false)
              onReboot()
            }}
          >
            <span className="app-menu__num" aria-hidden="true">
              ⏻
            </span>
            <span className="app-menu__text">
              Reboot
              <span className="app-menu__category">back to the boot menu</span>
            </span>
          </button>
        </div>
      )}
    </div>
  )
}
