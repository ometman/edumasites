import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, LayoutTemplate, LifeBuoy } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Welcome Back!</h1>
        <p className="text-muted-foreground">Here's a quick overview of your account.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>My Website</CardTitle>
            <CardDescription>Status: <span className="text-green-500 font-medium">Live</span></CardDescription>
          </CardHeader>
          <CardContent>
            <p className="mb-4">Your website is online and ready to attract visitors.</p>
            <Button variant="outline" asChild>
              <a href="#" target="_blank" rel="noopener noreferrer">
                View My Site <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-secondary">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <LayoutTemplate className="h-5 w-5 text-primary"/>
              Explore Templates
            </CardTitle>
             <CardDescription>Find a new look for your brand.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="mb-4">Browse our collection of professionally designed templates.</p>
            <Button asChild>
              <Link href="/dashboard/templates">
                Browse Templates
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <LifeBuoy className="h-5 w-5 text-primary" />
              Need Help?
            </CardTitle>
             <CardDescription>Our support team is here for you.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="mb-4">Have questions or need assistance with your site? Reach out to us.</p>
            <Button variant="outline" asChild>
              <Link href="/dashboard/support">
                Contact Support
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
