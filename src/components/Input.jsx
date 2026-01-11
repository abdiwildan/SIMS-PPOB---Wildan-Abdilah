import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

const Input = ({
  type,
  placeholder,
  value,
  onChange,
  icon: Icon,
  isError,
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPasswordField = type === "password";
  const inputType = isPasswordField
    ? showPassword
      ? "text"
      : "password"
    : type;

  const borderColor = isError
    ? "border-primary text-primary"
    : "border-gray-300 focus:border-primary";

  let iconColor = "text-gray-400";
  if (isError) {
    iconColor = "text-primary";
  } else if (value && value.toString().length > 0) {
    iconColor = "text-black";
  }

  return (
    <div className="mb-4 relative">
      {Icon && (
        <div
          className={`absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none transition-colors ${iconColor}`}
        >
          <Icon size={14} />
        </div>
      )}
      <input
        type={inputType}
        className={`w-full pl-10 pr-10 py-3 border rounded-sm focus:outline-none focus:ring-0 text-sm transition-colors ${borderColor} ${props.className}`}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        {...props}
      />
      {isPasswordField && (
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute inset-y-0 right-0 pr-3 flex items-center text-grey hover:text-gray-600 focus:outline-none"
          tabIndex="-1"
        >
          {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
        </button>
      )}
    </div>
  );
};

export default Input;
