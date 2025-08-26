"use client";

import { useCart } from "@/context/cart-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { CreditCard, Smartphone, ShoppingCart, Loader2 } from "lucide-react";
import Link from "next/link";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export default function CheckoutPage() {
  const { cartItems, getCartTotal, clearCart } = useCart();
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("creditCard");
  const [isProcessing, setIsProcessing] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handlePayment = () => {
    setIsProcessing(true);
    // Simulate payment processing
    setTimeout(() => {
      clearCart();
      setIsProcessing(false);
      router.push("/purchase/success");
    }, 2000);
  };

  if (!isClient) {
    return null; // Or a loading spinner
  }

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-24">
        <div className="flex flex-col items-center justify-center text-center space-y-4">
          <ShoppingCart className="h-16 w-16 text-muted-foreground" />
          <h1 className="text-3xl font-bold font-headline">Your Cart is Empty</h1>
          <p className="text-muted-foreground">You haven't added any templates to your cart yet.</p>
          <Button asChild>
            <Link href="/templates">Browse Templates</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-24">
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start">
        <div className="space-y-6">
          <h1 className="text-3xl font-bold font-headline">Order Summary</h1>
          <Card>
            <CardContent className="p-4 space-y-4">
              {cartItems.map((item) => (
                <div key={item.slug} className="flex items-center gap-4">
                  <Image src={item.imageUrl} alt={item.name} width={80} height={80} className="rounded-md object-cover" />
                  <div className="flex-1">
                    <p className="font-semibold">{item.name}</p>
                    <p className="text-sm text-muted-foreground">{item.category}</p>
                  </div>
                  <p className="font-semibold">GH₵ {item.price}</p>
                </div>
              ))}
              <Separator />
              <div className="flex justify-between items-center text-lg font-bold">
                <p>Total</p>
                <p>GH₵ {getCartTotal()}</p>
              </div>
            </CardContent>
          </Card>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Complete Your Purchase</CardTitle>
            <CardDescription>
              Fill in your details and choose a payment method to complete your order.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={isProcessing}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isProcessing}
              />
            </div>
            
            <div className="space-y-4">
              <Label>Payment Method</Label>
              <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="grid grid-cols-2 gap-4">
                <div>
                  <RadioGroupItem value="creditCard" id="creditCard" className="peer sr-only" disabled={isProcessing} />
                  <Label
                    htmlFor="creditCard"
                    className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                  >
                    <CreditCard className="mb-3 h-6 w-6" />
                    Credit Card
                  </Label>
                </div>
                <div>
                  <RadioGroupItem value="mobileMoney" id="mobileMoney" className="peer sr-only" disabled={isProcessing}/>
                  <Label
                    htmlFor="mobileMoney"
                    className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                  >
                    <Smartphone className="mb-3 h-6 w-6" />
                    Mobile Money
                  </Label>
                </div>
              </RadioGroup>
            </div>
            
            {paymentMethod === 'creditCard' && (
              <div className="space-y-4">
                 <div className="space-y-2">
                    <Label htmlFor="cardNumber">Card Number</Label>
                    <Input id="cardNumber" placeholder="0000 0000 0000 0000" disabled={isProcessing}/>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="expiry">Expiry</Label>
                        <Input id="expiry" placeholder="MM/YY" disabled={isProcessing}/>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="cvc">CVC</Label>
                        <Input id="cvc" placeholder="123" disabled={isProcessing}/>
                    </div>
                </div>
              </div>
            )}

            {paymentMethod === 'mobileMoney' && (
               <div className="space-y-2">
                  <Label htmlFor="momoNumber">Mobile Money Number</Label>
                  <Input id="momoNumber" placeholder="024 123 4567" disabled={isProcessing}/>
              </div>
            )}
            
            <Button
              className="w-full"
              onClick={handlePayment}
              disabled={!name || !email || cartItems.length === 0 || isProcessing}
            >
              {isProcessing ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <CreditCard className="mr-2 h-4 w-4" />}
              {isProcessing ? "Processing..." : `Pay GH₵ ${getCartTotal()}`}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
