import { combineReducers } from 'redux';
import { PURGE } from 'redux-persist';

// SLICES
import loginReducers from './slices/loginSlice';
import ordersReducers from './slices/orderSlice';
import ordersByIdReducers from './slices/orderByIdSlice';

// TYPES
import { LoginStateType } from 'types/LoginType';
import { OrderStateType } from 'types/OrderType';
import { OrderByIdStateType } from 'types/OrderByIdType';

const appReducer = combineReducers({
  loginReducers,
  orderReducers: ordersReducers,
  ordersByIdReducers: ordersByIdReducers
});

export interface RootReducerType {
  loginReducers: LoginStateType;
  orderReducers: OrderStateType;
  ordersByIdReducers: OrderByIdStateType
}

const rootReducer = (
  state: RootReducerType | undefined,
  action: { type: string }
) => {
  let tempState = state;
  if (action.type === PURGE) {
    tempState = undefined;
  }
  return appReducer(tempState, action);
};

export { rootReducer };

