import { FileQuestion } from "lucide-react";
import "./EmptyState.css";

const EmptyState = ({ icon, title, description, action }) => {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">
        {icon || <FileQuestion size={48} />}
      </div>
      <h3 className="empty-state-title">{title || "Nothing here yet"}</h3>
      {description && (
        <p className="empty-state-description">{description}</p>
      )}
      {action && <div className="empty-state-action">{action}</div>}
    </div>
  );
};

export default EmptyState;
