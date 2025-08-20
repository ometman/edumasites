import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { Eye, CheckCircle } from "lucide-react";

const templates = [
  {
    name: "Modern Boutique",
    category: "Fashion",
    imageUrl: "https://placehold.co/600x400.png",
    hint: "fashion boutique"
  },
  {
    name: "Corporate Consultant",
    category: "Business",
    imageUrl: "https://placehold.co/600x400.png",
    hint: "corporate business"
  },
  {
    name: "Artisan Bakery",
    category: "Food",
    imageUrl: "https://placehold.co/600x400.png",
    hint: "bakery interior"
  },
  {
    name: "Creative Portfolio",
    category: "Portfolio",
    imageUrl: "https://placehold.co/600x400.png",
    hint: "art portfolio"
  },
  {
    name: "Digital Agency",
    category: "Services",
    imageUrl: "https://placehold.co/600x400.png",
    hint: "tech agency"
  },
  {
    name: "Local Restaurant",
    category: "Food",
    imageUrl: "https://placehold.co/600x400.png",
    hint: "restaurant interior"
  },
];

export default function TemplatesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Choose a Template</h1>
        <p className="text-muted-foreground">Select a starting point for your new website.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {templates.map((template) => (
          <Card key={template.name} className="overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
            <CardHeader className="p-0">
              <Image
                src={template.imageUrl}
                alt={template.name}
                width={600}
                height={400}
                data-ai-hint={template.hint}
                className="w-full h-auto object-cover"
              />
            </CardHeader>
            <CardContent className="p-4">
                <Badge variant="secondary" className="mb-2">{template.category}</Badge>
                <h3 className="font-bold text-lg">{template.name}</h3>
            </CardContent>
            <CardFooter className="p-4 pt-0 flex justify-end gap-2">
              <Button variant="outline">
                <Eye className="mr-2 h-4 w-4" />
                Preview
              </Button>
              <Button>
                <CheckCircle className="mr-2 h-4 w-4" />
                Select
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
