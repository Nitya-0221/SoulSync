
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Download, Trash2, ShieldCheck, Bell, UserCog, Watch, Link as LinkIconLucide, Unlink, FileText } from 'lucide-react'; // Renamed LinkIcon to LinkIconLucide
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import Link from 'next/link';

interface WearableStatus {
  fitbit: boolean;
  appleHealth: boolean;
  garmin: boolean;
}

interface WearableService {
  id: keyof WearableStatus;
  name: string;
  description: string;
  icon?: React.ElementType;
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
      const serviceName = wearableServices.find(s => s.id === wearable)?.name || wearable;
      toast({
        title: `${serviceName} ${newStatus ? 'Connected' : 'Disconnected'}`,
        description: `Successfully ${newStatus ? 'linked with' : 'unlinked from'} ${serviceName}.`,
      });
      return { ...prev, [wearable]: newStatus };
    });
  };

  const wearableServices: WearableService[] = [
    { id: 'fitbit', name: 'Fitbit', description: 'Syncs steps, heart rate, sleep patterns, and activity data.' },
    { id: 'appleHealth', name: 'Apple Health', description: 'Integrates health records, activity, sleep, and mindfulness data from your iPhone and Apple Watch.' },
    { id: 'garmin', name: 'Garmin Connect', description: 'Syncs detailed activity metrics, stress levels, body battery, and sleep data.' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-3">
        <UserCog className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-headline font-semibold text-foreground">Settings</h1>
      </div>

      <Card className="bg-card text-card-foreground shadow-lg transition-all duration-300 ease-in-out hover:shadow-xl hover:border-primary/30">
        <CardHeader>
          <CardTitle className="text-xl flex items-center">
            <Watch className="mr-2 h-5 w-5 text-primary" />
            Wearable Device Integration
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            Connect your wearable devices to sync health data for more personalized insights.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {wearableServices.map(service => (
            <div key={service.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 border border-border rounded-lg bg-background/30 gap-4">
              <div className="flex items-start space-x-3">
                {service.icon ? <service.icon className="h-6 w-6 text-primary mt-1" /> : <Watch className="h-6 w-6 text-muted-foreground mt-1" /> }
                <div>
                  <Label htmlFor={`wearable-${service.id}`} className="font-medium text-card-foreground text-base">{service.name}</Label>
                  <p className={cn("text-xs mt-0.5 font-medium", wearableStatus[service.id] ? 'text-green-600 dark:text-green-400' : 'text-muted-foreground')}>
                    Status: {wearableStatus[service.id] ? 'Connected' : 'Disconnected'}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">{service.description}</p>
                </div>
              </div>
              <Button 
                onClick={() => toggleWearableConnection(service.id)} 
                variant={wearableStatus[service.id] ? "outline" : "default"}
                className={cn(
                  "w-full sm:w-auto self-end sm:self-center",
                  wearableStatus[service.id] 
                    ? "border-destructive text-destructive hover:bg-destructive/10" 
                    : "bg-primary hover:bg-primary/90 text-primary-foreground"
                )}
              >
                {wearableStatus[service.id] ? <Unlink className="mr-2 h-4 w-4" /> : <LinkIconLucide className="mr-2 h-4 w-4" />}
                {wearableStatus[service.id] ? 'Disconnect' : 'Connect'}
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>
      
      <Card className="bg-card text-card-foreground shadow-lg transition-all duration-300 ease-in-out hover:shadow-xl hover:border-primary/30">
        <CardHeader>
          <CardTitle className="text-xl flex items-center">
            <ShieldCheck className="mr-2 h-5 w-5 text-primary" />
            Privacy & Data
          </CardTitle>
          <CardDescription className="text-muted-foreground">Manage your data and privacy settings.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <h3 className="text-lg font-medium text-card-foreground">Data Control</h3>
            <p className="text-sm text-muted-foreground">
              SoulSync uses end-to-end encryption for all your sensitive data. You have full control over your information.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 border border-border rounded-lg">
            <div>
              <Label htmlFor="export-data" className="text-md font-medium text-card-foreground">Export Your Data</Label>
              <p className="text-sm text-muted-foreground">Download all your journal entries, AI analysis history, and app settings in a portable format.</p>
            </div>
            <Button onClick={handleExportData} variant="outline" className="border-primary text-primary hover:bg-primary/10">
              <Download className="mr-2 h-4 w-4" />
              Export Data
            </Button>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 border border-destructive/50 rounded-lg bg-destructive/5">
             <div>
              <Label htmlFor="delete-account" className="text-md font-medium text-destructive">Delete Your Account</Label>
              <p className="text-sm text-destructive/80">This action is permanent and will erase all your data from SoulSync.</p>
            </div>
            <Button onClick={handleDeleteAccount} variant="destructive" className="bg-destructive hover:bg-destructive/90 text-destructive-foreground">
              <Trash2 className="mr-2 h-4 w-4" />
              Delete Account
            </Button>
          </div>
          <div className="space-y-3 p-4 border border-border rounded-lg bg-background/30">
            <Label htmlFor="privacy-policy" className="text-md font-medium text-card-foreground">Privacy Policy & Data Usage</Label>
            <p className="text-sm text-muted-foreground">Understand how SoulSync protects your privacy and manages your data. Read our full policy for details.</p>
            <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary/10">
              <Link href="/privacy-policy">
                <FileText className="mr-2 h-4 w-4" />
                View Privacy Policy
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-card text-card-foreground shadow-lg transition-all duration-300 ease-in-out hover:shadow-xl hover:border-primary/30">
        <CardHeader>
          <CardTitle className="text-xl flex items-center">
            <Bell className="mr-2 h-5 w-5 text-primary" />
            Notifications
          </CardTitle>
          <CardDescription className="text-muted-foreground">Manage your notification preferences.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-4 border border-border rounded-lg bg-background/30">
            <div>
              <Label htmlFor="master-notifications" className="font-medium text-card-foreground text-base">Enable All Notifications</Label>
              <p className="text-sm text-muted-foreground">Toggle all app notifications on or off globally.</p>
            </div>
            <Switch id="master-notifications" defaultChecked className="data-[state=checked]:bg-primary" />
          </div>
          <Separator className="my-2" /> 
          <div className="flex items-center justify-between p-4 border border-border rounded-lg">
            <div>
              <Label htmlFor="intervention-suggestions" className="font-medium text-card-foreground text-base">Intervention Suggestions</Label>
              <p className="text-sm text-muted-foreground">Receive notifications for personalized coping strategies based on your journal entries and mood.</p>
            </div>
            <Switch id="intervention-suggestions" defaultChecked className="data-[state=checked]:bg-primary" />
          </div>
          <div className="flex items-center justify-between p-4 border border-border rounded-lg">
            <div>
              <Label htmlFor="group-activity" className="font-medium text-card-foreground text-base">Support Group Activity</Label>
              <p className="text-sm text-muted-foreground">Get notified about new messages or important updates in your joined support groups.</p>
            </div>
            <Switch id="group-activity" className="data-[state=checked]:bg-primary"/>
          </div>
           <div className="flex items-center justify-between p-4 border border-border rounded-lg">
            <div>
              <Label htmlFor="daily-checkin" className="font-medium text-card-foreground text-base">Daily Check-in Reminders</Label>
              <p className="text-sm text-muted-foreground">Receive a gentle reminder to log your mood or write a journal entry.</p>
            </div>
            <Switch id="daily-checkin" defaultChecked className="data-[state=checked]:bg-primary"/>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
