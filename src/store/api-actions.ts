import {createAsyncThunk} from '@reduxjs/toolkit';
import {AxiosInstance, isAxiosError} from 'axios';
import {StatusCodes} from 'http-status-codes';
import {APIRoute} from '../const';
import {Offer, OfferPreview} from '../types/offer';
import {Review, ReviewData} from '../types/review';
import {AppDispatch, State} from '../types/state';
import {AuthData, AuthInfo} from '../types/user';
import {dropToken, saveToken} from '../services/token';

type ThunkConfig = {
  dispatch: AppDispatch;
  state: State;
  extra: AxiosInstance;
};

export const fetchOffersAction = createAsyncThunk<OfferPreview[], undefined, ThunkConfig>(
  'data/fetchOffers',
  async (_arg, {extra: api}) => {
    const {data} = await api.get<OfferPreview[]>(APIRoute.Offers);
    return data;
  },
);

export const fetchOfferAction = createAsyncThunk<Offer | null, Offer['id'], ThunkConfig>(
  'data/fetchOffer',
  async (offerId, {extra: api}) => {
    try {
      const {data} = await api.get<Offer>(`${APIRoute.Offers}/${offerId}`);
      return data;
    } catch (error) {
      if (isAxiosError(error) && error.response?.status === StatusCodes.NOT_FOUND) {
        return null;
      }

      throw error;
    }
  },
);

export const fetchNearbyOffersAction = createAsyncThunk<OfferPreview[], Offer['id'], ThunkConfig>(
  'data/fetchNearbyOffers',
  async (offerId, {extra: api}) => {
    const {data} = await api.get<OfferPreview[]>(`${APIRoute.Offers}/${offerId}/nearby`);
    return data;
  },
);

export const fetchReviewsAction = createAsyncThunk<Review[], Offer['id'], ThunkConfig>(
  'data/fetchReviews',
  async (offerId, {extra: api}) => {
    const {data} = await api.get<Review[]>(`${APIRoute.Comments}/${offerId}`);
    return data;
  },
);

export const postReviewAction = createAsyncThunk<Review, ReviewData, ThunkConfig>(
  'data/postReview',
  async ({offerId, comment, rating}, {extra: api}) => {
    const {data} = await api.post<Review>(`${APIRoute.Comments}/${offerId}`, {comment, rating});
    return data;
  },
);

export const checkAuthAction = createAsyncThunk<AuthInfo, undefined, ThunkConfig>(
  'user/checkAuth',
  async (_arg, {extra: api}) => {
    const {data} = await api.get<AuthInfo>(APIRoute.Login);
    return data;
  },
);

export const loginAction = createAsyncThunk<AuthInfo, AuthData, ThunkConfig>(
  'user/login',
  async ({email, password}, {extra: api}) => {
    const {data} = await api.post<AuthInfo>(APIRoute.Login, {email, password});
    saveToken(data.token);
    return data;
  },
);

export const logoutAction = createAsyncThunk<void, undefined, ThunkConfig>(
  'user/logout',
  async (_arg, {extra: api}) => {
    try {
      await api.delete(APIRoute.Logout);
    } finally {
      dropToken();
    }
  },
);

export const fetchFavoritesAction = createAsyncThunk<OfferPreview[], undefined, ThunkConfig>(
  'favorites/fetch',
  async (_arg, {extra: api}) => {
    const {data} = await api.get<OfferPreview[]>(APIRoute.Favorite);
    return data;
  },
);

export const changeFavoriteStatusAction = createAsyncThunk<OfferPreview, {offerId: Offer['id']; isFavorite: boolean}, ThunkConfig>(
  'favorites/changeStatus',
  async ({offerId, isFavorite}, {extra: api}) => {
    const {data} = await api.post<OfferPreview>(`${APIRoute.Favorite}/${offerId}/${Number(isFavorite)}`);
    return data;
  },
);
