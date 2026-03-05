import { Suspense, lazy } from 'react';
import { Route, Routes as Switch } from 'react-router-dom';
import PageNotFound from 'components/PageNotFound/PageNotFound';
import FallbackLoader from 'components/React/FallBackLoader/FallBackLoader';
// import PrivateRoutes from './PrivateRoutes';
import PublicRoute from './PublicRoutes';
import ContentLayout from 'components/ContentLayout/contentLayout';
import CustomerOrderLanding from 'features/Public/CustomerLandingPage';
import CustomerOrderHistory from 'features/Public/CustomerOrderHistory';
import CustomerOrderTracking from 'features/Public/CustomerOrderTracking';
import PrivateRoutes from './PrivateRoutes';

const DashboardRoutes = lazy(() => import('features/Dashboard/routes'));
const LoginRoutes = lazy(() => import('features/Login/routes'));
const CreateOrder = lazy(() => import('features/Order/pages/Form'));
const OrderList = lazy(() => import('features/Order/pages/List'));
// const OrderDetails = lazy(() => import('features/Order/pages/Details'));
const ViewDetails = lazy(() => import('features/Order/pages/index'));
const TrackOrder = lazy(() => import('features/Order/pages/Tracking'));

const Routes = () => (
  <Suspense fallback={
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }} >
      <FallbackLoader />
    </div>
  }>
    <Switch>
      <Route path="/dashboard" element={<PrivateRoutes component={DashboardRoutes} />} />
      <Route path="/" element={<PublicRoute><LoginRoutes /></PublicRoute>} />
      <Route path="/orders" element={<PrivateRoutes component={OrderList} />} />
      <Route path="/create-orders" element={<PrivateRoutes component={CreateOrder} />} />
      <Route path="/create-orders/:id" element={<PrivateRoutes component={CreateOrder} />} />
      <Route path="/order-details/:id" element={<PrivateRoutes component={ViewDetails} />} />
      <Route path="/track-order/:id" element={<PrivateRoutes component={TrackOrder} />} />
      <Route path="/*" element={<PageNotFound />} />
    </Switch>
  </Suspense>
);

export default Routes;