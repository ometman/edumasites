import { SeoGenerator } from "@/components/seo-generator";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Paintbrush, Sparkles } from "lucide-react";
import Image from "next/image";

export default function DashboardPage() {
  return (
    <Tabs defaultValue="editor">
      <div className="flex items-center justify-between">
        <TabsList>
          <TabsTrigger value="editor">
            <Paintbrush className="mr-2 h-4 w-4" />
            Visual Editor
          </TabsTrigger>
          <TabsTrigger value="seo">
            <Sparkles className="mr-2 h-4 w-4" />
            Automated SEO
          </TabsTrigger>
        </TabsList>
      </div>

      <TabsContent value="editor" className="mt-6">
        <Card>
          <CardHeader>
            <CardTitle>Website Preview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-secondary rounded-lg p-4 h-[60vh] overflow-y-auto">
              <div className="bg-background rounded-lg shadow-md max-w-4xl mx-auto">
                {/* Mock Header */}
                <header className="p-4 border-b flex justify-between items-center">
                  <h1 className="font-bold text-lg">My Awesome Business</h1>
                  <nav className="flex gap-4 text-sm">
                    <span>Home</span>
                    <span>About</span>
                    <span>Contact</span>
                  </nav>
                </header>
                {/* Mock Hero */}
                <section className="p-8 text-center bg-muted">
                  <h2 className="text-3xl font-bold mb-2 font-headline">Welcome to our Site!</h2>
                  <p className="text-muted-foreground mb-4">We offer the best services in town.</p>
                  <Button>Get in Touch</Button>
                </section>
                {/* Mock Content */}
                <section className="p-8 grid md:grid-cols-2 gap-8 items-center">
                   <Image 
                     src="https://placehold.co/600x400.png" 
                     width={600} 
                     height={400} 
                     alt="placeholder"
                     data-ai-hint="business service"
                     className="rounded-lg"
                    />
                  <div>
                    <h3 className="text-2xl font-bold mb-2 font-headline">About Us</h3>
                    <p className="text-muted-foreground">We are a passionate team dedicated to providing high-quality products and services. Our mission is to solve problems and bring joy to our customers.</p>
                  </div>
                </section>
              </div>
            </div>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="seo" className="mt-6">
        <SeoGenerator />
      </TabsContent>
    </Tabs>
  );
}
