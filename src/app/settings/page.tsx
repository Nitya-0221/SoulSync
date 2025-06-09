
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Download, Trash2, ShieldCheck, Bell, UserCog, Watch, LinkIcon, Unlink } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

interface WearableStatus {
  fitbit: boolean;
  appleHealth: boolean;
  garmin: boolean;
}

export default function SettingsPage() {
  const { toast } = useToast();
  const [wearableStatus, setWearableStatus] = useState<WearableStatus>({
    fitbit: true,
    appleHealth: false,
    garmin: true,
  });

  const handleExportData = () => {
    toast({
      title: "Data Export Initiated",
      description: "Your data export is being prepared. You'll receive an email when it's ready.",
    });
  };

  const handleDeleteAccount = () => {
    // Add an AlertDialog for confirmation here in a real app
    toast({
      title: "Account Deletion Requested",
      description: "Your account deletion process has started. This action is irreversible.",
      variant: "destructive",
    });
  };

  const toggleWearableConnection = (wearable: keyof WearableStatus) => {
    setWearableStatus(prev => {
      const newStatus = !prev[wearable];
      toast({
        title: `${wearable.charAt(0).toUpperCase() + wearable.slice(1).replace('Health', ' Health')} ${newStatus ? 'Connected' : 'Disconnected'}`,
        description: `Successfully ${newStatus ? 'linked with' : 'unlinked from'} ${wearable.charAt(0).toUpperCase() + wearable.slice(1).replace('Health', ' Health')}.`,
      });
      return { ...prev, [wearable]: newStatus };
    });
  };

  const wearableServices: { id: keyof WearableStatus; name: string; icon?: React.ElementType }[] = [
    { id: 'fitbit', name: 'Fitbit' }, // Could add specific icons if available or generic Watch icon
    { id: 'appleHealth', name: 'Apple Health' },
    { id: 'garmin', name: 'Garmin Watch' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-3">
        <UserCog className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-headline font-semibold text-foreground">Settings</h1>
      </div>

      <Card className="bg-card text-card-foreground shadow-lg">
        <CardHeader>
          <CardTitle className="text-xl flex items-center">
            <Watch className="mr-2 h-6 w-6 text-primary" />
            Wearable Device Integration
          </CardTitle>
          <CardDescription className="text-card-foreground/80">
            Connect your wearable devices to sync health data like heart rate, sleep, and activity levels for more personalized insights.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {wearableServices.map(service => (
            <div key={service.id} className="flex items-center justify-between p-4 border border-border rounded-lg bg-background/30">
              <div className="flex items-center space-x-3">
                {service.icon ? <service.icon className="h-6 w-6 text-primary" /> : <Watch className="h-6 w-6 text-muted-foreground" /> }
                <div>
                  <Label htmlFor={`wearable-${service.id}`} className="font-medium text-card-foreground text-base">{service.name}</Label>
                  <p className={cn("text-sm", wearableStatus[service.id] ? 'text-green-600 dark:text-green-400' : 'text-card-foreground/70')}>
                    Status: {wearableStatus[service.id] ? 'Connected' : 'Disconnected'}
                  </p>
                </div>
              </div>
              <Button 
                onClick={() => toggleWearableConnection(service.id)} 
                variant={wearableStatus[service.id] ? "outline" : "default"}
                className={cn(
                  wearableStatus[service.id] 
                    ? "border-destructive text-destructive hover:bg-destructive/10" 
                    : "bg-primary hover:bg-primary/90 text-primary-foreground"
                )}
              >
                {wearableStatus[service.id] ? <Unlink className="mr-2 h-4 w-4" /> : <LinkIcon className="mr-2 h-4 w-4" />}
                {wearableStatus[service.id] ? 'Disconnect' : 'Connect'}
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>
      
      <Card className="bg-card text-card-foreground shadow-lg">
        <CardHeader>
          <CardTitle className="text-xl flex items-center">
            <ShieldCheck className="mr-2 h-6 w-6 text-primary" />
            Privacy & Data
          </CardTitle>
          <CardDescription className="text-card-foreground/80">Manage your data and privacy settings.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <h3 className="text-lg font-medium text-card-foreground">Data Control</h3>
            <p className="text-sm text-card-foreground/80">
              SoulSync uses end-to-end encryption for all your sensitive data. You have full control over your information.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 border border-border rounded-lg">
            <div>
              <Label htmlFor="export-data" className="text-md font-medium text-card-foreground">Export Your Data</Label>
              <p className="text-sm text-card-foreground/70">Download all your journal entries and app data.</p>
            </div>
            <Button onClick={handleExportData} variant="outline" className="border-primary text-primary hover:bg-primary/10">
              <Download className="mr-2 h-4 w-4" />
              Export Data
            </Button>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 border border-destructive/50 rounded-lg bg-destructive/5">
             <div>
              <Label htmlFor="delete-account" className="text-md font-medium text-destructive">Delete Your Account</Label>
              <p className="text-sm text-destructive/80">This action is permanent and cannot be undone.</p>
            </div>
            <Button onClick={handleDeleteAccount} variant="destructive" className="bg-destructive hover:bg-destructive/90 text-destructive-foreground">
              <Trash2 className="mr-2 h-4 w-4" />
              Delete Account
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-card text-card-foreground shadow-lg">
        <CardHeader>
          <CardTitle className="text-xl flex items-center">
            <Bell className="mr-2 h-6 w-6 text-primary" />
            Notifications
          </CardTitle>
          <CardDescription className="text-card-foreground/80">Manage your notification preferences.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-4 border border-border rounded-lg">
            <div>
              <Label htmlFor="intervention-suggestions" className="font-medium text-card-foreground text-base">Intervention Suggestions</Label>
              <p className="text-sm text-card-foreground/70">Receive notifications for personalized coping strategies.</p>
            </div>
            <Switch id="intervention-suggestions" defaultChecked className="data-[state=checked]:bg-primary" />
          </div>
          <div className="flex items-center justify-between p-4 border border-border rounded-lg">
            <div>
              <Label htmlFor="group-activity" className="font-medium text-card-foreground text-base">Support Group Activity</Label>
              <p className="text-sm text-card-foreground/70">Get notified about new messages in your groups.</p>
            </div>
            <Switch id="group-activity" className="data-[state=checked]:bg-primary"/>
          </div>
        </CardContent>
      </Card>

       <Card className="bg-card text-card-foreground shadow-lg">
        <CardHeader>
          <CardTitle className="text-xl">Account Information</CardTitle>
          <CardDescription className="text-card-foreground/80">Update your personal details.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="email" className="text-card-foreground">Email Address</Label>
            <Input id="email" type="email" defaultValue="jane.doe@example.com" className="mt-1 bg-input text-input-foreground placeholder:text-input-foreground/70" />
          </div>
          <div>
            <Label htmlFor="password">Change Password</Label>
            <Input id="password" type="password" placeholder="New Password" className="mt-1 bg-input text-input-foreground placeholder:text-input-foreground/70" />
          </div>
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">Update Account</Button>
        </CardContent>
      </Card>
    </div>
  );
}
