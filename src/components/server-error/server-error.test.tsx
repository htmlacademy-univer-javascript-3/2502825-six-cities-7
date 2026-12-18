import {render, screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {wrapWithHistory, wrapWithStore} from '../../test-wrappers';
import ServerError from './server-error';

describe('Component: ServerError', () => {
  it('should render error message, header and retry button', () => {
    const {wrappedComponent} = wrapWithStore(wrapWithHistory(<ServerError onRetry={() => undefined} />));

    render(wrappedComponent);

    expect(screen.getByRole('heading', {name: 'Server is not available'})).toBeInTheDocument();
    expect(screen.getByText('Failed to load data. Please check your connection and try again later.')).toBeInTheDocument();
    expect(screen.getByText('Sign in')).toBeInTheDocument();
    expect(screen.getByRole('button', {name: 'Try again'})).toBeInTheDocument();
  });

  it('should call "onRetry" on "Try again" click', async () => {
    const handleRetryClick = vi.fn();
    const {wrappedComponent} = wrapWithStore(wrapWithHistory(<ServerError onRetry={handleRetryClick} />));
    render(wrappedComponent);

    await userEvent.click(screen.getByRole('button', {name: 'Try again'}));

    expect(handleRetryClick).toHaveBeenCalledTimes(1);
  });
});
