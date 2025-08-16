import { Alert } from "@/components/ui/alert"
import { CircleCheck, AlertTriangle, X, Loader2 } from "lucide-react"

interface PopupAlert {
  icon: string,
  text: string
}

function PopupAlert({ icon, text }: PopupAlert) {
  const getIcon = () => {
    switch (icon) {
      case "success":
        return <CircleCheck className="text-emerald-500" size={16} strokeWidth={2} />
      case "error":
        return <X className="text-red-500" size={16} strokeWidth={2} />
      case "warning":
        return <AlertTriangle className="text-amber-500" size={16} strokeWidth={2} />
      case "loading":
        return <Loader2 className="text-blue-500 animate-spin" size={16} strokeWidth={2} />
      default:
        return <CircleCheck className="text-emerald-500" size={16} strokeWidth={2} />
    }
  }
  
  return (
    <Alert
      className="absolute top-4 px-6 py-3 animate-[slideDown_0.3s_ease-out] shadow-lg"
      layout="row"
      icon={getIcon()}
    >
      <p className="text-sm">{text}</p>
      <style jsx>{`
        @keyframes slideDown {
          from {
            transform: translateY(-100%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
      `}</style>
    </Alert>
  )
}

export { PopupAlert }