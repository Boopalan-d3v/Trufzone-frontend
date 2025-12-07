interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  fullPage?: boolean;
}

const LoadingSpinner = ({ size = 'md', fullPage = false }: LoadingSpinnerProps) => {
  const sizeMap = {
    sm: { width: '24px', height: '24px', border: '2px' },
    md: { width: '40px', height: '40px', border: '3px' },
    lg: { width: '60px', height: '60px', border: '4px' },
  };

  const spinnerStyle = {
    width: sizeMap[size].width,
    height: sizeMap[size].height,
    borderWidth: sizeMap[size].border,
  };

  if (fullPage) {
    return (
      <div className="loading-overlay">
        <div className="loading-spinner" style={spinnerStyle}></div>
      </div>
    );
  }

  return (
    <div className="loading-page">
      <div className="loading-spinner" style={spinnerStyle}></div>
    </div>
  );
};

export default LoadingSpinner;
