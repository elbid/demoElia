import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';
import { MapPin, Mountain, Route, ExternalLink, Copy } from 'lucide-react';

export default function AuthPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [showRemixDialog, setShowRemixDialog] = useState(false);
  const [showPasswordReset, setShowPasswordReset] = useState(false);
  const [isResettingPassword, setIsResettingPassword] = useState(false);
  const { signIn, signUp, resetPassword } = useAuth();
  const { toast } = useToast();

  const handleSignIn = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    const formData = new FormData(e.currentTarget);
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;

    const { error } = await signIn(email, password);

    if (error) {
      toast({
        title: "Sign in failed",
        description: error.message,
        variant: "destructive",
      });
    } else {
      toast({
        title: "Welcome back!",
        description: "You've successfully signed in to Mappy.",
      });
    }

    setIsLoading(false);
  };

  const handleSignUp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    const formData = new FormData(e.currentTarget);
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    const fullName = formData.get('fullName') as string;

    const { error } = await signUp(email, password, fullName);

    if (error) {
      // Debug logging to see exact error message
      console.log('Sign up error:', error);
      console.log('Error message:', error.message);
      
      // Check if it's the single-user restriction error
      // The database trigger error comes through as "Database error saving new user"
      if (error.message && (
        error.message.toLowerCase().includes('database error saving new user') ||
        error.message.toLowerCase().includes('only one user') || 
        error.message.toLowerCase().includes('personal mappy') ||
        error.message.toLowerCase().includes('already linked') ||
        error.message.toLowerCase().includes('single user') ||
        error.message.toLowerCase().includes('one user account')
      )) {
        console.log('Showing remix dialog');
        setShowRemixDialog(true);
      } else {
        toast({
          title: "Sign up failed",
          description: error.message,
          variant: "destructive",
        });
      }
    } else {
      toast({
        title: "Welcome to Mappy!",
        description: "Your account has been created. You can now start mapping your adventures.",
      });
    }

    setIsLoading(false);
  };

  const handlePasswordReset = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsResettingPassword(true);

    const formData = new FormData(e.currentTarget);
    const email = formData.get('reset-email') as string;

    const { error } = await resetPassword(email);

    if (error) {
      toast({
        title: "Password reset failed",
        description: error.message,
        variant: "destructive",
      });
    } else {
      toast({
        title: "Password reset sent",
        description: "Check your email for a magic link to reset your password.",
      });
      setShowPasswordReset(false);
    }

    setIsResettingPassword(false);
  };

  return (
    <div className="min-h-screen bg-gradient-map flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        {/* Hero Section */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 bg-primary rounded-xl shadow-map">
              <MapPin className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-foreground">Mappy</h1>
          </div>
          <p className="text-lg text-muted-foreground mb-2">
            Your personal adventure journal
          </p>
          <p className="text-sm text-muted-foreground/80 mb-6">
            A private, single-user mapping tool to record and plan your outdoor adventures
          </p>
          <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Mountain className="w-4 h-4 text-track-done" />
              <span>Document Adventures</span>
            </div>
            <div className="flex items-center gap-2">
              <Route className="w-4 h-4 text-track-wish" />
              <span>Plan Future Expeditions</span>
            </div>
          </div>
        </div>

        {/* Auth Forms */}
        <Card className="shadow-panel border-0">
          <CardHeader className="text-center">
            <CardTitle>Access Your Personal Map</CardTitle>
            <CardDescription>
              Sign in to your private adventure journal or create your personal account
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="signin" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger value="signin">Sign In</TabsTrigger>
                <TabsTrigger value="signup">Sign Up</TabsTrigger>
              </TabsList>
              
              <TabsContent value="signin">
                <form onSubmit={handleSignIn} className="space-y-4">
                  <div>
                    <Label htmlFor="signin-email">Email</Label>
                    <Input
                      id="signin-email"
                      name="email"
                      type="email"
                      placeholder="your@email.com"
                      required
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="signin-password">Password</Label>
                    <Input
                      id="signin-password"
                      name="password"
                      type="password"
                      required
                      className="mt-1"
                    />
                  </div>
                  <Button
                    type="submit"
                    variant="map"
                    size="map"
                    className="w-full"
                    disabled={isLoading}
                  >
                    {isLoading ? "Signing in..." : "Sign In"}
                  </Button>
                  <div className="text-center mt-4">
                    <button
                      type="button"
                      onClick={() => setShowPasswordReset(true)}
                      className="text-sm text-primary hover:text-primary/80 underline"
                    >
                      Forgot your password?
                    </button>
                  </div>
                </form>
              </TabsContent>
              
              <TabsContent value="signup">
                <form onSubmit={handleSignUp} className="space-y-4">
                  <div>
                    <Label htmlFor="signup-name">Full Name</Label>
                    <Input
                      id="signup-name"
                      name="fullName"
                      type="text"
                      placeholder="Your Name"
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="signup-email">Email</Label>
                    <Input
                      id="signup-email"
                      name="email"
                      type="email"
                      placeholder="your@email.com"
                      required
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="signup-password">Password</Label>
                    <Input
                      id="signup-password"
                      name="password"
                      type="password"
                      required
                      className="mt-1"
                    />
                  </div>
                  <Button
                    type="submit"
                    variant="map"
                    size="map"
                    className="w-full"
                    disabled={isLoading}
                  >
                    {isLoading ? "Creating account..." : "Create Account"}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        <p className="text-center text-xs text-muted-foreground mt-6">
          Your private digital companion for outdoor adventures • Single-user personal mapping tool
        </p>
      </div>

      {/* Remix Dialog */}
      <Dialog open={showRemixDialog} onOpenChange={setShowRemixDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-primary" />
              This Mappy is Already Personal!
            </DialogTitle>
            <DialogDescription className="text-left space-y-3">
              <p>
                This version of Mappy is already linked to someone's personal adventure journal. 
                Each Mappy instance is designed for one person's private use.
              </p>
              <p className="font-medium text-foreground">
                Want your own personal Mappy? It's free and easy!
              </p>
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="bg-muted/50 p-4 rounded-lg">
              <h4 className="font-medium mb-2 flex items-center gap-2">
                <Copy className="w-4 h-4" />
                Create Your Personal Mappy:
              </h4>
              <ol className="text-sm space-y-1 list-decimal list-inside text-muted-foreground">
                <li>Click the project name "Mappy" in the top-left corner</li>
                <li>Select "Settings" from the dropdown menu</li>
                <li>Click "Remix this project" to create your own copy</li>
                <li>Your personal Mappy will be ready in seconds!</li>
              </ol>
            </div>
            
            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={() => setShowRemixDialog(false)}
                className="flex-1"
              >
                Got it
              </Button>
              <Button
                onClick={() => {
                  window.open('https://docs.lovable.dev/user-guides/quickstart', '_blank');
                }}
                className="flex-1"
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                Learn More
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Password Reset Dialog */}
      <Dialog open={showPasswordReset} onOpenChange={setShowPasswordReset}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-primary" />
              Reset Your Password
            </DialogTitle>
            <DialogDescription>
              Enter your email address and we'll send you a magic link to reset your password.
            </DialogDescription>
          </DialogHeader>
          
          <form onSubmit={handlePasswordReset} className="space-y-4">
            <div>
              <Label htmlFor="reset-email">Email</Label>
              <Input
                id="reset-email"
                name="reset-email"
                type="email"
                placeholder="your@email.com"
                required
                className="mt-1"
              />
            </div>
            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowPasswordReset(false)}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="map"
                className="flex-1"
                disabled={isResettingPassword}
              >
                {isResettingPassword ? "Sending..." : "Send Reset Link"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}