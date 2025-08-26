import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";
import Link from "next/link";

export default function PurchaseSuccessPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-24 lg:py-32">
      <div className="max-w-2xl mx-auto">
        <Card className="text-center">
          <CardHeader className="items-center">
            <CheckCircle className="h-16 w-16 text-green-500 mb-4" />
            <CardTitle className="text-3xl font-bold font-headline">Payment Successful!</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground text-lg">
              Thank you for your purchase.
            </p>
            <p>
              Your website template(s) have been processed. You will receive an email shortly with download links and instructions on how to get started.
            </p>
            <p className="text-sm text-muted-foreground">
              If you have any questions, please don't hesitate to <Link href="/contact" className="underline text-primary">contact us</Link>.
            </p>
            <Button asChild className="mt-6">
              <Link href="/templates">Continue Browsing</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
