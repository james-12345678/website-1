import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Eye, EyeOff, Lock, Loader2, CheckCircle, AlertCircle } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { validatePassword } from "@/lib/validation";
import { PasswordValidationMessages, PasswordMatchMessages } from "@/components/ValidationMessages";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

const ChangePassword = () => {
  const navigate = useNavigate();
  const { user, updateUser } = useAuth();
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [newPasswordTouched, setNewPasswordTouched] = useState(false);
  const [confirmPasswordTouched, setConfirmPasswordTouched] = useState(false);

  const passwordValidation = validatePassword(newPassword);

  // Redirect if not a mentor
  React.useEffect(() => {
    if (!user) {
      navigate("/signin");
      return;
    }
    if (user.role !== "mentor" && !user.roles?.includes("Mentor")) {
      navigate("/forensic-app");
      return;
    }
  }, [user, navigate]);

  const validatePasswordForm = (): boolean => {
    setError("");

    if (!currentPassword) {
      setError("Current password is required");
      return false;
    }

    if (!newPassword) {
      setError("New password is required");
      return false;
    }

    if (!passwordValidation.isValid) {
      const failedRules = Object.entries(passwordValidation.rules)
        .filter(([_, rule]) => !rule.isValid)
        .map(([_, rule]) => rule.message)
        .join("\n• ");
      setError(`Password must meet the following criteria:\n• ${failedRules}`);
      return false;
    }

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match");
      return false;
    }

    if (currentPassword === newPassword) {
      setError("New password must be different from current password");
      return false;
    }

    return true;
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!validatePasswordForm()) {
      return;
    }

    try {
      setLoading(true);

      console.log("Sending change password request...");

      const response = await apiFetch("/api/auth/change-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          currentPassword,
          newPassword,
          confirmPassword,
        }),
      });

      console.log("Change password response:", response.status, response.statusText);

      if (!response.ok) {
        const errorData = await response.json();
        console.error("Error response data:", errorData);
        setError(JSON.stringify(errorData));
        return;
      }

      const data = await response.json();
      console.log("Password changed successfully:", data);
      setSuccess("Password changed successfully! Redirecting to dashboard...");

      // Update user to mark password as changed
      updateUser({ mustChangePassword: false });

      // Redirect to mentor dashboard
      setTimeout(() => {
        navigate("/mentor/dashboard");
      }, 2000);
    } catch (err) {
      console.error("Error changing password:", err);
      setError("An error occurred while changing your password. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen min-h-[100dvh] bg-gradient-to-br from-logo-blue/5 to-logo-blue/10 flex items-center justify-center p-4 sm:p-6 font-poppins">
      <Card className="w-full max-w-sm sm:max-w-lg mx-auto border-2 border-transparent bg-gradient-to-r from-logo-blue/20 via-logo-blue/40 to-logo-blue/20 p-[2px] rounded-lg shadow-2xl shadow-logo-blue/20">
        <div className="bg-card rounded-[6px] h-full w-full">
          <CardHeader className="text-center px-3 pt-3 pb-1 sm:px-8 sm:pt-6 sm:pb-2">
            <div className="flex items-center justify-center mb-4">
              <Lock className="h-12 w-12 text-logo-blue" />
            </div>
            <CardTitle>{user?.mustChangePassword ? "Set Your Password" : "Change Password"}</CardTitle>
            <CardDescription>
              {user?.mustChangePassword
                ? "This is your first login. Please set a secure password to continue."
                : "Update your password to keep your account secure."}
            </CardDescription>
          </CardHeader>

          <CardContent className="px-3 pt-2 pb-6 sm:px-8">
            {error && (
              <Alert variant="destructive" className="mb-4">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {success && (
              <Alert className="mb-4 bg-green-50 border-green-200">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <AlertDescription className="text-green-800">{success}</AlertDescription>
              </Alert>
            )}

            <form onSubmit={handleChangePassword} className="space-y-4">
              {/* Current Password */}
              <div className="space-y-2">
                <Label htmlFor="currentPassword" className="text-sm font-semibold">
                  Current Password
                </Label>
                <div className="relative">
                  <Input
                    id="currentPassword"
                    type={showCurrentPassword ? "text" : "password"}
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    placeholder="Enter your current password"
                    className="pr-10"
                    disabled={loading}
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    disabled={loading}
                  >
                    {showCurrentPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* New Password */}
              <div className="space-y-2">
                <Label htmlFor="newPassword" className="text-sm font-semibold">
                  New Password
                </Label>
                <div className="relative">
                  <Input
                    id="newPassword"
                    type={showNewPassword ? "text" : "password"}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    onFocus={() => setNewPasswordTouched(true)}
                    placeholder="Enter a new password"
                    className="pr-10"
                    disabled={loading}
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    disabled={loading}
                  >
                    {showNewPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
                {newPasswordTouched && <PasswordValidationMessages validation={passwordValidation} showMessages={true} />}
              </div>

              {/* Confirm Password */}
              <div className="space-y-2">
                <Label htmlFor="confirmPassword" className="text-sm font-semibold">
                  Confirm Password
                </Label>
                <div className="relative">
                  <Input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    onBlur={() => setConfirmPasswordTouched(true)}
                    placeholder="Confirm your new password"
                    className="pr-10"
                    disabled={loading}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    disabled={loading}
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
                {confirmPasswordTouched && <PasswordMatchMessages password={newPassword} confirmPassword={confirmPassword} showMessages={true} />}
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={loading || !currentPassword || !newPassword || !confirmPassword}
                className="w-full mt-6"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    {user?.mustChangePassword ? "Setting Password..." : "Changing Password..."}
                  </>
                ) : (
                  user?.mustChangePassword ? "Set Password" : "Change Password"
                )}
              </Button>
            </form>
          </CardContent>
        </div>
      </Card>
    </div>
  );
};

export default ChangePassword;
