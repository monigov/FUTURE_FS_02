import { useParams, useLocation } from 'wouter';
import { CheckCircle2, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Header from '@/components/Header';
import { useState } from 'react';

export default function Confirmation() {
  const { orderId } = useParams<{ orderId: string }>();
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="min-h-screen bg-background">
      <Header
        onCartClick={() => {}}
        onSearch={setSearchQuery}
        searchQuery={searchQuery}
      />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-accent/10 mb-4">
            <CheckCircle2 className="w-10 h-10 text-accent" />
          </div>
          <h1 className="text-4xl font-bold mb-2">Order Confirmed!</h1>
          <p className="text-xl text-muted-foreground">
            Thank you for your purchase
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="w-5 h-5" />
              Order Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between py-3 border-b">
              <span className="text-muted-foreground">Order Number</span>
              <span className="font-semibold" data-testid="text-order-id">
                #{orderId}
              </span>
            </div>
            <div className="flex justify-between py-3 border-b">
              <span className="text-muted-foreground">Order Date</span>
              <span className="font-medium">
                {new Date().toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </span>
            </div>
            <div className="flex justify-between py-3 border-b">
              <span className="text-muted-foreground">Status</span>
              <span className="font-medium text-accent">Processing</span>
            </div>
            <div className="flex justify-between py-3">
              <span className="text-muted-foreground">Estimated Delivery</span>
              <span className="font-medium">
                {new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', {
                  month: 'long',
                  day: 'numeric',
                })}
              </span>
            </div>

            <div className="pt-6 space-y-3">
              <p className="text-sm text-muted-foreground text-center">
                A confirmation email has been sent to your email address.
              </p>
              <div className="flex gap-4">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setLocation('/')}
                  data-testid="button-continue-shopping"
                >
                  Continue Shopping
                </Button>
                <Button
                  className="flex-1"
                  onClick={() => setLocation('/')}
                  data-testid="button-view-orders"
                >
                  View All Products
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
