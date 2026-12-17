const ErrorAlert = ({ message, onRetry }) => (
  <div role="alert" className="alert alert-error m-4">
    <span>{message}</span>
    {onRetry && (
      <button className="btn btn-sm" onClick={onRetry}>
        Retry
      </button>
    )}
  </div>
);

export default ErrorAlert;
