"use client";

import { useActionState, useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";
import { generateSeoAction, type SeoGeneratorState } from "@/app/actions/generateSeo";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Copy, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const initialState: SeoGeneratorState = {
  result: undefined,
  error: undefined,
  fieldErrors: {},
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? "Generating..." : <> <Sparkles className="mr-2 h-4 w-4" /> Generate </>}
    </Button>
  );
}

export function SeoGenerator() {
  const [state, formAction] = useActionState(generateSeoAction, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.error) {
      toast({
        title: "Error",
        description: state.error,
        variant: "destructive",
      });
    }
    if (state.result) {
      toast({
        title: "Success!",
        description: "SEO metadata generated successfully.",
      });
      formRef.current?.reset();
    }
  }, [state, toast]);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({ title: "Copied to clipboard!" });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <Card>
        <CardHeader>
          <CardTitle>Generate SEO Metadata</CardTitle>
          <CardDescription>
            Provide some details about your business, and our AI will generate an SEO-friendly title and description for your website.
          </CardDescription>
        </CardHeader>
        <form ref={formRef} action={formAction}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="businessName">Business Name</Label>
              <Input id="businessName" name="businessName" placeholder="e.g., Adwoa's Fashion" required />
               {state.fieldErrors?.businessName && <p className="text-destructive text-sm">{state.fieldErrors.businessName[0]}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="businessDescription">Business Description</Label>
              <Textarea id="businessDescription" name="businessDescription" placeholder="e.g., We sell beautiful, handcrafted Ghanaian clothing and accessories." required />
               {state.fieldErrors?.businessDescription && <p className="text-destructive text-sm">{state.fieldErrors.businessDescription[0]}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="businessKeywords">Keywords (comma-separated)</Label>
              <Input id="businessKeywords" name="businessKeywords" placeholder="e.g., kente, fashion, accra, ghana" required />
               {state.fieldErrors?.businessKeywords && <p className="text-destructive text-sm">{state.fieldErrors.businessKeywords[0]}</p>}
            </div>
          </CardContent>
          <CardFooter>
            <SubmitButton />
          </CardFooter>
        </form>
      </Card>
      
      <div className="space-y-8">
        <Card className="bg-secondary">
          <CardHeader>
            <CardTitle>Generated Meta Title</CardTitle>
            <CardDescription>A concise title (under 60 characters) for search engine results.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="relative">
              <p className="pr-10 font-mono text-sm bg-background p-3 rounded-md min-h-12">
                {state.result?.metaTitle}
              </p>
              {state.result?.metaTitle && (
                <Button variant="ghost" size="icon" className="absolute top-2 right-2" onClick={() => handleCopy(state.result!.metaTitle)}>
                  <Copy className="h-4 w-4" />
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
        <Card className="bg-secondary">
          <CardHeader>
            <CardTitle>Generated Meta Description</CardTitle>
            <CardDescription>An engaging description (under 160 characters) to attract clicks.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="relative">
              <p className="pr-10 font-mono text-sm bg-background p-3 rounded-md min-h-24">
                {state.result?.metaDescription}
              </p>
              {state.result?.metaDescription && (
                 <Button variant="ghost" size="icon" className="absolute top-2 right-2" onClick={() => handleCopy(state.result!.metaDescription)}>
                  <Copy className="h-4 w-4" />
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
