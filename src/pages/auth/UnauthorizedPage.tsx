import { Link, useNavigate } from 'react-router-dom';
import { Badge, Button, Card, Icon } from '../../components/ui';
import { ASSETS, ROUTES } from '../../config/navigation';

export function UnauthorizedPage() {
  const navigate = useNavigate();

  return (
    <div className="bg-background text-on-background font-body antialiased min-h-screen flex flex-col justify-between p-6">
      <header className="max-w-5xl w-full mx-auto flex items-center justify-between py-2">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded bg-surface border border-outline-variant p-1 flex items-center justify-center shrink-0">
            <img src={ASSETS.crest} alt="JECRC Crest" className="w-full h-full object-contain" />
          </div>
          <div>
            <p className="font-headline text-title-md text-primary">JECRC Foundation College</p>
            <p className="text-body-sm text-on-surface-variant">JECRC Grade Portal</p>
          </div>
        </div>
      </header>

      <main className="w-full max-w-lg mx-auto my-auto">
        <Card className="p-8 flex flex-col items-center text-center gap-5">
          <div className="w-16 h-16 rounded-full bg-error-container text-error flex items-center justify-center">
            <Icon name="gpp_maybe" className="text-display-lg" />
          </div>

          <Badge variant="error" withDot>
            HTTP 403 • Access Restricted
          </Badge>

          <h1 className="font-headline text-headline-lg text-primary">Unauthorized Access</h1>

          <p className="text-body-md text-on-surface-variant text-pretty">
            Your current role does not have permission to view this portal module. If you believe
            this is an error, contact the Controller of Examinations or sign in with an authorized
            account.
          </p>

          <div className="w-full pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link to={ROUTES.login} className="w-full sm:w-auto">
              <Button icon="login" fullWidth>
                Switch Account
              </Button>
            </Link>
            <Button
              variant="outline"
              icon="arrow_back"
              onClick={() => navigate(-1)}
              className="w-full sm:w-auto"
            >
              Go Back
            </Button>
          </div>
        </Card>
      </main>

      <footer className="text-center py-4 text-body-sm text-on-surface-variant">
        © 2026 JECRC Foundation College • Developed by: Chandrakant Sharma
      </footer>
    </div>
  );
}
