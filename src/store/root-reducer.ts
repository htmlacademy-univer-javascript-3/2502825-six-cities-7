import {combineReducers} from '@reduxjs/toolkit';
import {NameSpace} from '../const';
import {appProcess} from './app-process/app-process';
import {offersData} from './offers-data/offers-data';
import {offerData} from './offer-data/offer-data';
import {favoritesData} from './favorites-data/favorites-data';
import {userProcess} from './user-process/user-process';

export const rootReducer = combineReducers({
  [NameSpace.App]: appProcess.reducer,
  [NameSpace.Offers]: offersData.reducer,
  [NameSpace.Offer]: offerData.reducer,
  [NameSpace.Favorites]: favoritesData.reducer,
  [NameSpace.User]: userProcess.reducer,
});
