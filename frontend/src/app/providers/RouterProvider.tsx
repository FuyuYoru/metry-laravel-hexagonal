// app/providers/RouterProvider.tsx
import { createBrowserRouter, RouterProvider as ReactRouterProvider, Navigate, Outlet, useLocation, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectAuth } from '@features/auth/model/selectors';
import { JSX } from 'react';
import { SignIn } from 'pages/SignIn';
import { UsersPage } from 'pages/Users';
import { ModalProvider } from './ModalProvider';
import { WorksPage } from 'pages/Works';
import { ApartmentsPage } from 'pages/Apartments';
import { ApartmentDetailPage } from 'pages/Apartments/detail';
import { Layout, Menu } from 'antd';

const { Header, Content } = Layout;

const ProtectedLayout: React.FC = () => {
  const location = useLocation();

  return (
    <ModalProvider>
      <Layout style={{ minHeight: '100vh' }}>
        <Header>
          <Menu
            theme="dark"
            mode="horizontal"
            selectedKeys={[location.pathname]}
          >
            <Menu.Item key="/users">
              <Link to="/users">Пользователи</Link>
            </Menu.Item>
            <Menu.Item key="/works">
              <Link to="/works">Работы</Link>
            </Menu.Item>
            <Menu.Item key="/apartments">
              <Link to="/apartments">Объекты</Link>
            </Menu.Item>
          </Menu>
        </Header>

        <Content style={{ padding: '16px' }}>
          <Outlet />
        </Content>
      </Layout>
    </ModalProvider>
  );
};

const ProtectedRoutes = ({ children }: { children: JSX.Element }) => {
  const token = useSelector(selectAuth).token;
  if (!token) return <Navigate to="/auth" replace />;
  return children;
};

const PublicRoutes = ({ children }: { children: JSX.Element }) => {
  const token = useSelector(selectAuth).token;
  if (token) return <Navigate to="/" replace />;
  return children;
};

const router = createBrowserRouter([
  {
    path: '/',
    element: <ProtectedRoutes><ProtectedLayout /></ProtectedRoutes>,
    children: [
      { index: true, element: <Navigate to="/users" /> },
      { path: 'users', element: <UsersPage /> },
      { path: 'works', element: <WorksPage /> },
      { path: 'apartments', element: <ApartmentsPage /> },
      { path: 'apartments/:id', element: <ApartmentDetailPage /> },
    ],
  },
  {
    path: '/auth',
    element: <PublicRoutes><SignIn /></PublicRoutes>,
    children: [{ index: true, element: <SignIn /> }],
  },
]);

export const RouterProvider = () => <ReactRouterProvider router={router} />;
