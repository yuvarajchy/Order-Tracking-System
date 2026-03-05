import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { rootConstants } from 'globalConstants/rootConstants';
import { apiHandler } from 'modules/apiHandler';
import { LoginStateType } from 'types/LoginType';

const { postRequest } = apiHandler;

const sliceName = 'logins';

export const login = createAsyncThunk(`${sliceName}/login`, async (formData: FormData) => {
  const response = await postRequest(`${rootConstants.LOGIN_URL}`, formData, false, false);
  return response
});

const initialState: LoginStateType = {
  loginDataLoading: false,
  loginListData: [],
};

const loginSlice = createSlice({
  name: sliceName,
  initialState,
  reducers: {},
  extraReducers: (builder) => {

    builder.addCase(login.pending, (state) => {
      state.loginDataLoading = true;
    });
    builder.addCase(login.fulfilled, (state, action) => {
      state.loginListData = action.payload?.message.data;
      state.loginDataLoading = false;
    });
    builder.addCase(login.rejected, (state) => {
      state.loginDataLoading = false;
      state.loginListData = [];
    });
  },
});

const loginReducers = loginSlice.reducer;
export default loginReducers;
