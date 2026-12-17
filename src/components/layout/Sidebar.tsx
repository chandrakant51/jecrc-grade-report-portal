import { NavLink, useNavigate } from 'react-router-dom';
import { ASSETS, ROUTES } from '../../config/navigation';
import { RoleLayoutConfig } from '../../types/portal';
import { useAuth } from '../../context/AuthContext';
import { Icon } from '../ui/Icon';

interface SidebarProps {
  config: RoleLayoutConfig;
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ config, isOpen, onClose }: SidebarProps) {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleSignOut = () => {
    logout();
    onClose();
    navigate(ROUTES.login);
  };

  return (
    <>
      {/* Mobile Sidebar Backdrop */}
      {isOpen ? (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-primary/40 z-30 lg:hidden print:hidden"
          aria-hidden="true"
        />
      ) : null}

      <aside
        id="app-sidebar"
        className={`fixed lg:static inset-y-0 left-0 z-40 w-64 shrink-0 bg-surface border-r border-outline-variant flex flex-col justify-between min-h-screen transition-transform duration-surface-enter ease-surface-enter print:hidden ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex flex-col gap-6 p-5">
          {/* Brand Header */}
          <div className="flex items-center justify-between gap-3">
            <NavLink to={config.navItems[0].path} onClick={onClose} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded bg-primary-container p-1 flex items-center justify-center shrink-0">
                <img
                  src={ASSETS.crest}
                  alt="JECRC Foundation College Crest"
                  className="w-full h-full object-contain rounded-sm"
                />
              </div>
              <div>
                <p className="font-headline text-title-md text-primary leading-tight">JECRC Portal</p>
                <p className="font-label text-label-sm text-on-surface-variant">
                  {config.consoleLabel}
                </p>
              </div>
            </NavLink>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation"
              className="lg:hidden inline-flex items-center justify-center w-8 h-8 rounded text-on-surface-variant hover:bg-surface-container"
            >
              <Icon name="close" className="text-title-lg" />
            </button>
          </div>

          {/* Primary Navigation */}
          <nav aria-label={config.navAriaLabel} className="flex flex-col gap-1">
            {config.navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center justify-between gap-2 px-3.5 py-2.5 rounded font-label text-label-lg transition-colors duration-state-change ${
                    isActive
                      ? 'bg-primary text-on-primary'
                      : 'text-on-surface-variant hover:bg-primary-container hover:text-primary'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span className="flex items-center gap-3 min-w-0">
                      <Icon name={item.icon} filled={isActive} className="text-title-lg shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </span>
                    {item.badge !== undefined ? (
                      <span
                        role="status"
                        className={`inline-flex items-center justify-center min-w-6 h-5 px-1.5 rounded-full font-label text-label-sm tabular-nums ${
                          isActive
                            ? 'bg-surface text-primary'
                            : 'bg-secondary text-on-secondary'
                        }`}
                      >
                        {item.badge}
                      </span>
                    ) : null}
                  </>
                )}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Bottom Utility Nav, Sign Out & Attribution */}
        <div className="p-5 border-t border-outline-variant flex flex-col gap-1">
          <NavLink
            to={config.bottomNavItem.path}
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3.5 py-2 rounded font-label text-label-lg transition-colors duration-state-change ${
                isActive
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface-variant hover:bg-primary-container hover:text-primary'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon name={config.bottomNavItem.icon} filled={isActive} className="text-title-lg" />
                <span>{config.bottomNavItem.label}</span>
              </>
            )}
          </NavLink>

          <button
            type="button"
            onClick={handleSignOut}
            className="flex items-center gap-3 px-3.5 py-2 rounded font-label text-label-lg text-error hover:bg-error-container transition-colors duration-state-change text-left"
          >
            <Icon name="logout" className="text-title-lg" />
            <span>Sign Out</span>
          </button>

          <p className="px-3.5 pt-3 text-body-sm text-on-surface-variant">
            Developed by Chandrakant Sharma
          </p>
        </div>
      </aside>
    </>
  );
}
