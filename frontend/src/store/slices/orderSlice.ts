import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { rootConstants } from 'globalConstants/rootConstants';
import { apiHandler } from 'modules/apiHandler';
import { OrderStateType } from 'types/OrderType';

const {
  getRequest,
  postRequest,
  putRequest,
  deleteRequest
} = apiHandler;

const sliceName = 'Orders';

export const listOrder = createAsyncThunk(`${sliceName}/listOrder`, async () => {
  const response = await getRequest(`${rootConstants.ORDER_URL}/getAllOrders`);
  return response;
});

export const addOrder = createAsyncThunk(`${sliceName}/addOrder`, async (initialData: any) => {
  const response = await postRequest(`${rootConstants.ORDER_URL}/createOrder`, initialData);
  return response;
});

export const updateOrder = createAsyncThunk(`${sliceName}/updateOrder`, async (initialData: any) => {
  const { id, ...orderData } = initialData;
  const response = await putRequest(`${rootConstants.ORDER_URL}/updateOrderStatus/${id}`, orderData);
  return response;
});

export const deleteOrder = createAsyncThunk(`${sliceName}/deleteOrder`, async (initialData: any) => {
  const { id, ...orderData } = initialData;
  const response = await deleteRequest(`${rootConstants.ORDER_URL}/deleteOrder/${id}`, orderData);
  return response;
});

const initialState: OrderStateType = {
  listOrderLoading: false,
  addOrderLoading: false,
  deleteOrderLoading: false,
  updateOrderLoading: false,
  ordersList: null,
};

const OrdersSlice = createSlice({
  name: sliceName,
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(listOrder.pending, (state) => {
      state.listOrderLoading = true;
    });
    builder.addCase(listOrder.fulfilled, (state, action) => {
      state.ordersList = action.payload?.message || [];
      state.listOrderLoading = false;
    });
    builder.addCase(listOrder.rejected, (state) => {
      state.listOrderLoading = false;
      state.ordersList = null;
    });

    // ORDER POST
    builder.addCase(addOrder.pending, (state) => {
      state.addOrderLoading = true;
    });
    builder.addCase(addOrder.fulfilled, (state, action) => {
      state.addOrderLoading = false;
    });
    builder.addCase(addOrder.rejected, (state) => {
      state.addOrderLoading = false;
    });

    // ORDER UPDATE
    builder.addCase(updateOrder.pending, (state) => {
      state.updateOrderLoading = true;
    });
    builder.addCase(updateOrder.fulfilled, (state, action) => {
      state.updateOrderLoading = false;
    });
    builder.addCase(updateOrder.rejected, (state) => {
      state.updateOrderLoading = false;
    });

    // ORDER DELETE
    builder.addCase(deleteOrder.pending, (state) => {
      state.deleteOrderLoading = true;
    });
    builder.addCase(deleteOrder.fulfilled, (state, action) => {
      state.deleteOrderLoading = false;
    });
    builder.addCase(deleteOrder.rejected, (state) => {
      state.deleteOrderLoading = false;
    });
  },
});

const ordersReducers = OrdersSlice.reducer;
export default ordersReducers;