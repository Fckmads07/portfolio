import { findTheme, THEMES, type ThemeId } from '../data/themes'
import { useMenu } from '../hooks/useMenu'
import './ThemeMenu.css'

interface ThemeMenuProps {
  theme: ThemeId
  onSelect: (theme: ThemeId) => void
}

/** The theme picker in the top bar. */
export function ThemeMenu({ theme, onSelect }: ThemeMenuProps) {
  const { open, setOpen, rootRef, buttonRef, panelId, onPanelKeyDown } = useMenu()
  const current = findTheme(theme)

  return (
    <div className="theme-menu" ref={rootRef}>
      <button
        ref={buttonRef}
        type="button"
        className="theme-menu__button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={`Skin: ${current.name}. Change skin`}
        title="Change skin (t for the next one)"
      >
        <span className="theme-menu__swatch" aria-hidden="true">
          <i style={{ background: 'var(--accent)' }} />
          <i style={{ background: 'var(--accent-alt)' }} />
          <i style={{ background: 'var(--green)' }} />
          <i style={{ background: 'var(--yellow)' }} />
        </span>
        <span className="theme-menu__name">skin: {current.name.toLowerCase()}</span>
      </button>

      {open && (
        <div className="theme-menu__panel" id={panelId} onKeyDown={onPanelKeyDown}>
          <p className="theme-menu__heading" aria-hidden="true">
            Skin
          </p>
          {THEMES.map((option) => (
            <button
              type="button"
              className="theme-menu__option"
              key={option.id}
              aria-pressed={option.id === theme}
              onClick={() => onSelect(option.id)}
            >
              <span className="theme-menu__preview" aria-hidden="true" style={{ background: option.swatch[0] }}>
                {option.swatch.slice(1).map((color) => (
                  <i key={color} style={{ background: color }} />
                ))}
              </span>
              <span className="theme-menu__label">
                {option.name}
                <span className="theme-menu__note">{option.note}</span>
              </span>
              <span className="theme-menu__check" aria-hidden="true">
                {option.id === theme ? '●' : ''}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
