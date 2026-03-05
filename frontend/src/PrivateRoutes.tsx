import React, { ComponentType, Suspense } from 'react';
import { Navigate } from 'react-router-dom';
import FallbackLoader from 'components/React/FallBackLoader/FallBackLoader';
import { authHeader } from 'modules/authHeader';
import ContentLayout from 'components/ContentLayout/contentLayout';

interface PrivateRouteProps {
  component: ComponentType<any>;
}

const PrivateRoutes: React.FC<PrivateRouteProps> = ({ component: Component, ...rest }) => {
  const headers = authHeader();
  const isAuthenticated = 'Authorization' in headers;

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return (
    <ContentLayout>
      <Suspense fallback={<div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '70vh' }}> <FallbackLoader /></div>}>
        <Component {...rest} />
      </Suspense>
    </ContentLayout>
  );
};

export default PrivateRoutes;


// import React, { ComponentType, Suspense } from 'react';
// import { Navigate } from 'react-router-dom';
// import FallbackLoader from 'components/React/FallBackLoader/FallBackLoader';
// import ContentLayout from 'components/ContentLayout/contentLayout';

// interface PrivateRouteProps {
//   component: ComponentType<any>;
// }

// const PrivateRoutes: React.FC<PrivateRouteProps> = ({ component: Component, ...rest }) => {
//   const accessToken = localStorage.getItem('order-tracking'); // <-- Use the correct key
//   // const isAuthenticated = !!accessToken;
//   const isAuthenticated = Boolean(accessToken && accessToken.trim() !== '');

//   // console.log('TOKEN:', localStorage.getItem('order-tracking'));


//   if (!isAuthenticated) {
//     return <Navigate to="/" replace />;
//   }

//   return (
//     <ContentLayout>
//       <Suspense
//         fallback={
//           <div
//             style={{
//               display: 'flex',
//               justifyContent: 'center',
//               alignItems: 'center',
//               height: '70vh',
//             }}
//           >
//             <FallbackLoader />
//           </div>
//         }
//       >
//         <Component {...rest} />
//       </Suspense>
//     </ContentLayout>
//   );
// };

// export default PrivateRoutes;