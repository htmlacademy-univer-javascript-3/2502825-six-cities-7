import Header from '../header/header';

type ServerErrorProps = {
  onRetry: () => void;
};

function ServerError({onRetry}: ServerErrorProps): JSX.Element {
  return (
    <div className="page page--gray">
      <Header />

      <main className="page__main">
        <div className="container">
          <h1>Server is not available</h1>
          <p>Failed to load data. Please check your connection and try again later.</p>
          <button className="form__submit button" type="button" onClick={onRetry}>Try again</button>
        </div>
      </main>
    </div>
  );
}

export default ServerError;
