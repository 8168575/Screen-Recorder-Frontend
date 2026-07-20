import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button.jsx';

export function NotFoundPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-slate-100 px-4">
      <section className="max-w-md rounded-md border border-slate-200 bg-white p-6 text-center shadow-sm">
        <h1 className="text-3xl font-bold text-slate-950">Page not found</h1>
        <p className="mt-2 text-slate-600">The route you opened does not exist.</p>
        <Button className="mt-5" as="span">
          <Link to="/dashboard">Back to dashboard</Link>
        </Button>
      </section>
    </main>
  );
}

