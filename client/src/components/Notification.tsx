import { useEffect, useState } from "react";
import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from "lucide-react";
import { useNotification } from "@/contexts/NotificationContext";

export default function NotificationContainer() {
  const { notifications, removeNotification } = useNotification();
  const [displayedNotifications, setDisplayedNotifications] = useState(notifications);

  useEffect(() => {
    setDisplayedNotifications(notifications);
  }, [notifications]);

  const getIcon = (type: string) => {
    switch (type) {
      case "success":
        return <CheckCircle2 className="w-5 h-5" />;
      case "error":
        return <AlertCircle className="w-5 h-5" />;
      case "warning":
        return <AlertTriangle className="w-5 h-5" />;
      case "info":
      default:
        return <Info className="w-5 h-5" />;
    }
  };

  const getStyles = (type: string) => {
    switch (type) {
      case "success":
        return {
          bg: "bg-green-50",
          border: "border-green-200",
          icon: "text-green-600",
          text: "text-green-800",
          close: "hover:bg-green-100"
        };
      case "error":
        return {
          bg: "bg-red-50",
          border: "border-red-200",
          icon: "text-red-600",
          text: "text-red-800",
          close: "hover:bg-red-100"
        };
      case "warning":
        return {
          bg: "bg-yellow-50",
          border: "border-yellow-200",
          icon: "text-yellow-600",
          text: "text-yellow-800",
          close: "hover:bg-yellow-100"
        };
      case "info":
      default:
        return {
          bg: "bg-blue-50",
          border: "border-blue-200",
          icon: "text-blue-600",
          text: "text-blue-800",
          close: "hover:bg-blue-100"
        };
    }
  };

  return (
    <div className="fixed top-6 right-6 z-50 space-y-3 max-w-md pointer-events-none">
      {displayedNotifications.map((notification) => {
        const styles = getStyles(notification.type);
        return (
          <div
            key={notification.id}
            className={`${styles.bg} ${styles.border} border-2 rounded-lg p-4 shadow-lg animate-slide-right pointer-events-auto flex items-start gap-3 group hover:shadow-xl transition-all duration-300`}
          >
            <div className={`${styles.icon} flex-shrink-0 mt-0.5`}>
              {getIcon(notification.type)}
            </div>
            <div className="flex-1">
              <p className={`${styles.text} font-medium text-sm`}>{notification.message}</p>
            </div>
            <button
              onClick={() => removeNotification(notification.id)}
              className={`${styles.close} text-gray-400 hover:text-gray-600 transition-colors p-1 rounded flex-shrink-0`}
            >
              <X className="w-4 h-4" />
            </button>

            {/* Progress bar */}
            <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-b-lg animate-pulse" 
              style={{
                animation: `slideOut ${notification.duration || 4000}ms linear forwards`
              }}
            />
          </div>
        );
      })}

      <style>{`
        @keyframes slideOut {
          from {
            width: 100%;
          }
          to {
            width: 0%;
          }
        }
      `}</style>
    </div>
  );
}
