import { SeoGenerator } from "@/components/seo-generator";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function SeoToolPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-24 lg:py-32">
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center">
                <h1 className="text-4xl font-bold tracking-tight font-headline">AI SEO Tool</h1>
                <p className="mt-4 text-lg text-muted-foreground">Generate SEO-friendly titles and descriptions for your website in seconds.</p>
            </div>
            <SeoGenerator />
        </div>
    </div>
  );
}
