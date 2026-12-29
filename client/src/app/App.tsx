import { BrowserRouter } from 'react-router';

import { QueryProvider } from './providers/query-provider';
import { AppRouter } from './router';

export default function App() {
  return (
    <QueryProvider>
      <BrowserRouter>
        <AppRouter />
      </BrowserRouter>
    </QueryProvider>
  );
}