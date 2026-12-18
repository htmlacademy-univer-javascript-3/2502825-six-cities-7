import {PropsWithChildren} from 'react';
import {Provider} from 'react-redux';
import {renderHook} from '@testing-library/react';
import {NameSpace} from '../const';
import {changeCity} from '../store/app-process/app-process';
import {selectCity} from '../store/selectors';
import {makeMockStore} from '../test-wrappers';
import {useAppDispatch, useAppSelector} from '.';

describe('Hooks: useAppDispatch and useAppSelector', () => {
  const {mockStore} = makeMockStore({[NameSpace.App]: {city: 'Brussels'}});

  function StoreProvider({children}: PropsWithChildren): JSX.Element {
    return <Provider store={mockStore}>{children}</Provider>;
  }

  beforeEach(() => {
    mockStore.clearActions();
  });

  it('should return value from store with "useAppSelector"', () => {
    const {result} = renderHook(() => useAppSelector(selectCity), {wrapper: StoreProvider});

    expect(result.current).toBe('Brussels');
  });

  it('should dispatch action to store with "useAppDispatch"', () => {
    const {result} = renderHook(() => useAppDispatch(), {wrapper: StoreProvider});

    result.current(changeCity('Cologne'));

    expect(mockStore.getActions()).toEqual([changeCity('Cologne')]);
  });
});
