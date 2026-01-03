import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Card from "../../components/common/Card";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import { Lock, ArrowLeft } from "lucide-react";
import { useToast } from "../../context/ToastContext";

const ResetPassword = () => {
  const [passwords, setPasswords] = useState({ new: "", confirm: "" });
  const { addToast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (passwords.new !== passwords.confirm) {
        addToast("Passwords do not match", "error");
        return;
    }
    if (passwords.new.length < 8) {
        addToast("Password must be at least 8 characters", "error");
        return;
    }

    addToast("Password reset successful!", "success");
    setTimeout(() => navigate("/login"), 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f9fafb] p-4">
      <Card className="w-full max-w-md p-8">
        <div className="text-center mb-8">
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl mx-auto flex items-center justify-center mb-4">
            <Lock size={24} />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Set new password</h1>
            <p className="text-gray-500 mt-2">Must be at least 8 characters.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
            <Input
            label="New Password"
            type="password"
            placeholder="••••••••"
            value={passwords.new}
            onChange={(e) => setPasswords({...passwords, new: e.target.value})}
            />
            <Input
            label="Confirm Password"
            type="password"
            placeholder="••••••••"
            value={passwords.confirm}
            onChange={(e) => setPasswords({...passwords, confirm: e.target.value})}
            />
            <Button type="submit" className="w-full">Reset Password</Button>
        </form>

        <div className="mt-6 text-center">
            <Link to="/login" className="flex items-center justify-center gap-2 text-gray-500 hover:text-gray-900 transition-colors">
            <ArrowLeft size={16} /> Back to log in
            </Link>
        </div>
      </Card>
    </div>
  );
};

export default ResetPassword;
