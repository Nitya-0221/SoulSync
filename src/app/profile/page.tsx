
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { UserCircle, KeyRound, Edit3 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function ProfilePage() {
  const { toast } = useToast();

  const handleUpdateProfile = () => {
    toast({
      title: "Profile Updated",
      description: "Your profile information has been successfully updated.",
    });
  };

  const handleChangePassword = () => {
    toast({
      title: "Password Changed",
      description: "Your password has been successfully changed.",
      variant: "default",
    });
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-3">
        <UserCircle className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-headline font-semibold text-foreground">User Profile</h1>
      </div>

      <Card className="bg-card text-card-foreground shadow-lg transition-all duration-300 ease-in-out hover:shadow-xl hover:border-primary/30">
        <CardHeader>
          <CardTitle className="text-xl flex items-center">
            <Edit3 className="mr-2 h-5 w-5 text-primary" />
            Account Details
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            Manage your personal information.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-card-foreground">Full Name</Label>
            <Input 
              id="name" 
              type="text" 
              defaultValue="Jane Doe" 
              className="bg-input text-input-foreground placeholder:text-muted-foreground" 
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email" className="text-card-foreground">Email Address</Label>
            <Input 
              id="email" 
              type="email" 
              defaultValue="jane.doe@example.com" 
              className="bg-input text-input-foreground placeholder:text-muted-foreground"
              readOnly 
            />
             <p className="text-xs text-muted-foreground">Email address cannot be changed.</p>
          </div>
          <Button onClick={handleUpdateProfile} className="bg-primary hover:bg-primary/90 text-primary-foreground">
            Save Changes
          </Button>
        </CardContent>
      </Card>

      <Separator />

      <Card className="bg-card text-card-foreground shadow-lg transition-all duration-300 ease-in-out hover:shadow-xl hover:border-primary/30">
        <CardHeader>
          <CardTitle className="text-xl flex items-center">
            <KeyRound className="mr-2 h-5 w-5 text-primary" />
            Security Settings
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            Manage your password and account security.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="current-password" className="text-card-foreground">Current Password</Label>
            <Input 
              id="current-password" 
              type="password" 
              placeholder="••••••••" 
              className="bg-input text-input-foreground placeholder:text-muted-foreground"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="new-password" className="text-card-foreground">New Password</Label>
            <Input 
              id="new-password" 
              type="password" 
              placeholder="••••••••" 
              className="bg-input text-input-foreground placeholder:text-muted-foreground"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="confirm-password" className="text-card-foreground">Confirm New Password</Label>
            <Input 
              id="confirm-password" 
              type="password" 
              placeholder="••••••••" 
              className="bg-input text-input-foreground placeholder:text-muted-foreground"
            />
          </div>
          <Button onClick={handleChangePassword} variant="outline" className="border-primary text-primary hover:bg-primary/10">
            Change Password
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
