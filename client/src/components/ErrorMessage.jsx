export default function ErrorMessage({ message, onRetry }) {
  return (
    <div style={{ textAlign: 'center', padding: '50px', color: 'red' }}>
      <p>Ошибка: {message}</p>
      {onRetry && <button onClick={onRetry} style={{ marginTop: '10px', padding: '8px 16px', cursor: 'pointer' }}>Повторить</button>}
    </div>
  );
}