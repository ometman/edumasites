"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { CreditCard } from "lucide-react";
import type { templates } from "@/lib/templates";

type Template = (typeof templates)[0];

export function PurchaseForm({ template }: { template: Template }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handlePurchase = () => {
    const message = `Hello, I would like to purchase the "${template.name}" template. My name is ${name} and my email is ${email}. Please provide me with the payment details and next steps.`;
    router.push(
      `/contact?template=${encodeURIComponent(
        template.name
      )}&message=${encodeURIComponent(message)}`
    );
  };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">Full Name</Label>
        <Input
          id="name"
          placeholder="Enter your full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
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
        />
      </div>
      <Button
        className="w-full"
        onClick={handlePurchase}
        disabled={!name || !email}
      >
        <CreditCard className="mr-2 h-4 w-4" />
        Proceed to Purchase Inquiry
      </Button>
    </div>
  );
}
