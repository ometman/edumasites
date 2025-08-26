import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { Eye, CheckCircle } from "lucide-react";
import Link from "next/link";

const templates = [
  {
    name: "Modern Portfolio",
    category: "Portfolio",
    imageUrl: "https://picsum.photos/600/400?random=1",
    hint: "minimalist portfolio"
  },
  {
    name: "Elegant Photography",
    category: "Photography",
    imageUrl: "https://picsum.photos/600/400?random=2",
    hint: "photography website"
  },
  {
    name: "Creative Studio",
    category: "Agency",
    imageUrl: "https://picsum.photos/600/400?random=3",
    hint: "design agency"
  },
  {
    name: "Artisan Showcase",
    category: "Portfolio",
    imageUrl: "https://picsum.photos/600/400?random=4",
    hint: "art portfolio"
  },
  {
    name: "Designer's Folio",
    category: "Portfolio",
    imageUrl: "https://picsum.photos/600/400?random=5",
    hint: "graphic design"
  },
  {
    name: "Filmmaker's Reel",
    category: "Videography",
    imageUrl: "https://picsum.photos/600/400?random=6",
    hint: "film portfolio"
  },
];

export default function TemplatesPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-24 lg:py-32">
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center">
                <h1 className="text-4xl font-bold tracking-tight font-headline">Website Templates</h1>
                <p className="mt-4 text-lg text-muted-foreground">Choose a professionally designed starting point for your website.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {templates.map((template) => (
                <Card key={template.name} className="overflow-hidden transition-all duration-300 hover:shadow-xl group">
                    <CardHeader className="p-0 relative">
                    <Image
                        src={template.imageUrl}
                        alt={template.name}
                        width={600}
                        height={400}
                        data-ai-hint={template.hint}
                        className="w-full h-auto object-cover"
                    />
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
                        <Button asChild variant="secondary">
                            <Link href={template.imageUrl} target="_blank" rel="noopener noreferrer">
                                <Eye className="mr-2 h-4 w-4" />
                                Preview
                            </Link>
                        </Button>
                        <Button asChild>
                             <Link href={`/contact?template=${encodeURIComponent(template.name)}`}>
                                <CheckCircle className="mr-2 h-4 w-4" />
                                Select
                            </Link>
                        </Button>
                    </div>
                    </CardHeader>
                    <CardContent className="p-4">
                        <div className="flex justify-between items-center">
                            <h3 className="font-bold text-lg">{template.name}</h3>
                            <Badge variant="outline">{template.category}</Badge>
                        </div>
                    </CardContent>
                </Card>
                ))}
            </div>
        </div>
    </div>
  );
}
