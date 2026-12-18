import {createSlice, isAnyOf} from '@reduxjs/toolkit';
import {AuthorizationStatus, NameSpace} from '../../const';
import {AuthInfo} from '../../types';
import {checkAuthAction, loginAction, logoutAction} from '../api-actions';

type UserProcess = {
  authorizationStatus: AuthorizationStatus;
  user: AuthInfo | null;
};

const initialState: UserProcess = {
  authorizationStatus: AuthorizationStatus.Unknown,
  user: null,
};

export const userProcess = createSlice({
  name: NameSpace.User,
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addMatcher(isAnyOf(checkAuthAction.fulfilled, loginAction.fulfilled), (state, action) => {
        state.authorizationStatus = AuthorizationStatus.Auth;
        state.user = action.payload;
      })
      .addMatcher(isAnyOf(checkAuthAction.rejected, logoutAction.fulfilled, logoutAction.rejected), (state) => {
        state.authorizationStatus = AuthorizationStatus.NoAuth;
        state.user = null;
      });
  },
});
