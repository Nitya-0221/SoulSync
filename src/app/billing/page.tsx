
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { CreditCard, Package, Wallet, History, Download, PlusCircle, FileSearch } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const mockInvoices = [
  { id: 'INV-2024-003', date: '2024-07-01', description: 'Monthly Subscription', amount: '$9.99', status: 'Paid' },
  { id: 'INV-2024-002', date: '2024-06-01', description: 'Monthly Subscription', amount: '$9.99', status: 'Paid' },
  { id: 'INV-2024-001', date: '2024-05-01', description: 'Monthly Subscription', amount: '$9.99', status: 'Paid' },
];
// const mockInvoices = []; // To test empty state

export default function BillingPage() {
  const { toast } = useToast();

  const handleManagePlan = () => {
    toast({ title: "Redirecting to Plan Management", description: "This would typically take you to a plan management page." });
  };

  const handleAddPaymentMethod = () => {
    toast({ title: "Add Payment Method", description: "This would open a modal or form to add a new payment method." });
  };
  
  const handleDownloadInvoice = (invoiceId: string) => {
    toast({ title: "Downloading Invoice", description: `Invoice ${invoiceId} download initiated.` });
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-3">
        <CreditCard className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-headline font-semibold text-foreground">Billing & Subscriptions</h1>
      </div>

      <Card className="bg-card text-card-foreground shadow-lg transition-all duration-300 ease-in-out hover:shadow-xl hover:border-primary/30">
        <CardHeader>
          <CardTitle className="text-xl flex items-center">
            <Package className="mr-2 h-5 w-5 text-primary" />
            Current Subscription
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            Overview of your current SoulSync plan.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p className="text-lg font-semibold text-primary">SoulSync Premium</p>
            <p className="text-card-foreground/90">$9.99 / month</p>
          </div>
          <p className="text-sm text-muted-foreground">
            Your plan renews on August 15, 2024.
          </p>
          <Button onClick={handleManagePlan} className="bg-primary hover:bg-primary/90 text-primary-foreground">
            Manage Plan
          </Button>
        </CardContent>
      </Card>

      <Card className="bg-card text-card-foreground shadow-lg transition-all duration-300 ease-in-out hover:shadow-xl hover:border-primary/30">
        <CardHeader>
          <CardTitle className="text-xl flex items-center">
            <Wallet className="mr-2 h-5 w-5 text-primary" />
            Payment Methods
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            Manage your saved payment methods.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="p-4 border border-border rounded-md flex justify-between items-center bg-background/30">
            <div>
              <p className="font-medium text-card-foreground">Visa **** **** **** 1234</p>
              <p className="text-sm text-muted-foreground">Expires 12/2026</p>
            </div>
            <Button variant="ghost" size="sm" className="text-destructive hover:bg-destructive/10">Remove</Button>
          </div>
          <Button onClick={handleAddPaymentMethod} variant="outline" className="border-primary text-primary hover:bg-primary/10">
            <PlusCircle className="mr-2 h-4 w-4" />
            Add New Payment Method
          </Button>
        </CardContent>
      </Card>

      <Card className="bg-card text-card-foreground shadow-lg transition-all duration-300 ease-in-out hover:shadow-xl hover:border-primary/30">
        <CardHeader>
          <CardTitle className="text-xl flex items-center">
            <History className="mr-2 h-5 w-5 text-primary" />
            Billing History
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            View your past invoices and payments.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {mockInvoices.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-card-foreground/90">Invoice ID</TableHead>
                  <TableHead className="text-card-foreground/90">Date</TableHead>
                  <TableHead className="text-card-foreground/90">Description</TableHead>
                  <TableHead className="text-card-foreground/90">Amount</TableHead>
                  <TableHead className="text-card-foreground/90">Status</TableHead>
                  <TableHead className="text-right text-card-foreground/90">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockInvoices.map((invoice) => (
                  <TableRow key={invoice.id}>
                    <TableCell className="font-medium text-card-foreground">{invoice.id}</TableCell>
                    <TableCell className="text-muted-foreground">{invoice.date}</TableCell>
                    <TableCell className="text-muted-foreground">{invoice.description}</TableCell>
                    <TableCell className="text-muted-foreground">{invoice.amount}</TableCell>
                    <TableCell>
                      <Badge 
                        variant={invoice.status === 'Paid' ? 'default' : 'secondary'} 
                        className={invoice.status === 'Paid' ? 'bg-green-600 hover:bg-green-600/90 text-white dark:bg-green-500 dark:hover:bg-green-500/90 dark:text-black' : ''}
                      >
                        {invoice.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="outline" size="sm" onClick={() => handleDownloadInvoice(invoice.id)} className="border-primary text-primary hover:bg-primary/10">
                        <Download className="mr-2 h-3 w-3" />
                        Invoice
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="text-center py-10 text-muted-foreground flex flex-col items-center justify-center space-y-2">
              <FileSearch className="h-12 w-12 text-muted-foreground/70" />
              <p className="text-lg font-medium">No billing history found.</p>
              <p className="text-sm">Your invoices will appear here once you have them.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
