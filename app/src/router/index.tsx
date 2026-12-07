import { createBrowserRouter } from 'react-router-dom';
import { Home } from '../pages/Home';
import { TestRunnerPage } from '../pages/TestRunnerPage';
import { StudentDashboard } from '../pages/StudentDashboard';
import { SignInPage } from '../pages/SignInPage';

export const router = createBrowserRouter([
  { path: '/', element: <Home /> },
  { path: '/test/:unitId', element: <TestRunnerPage /> },
  { path: '/dashboard', element: <StudentDashboard /> },
  { path: '/signin', element: <SignInPage /> }
]);
