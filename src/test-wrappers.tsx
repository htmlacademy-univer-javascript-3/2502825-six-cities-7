import {Action} from '@reduxjs/toolkit';
import {configureMockStore, MockStore} from '@jedmao/redux-mock-store';
import MockAdapter from 'axios-mock-adapter';
import {createMemoryHistory, MemoryHistory} from 'history';
import {Provider} from 'react-redux';
import {HistoryRouterProps, unstable_HistoryRouter as HistoryRouter} from 'react-router-dom';
import thunk from 'redux-thunk';
import {createAPI} from './services';
import {AppThunkDispatch, makeFakeStore} from './test-mocks';
import {State} from './types';

export function wrapWithHistory(component: JSX.Element, history?: MemoryHistory) {
  const memoryHistory = history ?? createMemoryHistory();

  return (
    <HistoryRouter history={memoryHistory as unknown as HistoryRouterProps['history']}>
      {component}
    </HistoryRouter>
  );
}

type ComponentWithMockStore = {
  wrappedComponent: JSX.Element;
  mockStore: MockStore;
  mockAxiosAdapter: MockAdapter;
};

export function makeMockStore(initialState: Partial<State> = {}) {
  const axios = createAPI();
  const mockAxiosAdapter = new MockAdapter(axios);
  const middlewares = [thunk.withExtraArgument(axios)];
  const mockStoreCreator = configureMockStore<State, Action<string>, AppThunkDispatch>(middlewares);
  const mockStore = mockStoreCreator(makeFakeStore(initialState));

  return {mockStore, mockAxiosAdapter};
}

export function wrapWithStore(component: JSX.Element, initialState: Partial<State> = {}): ComponentWithMockStore {
  const {mockStore, mockAxiosAdapter} = makeMockStore(initialState);

  return {
    wrappedComponent: <Provider store={mockStore}>{component}</Provider>,
    mockStore,
    mockAxiosAdapter,
  };
}
