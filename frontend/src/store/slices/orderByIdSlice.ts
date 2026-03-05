import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { rootConstants } from 'globalConstants/rootConstants';
import { apiHandler } from 'modules/apiHandler';
import { OrderByIdStateType } from 'types/OrderByIdType';
import { OrderStateType } from 'types/OrderType';

const {
  getRequest,
  postRequest,
  putRequest,
  deleteRequest
} = apiHandler;

const sliceName = 'Orders';

export const listAllOrderById = createAsyncThunk(`${sliceName}/listAllOrderById`, async (id: number) => {
  const response = await getRequest(`${rootConstants.ORDER_URL}/getOrderById/${id}`);
  return response;
}
);

const initialState: OrderByIdStateType = {
  listOrderByIdLoading: false,
  ordersListById: null,
};

const OrdersByIdSlice = createSlice({
  name: sliceName,
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(listAllOrderById.pending, (state) => {
      state.listOrderByIdLoading = true;
    });
    builder.addCase(listAllOrderById.fulfilled, (state, action) => {
      state.ordersListById = action.payload?.message || [];
      state.listOrderByIdLoading = false;
    });
    builder.addCase(listAllOrderById.rejected, (state) => {
      state.listOrderByIdLoading = false;
      state.ordersListById = null;
    });
  },
});

const ordersByIdReducers = OrdersByIdSlice.reducer;
export default ordersByIdReducers;