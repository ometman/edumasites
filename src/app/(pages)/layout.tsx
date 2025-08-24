import { Button } from '@/components/ui/button';
import { Wind } from 'lucide-react';
import Link from 'next/link';

export default function PagesLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div className="flex flex-col min-h-screen">
            <header className="container mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between border-b">
                <Link href="/" className="flex items-center gap-2" prefetch={false}>
                    <Wind className="h-6 w-6 text-primary" />
                    <span className="font-bold text-lg">Obroni Sites</span>
                </Link>
                <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
                    <Link href="/#features" className="hover:text-primary transition-all duration-300" prefetch={false}>Features</Link>
                    <Link href="/templates" className="hover:text-primary transition-all duration-300" prefetch={false}>Templates</Link>
                    <Link href="/seo-tool" className="hover:text-primary transition-all duration-300" prefetch={false}>SEO Tool</Link>
                    <Link href="/#testimonials" className="hover:text-primary transition-all duration-300" prefetch={false}>Testimonials</Link>
                    <Link href="/#pricing" className="hover:text-primary transition-all duration-300" prefetch={false}>Pricing</Link>
                    <Link href="/contact" className="hover:text-primary transition-all duration-300" prefetch={false}>Contact</Link>
                </nav>
                <div className="flex items-center gap-4">
                    <Button asChild className="transition-transform duration-300 hover:scale-105">
                        <Link href="/templates">Get Started</Link>
                    </Button>
                </div>
            </header>
            <main className="flex-1">
                {children}
            </main>
            <footer className="bg-background p-6 md:py-12 w-full border-t">
                <div className="container max-w-7xl grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 text-sm">
                    <div className="grid gap-1">
                        <h3 className="font-semibold">Company</h3>
                        <Link href="#" prefetch={false} className="hover:text-primary transition-all duration-300">About Us</Link>
                        <Link href="#" prefetch={false} className="hover:text-primary transition-all duration-300">Our Team</Link>
                        <Link href="/contact" prefetch={false} className="hover:text-primary transition-all duration-300">Contact</Link>
                    </div>
                    <div className="grid gap-1">
                        <h3 className="font-semibold">Product</h3>
                        <Link href="/#features" prefetch={false} className="hover:text-primary transition-all duration-300">Features</Link>
                        <Link href="/templates" prefetch={false} className="hover:text-primary transition-all duration-300">Templates</Link>
                        <Link href="/#pricing" prefetch={false} className="hover:text-primary transition-all duration-300">Pricing</Link>
                    </div>
                    <div className="grid gap-1">
                        <h3 className="font-semibold">Resources</h3>
                        <Link href="#" prefetch={false} className="hover:text-primary transition-all duration-300">Blog</Link>
                        <Link href="/seo-tool" prefetch={false} className="hover:text-primary transition-all duration-300">SEO Tool</Link>
                        <Link href="#" prefetch={false} className="hover:text-primary transition-all duration-300">Community</Link>
                    </div>
                    <div className="grid gap-1">
                        <h3 className="font-semibold">Legal</h3>
                        <Link href="#" prefetch={false} className="hover:text-primary transition-all duration-300">Terms of Service</Link>
                        <Link href="#" prefetch={false} className="hover:text-primary transition-all duration-300">Privacy Policy</Link>
                    </div>
                    <div className="grid gap-1">
                        <h3 className="font-semibold">Connect</h3>
                        <Link href="#" prefetch={false} className="hover:text-primary transition-all duration-300">Facebook</Link>
                        <Link href="#" prefetch={false} className="hover:text-primary transition-all duration-300">Instagram</Link>
                        <Link href="#" prefetch={false} className="hover:text-primary transition-all duration-300">Twitter</Link>
                    </div>
                </div>
            </footer>
        </div>
    );
}
