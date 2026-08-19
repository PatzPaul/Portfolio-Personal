const BlueprintCard = ({ className = "", children }) => (
  <div className={`relative border border-divider ${className}`}>
    <i className="corner tl" />
    <i className="corner tr" />
    <i className="corner bl" />
    <i className="corner br" />
    {children}
  </div>
);

export default BlueprintCard;
