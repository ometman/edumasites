import { templates } from "@/lib/templates";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { PurchaseForm } from "@/components/purchase-form";

export default function PurchasePage({ params }: { params: { slug: string } }) {
  const template = templates.find((t) => t.slug === params.slug);

  if (!template) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-24">
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start">
        <div className="space-y-4">
          <Image
            src={template.imageUrl}
            alt={template.name}
            width={600}
            height={400}
            data-ai-hint={template.hint}
            className="w-full h-auto object-cover rounded-lg shadow-lg"
          />
          <h1 className="text-3xl font-bold font-headline">{template.name}</h1>
          <p className="text-lg text-muted-foreground">{template.category}</p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Complete Your Purchase</CardTitle>
            <CardDescription>Fill in your details to begin the purchase process.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
             <div className="flex justify-between items-baseline">
                <p className="text-lg font-semibold">Template Price:</p>
                <p className="text-2xl font-bold font-headline">GH₵ {template.price}</p>
            </div>
            <PurchaseForm template={template} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
