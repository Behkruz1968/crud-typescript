import { lazy, memo, Suspense } from 'react';
import { BrowserRouter } from 'react-router-dom';

const Home = lazy(() => import('./pages/UserPage'));

const App = () => {
  return (
    <BrowserRouter>
      <div className="App">
        <Suspense fallback={<div>Oquvchilar royxatiyuklanmoqda....</div>}>
          <Home />
        </Suspense>
      </div>
    </BrowserRouter>
  );
};

export default memo(App);