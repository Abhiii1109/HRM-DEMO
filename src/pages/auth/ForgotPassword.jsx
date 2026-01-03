import { useState } from "react";
import { Link } from "react-router-dom";
import Card from "../../components/common/Card";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import { Mail, ArrowLeft } from "lucide-react";
import { useToast } from "../../context/ToastContext";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { addToast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) {
      addToast("Please enter your email", "error");
      return;
    }
    // Mock API call
    setTimeout(() => {
      setIsSubmitted(true);
      addToast("Reset link sent!", "success");
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f9fafb] p-4">
      <Card className="w-full max-w-md p-8">
        {!isSubmitted ? (
          <>
            <div className="text-center mb-8">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl mx-auto flex items-center justify-center mb-4">
                <Mail size={24} />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">Forgot password?</h1>
              <p className="text-gray-500 mt-2">No worries, we'll send you reset instructions.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <Input
                label="Email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <Button type="submit" className="w-full">Reset Password</Button>
            </form>
          </>
        ) : (
          <div className="text-center">
             <div className="w-12 h-12 bg-green-100 text-green-600 rounded-xl mx-auto flex items-center justify-center mb-4">
                <Mail size={24} />
              </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Check your email</h2>
            <p className="text-gray-500 mb-6">We sent a password reset link to <span className="font-medium text-gray-900">{email}</span></p>
            <Button onClick={() => setIsSubmitted(false)} variant="outline" className="w-full mb-4">
                Click to resend
            </Button>
          </div>
        )}

        <div className="mt-6 text-center">
          <Link to="/login" className="flex items-center justify-center gap-2 text-gray-500 hover:text-gray-900 transition-colors">
            <ArrowLeft size={16} /> Back to log in
          </Link>
        </div>
      </Card>
    </div>
  );
};

export default ForgotPassword;
