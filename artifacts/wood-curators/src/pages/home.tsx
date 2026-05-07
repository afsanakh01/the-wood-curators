import React, { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trees, Wrench, Menu, X, ArrowRight, CheckCircle2, MapPin } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Hero background
import heroBg from "@assets/work_images/WhatsApp Image 2026-05-05 at 5.54.37 PM (2).jpeg";

// Import Gallery Images
import img0 from "@assets/work_images/WhatsApp Image 2026-05-05 at 5.54.37 PM.jpeg";
import img1 from "@assets/work_images/WhatsApp Image 2026-05-05 at 5.54.37 PM (1).jpeg";
import img2 from "@assets/work_images/WhatsApp Image 2026-05-05 at 5.54.37 PM (2).jpeg";
import img3 from "@assets/work_images/WhatsApp Image 2026-05-05 at 5.54.37 PM (3).jpeg";
import img4 from "@assets/work_images/WhatsApp Image 2026-05-05 at 5.54.37 PM (4).jpeg";
import img5 from "@assets/work_images/WhatsApp Image 2026-05-05 at 5.54.37 PM (5).jpeg";
import img6 from "@assets/work_images/WhatsApp Image 2026-05-05 at 5.54.37 PM (6).jpeg";
import img7 from "@assets/work_images/WhatsApp Image 2026-05-05 at 5.54.37 PM (7).jpeg";
import img8 from "@assets/work_images/WhatsApp Image 2026-05-05 at 5.54.37 PM (8).jpeg";

const galleryImages = [img0, img1, img2, img3, img4, img5, img6, img7, img8];

export default function Home() {
  const { toast } = useToast();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent",
      description: "Thank you for reaching out. We will get back to you shortly.",
    });
  };

  return (
    <div className="flex flex-col min-h-screen font-sans bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      
      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full bg-[#1a1208]">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="font-serif text-xl font-semibold tracking-tight text-[#c8922a]">The Wood Curators</span>
          </Link>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-sm font-medium text-white/80 hover:text-white transition-colors tracking-wider">ABOUT</a>
            <a href="#products" className="text-sm font-medium text-white/80 hover:text-white transition-colors tracking-wider">PRODUCTS</a>
            <a href="#services" className="text-sm font-medium text-white/80 hover:text-white transition-colors tracking-wider">SERVICES</a>
            <a href="#why-us" className="text-sm font-medium text-white/80 hover:text-white transition-colors tracking-wider">WHY US</a>
            <a href="#gallery" className="text-sm font-medium text-white/80 hover:text-white transition-colors tracking-wider">GALLERY</a>
            <a href="#contact" className="hidden lg:inline-flex">
              <button className="ml-2 px-5 py-2 bg-[#c8922a] text-white text-sm font-semibold tracking-widest rounded hover:bg-[#b07d20] transition-colors">CONTACT</button>
            </a>
          </div>

          <button className="md:hidden p-2 text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
        
        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-white/10 bg-[#1a1208] p-4 flex flex-col gap-4">
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="text-sm font-medium text-white/80 tracking-wider">ABOUT</a>
            <a href="#products" onClick={() => setMobileMenuOpen(false)} className="text-sm font-medium text-white/80 tracking-wider">PRODUCTS</a>
            <a href="#services" onClick={() => setMobileMenuOpen(false)} className="text-sm font-medium text-white/80 tracking-wider">SERVICES</a>
            <a href="#why-us" onClick={() => setMobileMenuOpen(false)} className="text-sm font-medium text-white/80 tracking-wider">WHY US</a>
            <a href="#gallery" onClick={() => setMobileMenuOpen(false)} className="text-sm font-medium text-white/80 tracking-wider">GALLERY</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)}>
              <button className="w-full mt-2 px-5 py-2 bg-[#c8922a] text-white text-sm font-semibold tracking-widest rounded">CONTACT</button>
            </a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background image — use <img> for precise object-position control */}
        <img
          src={heroBg}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: "50% 35%" }}
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 container mx-auto px-4 text-center max-w-4xl">
          <div className="flex items-center justify-center gap-3 mb-8">
            <span className="border border-white/30 text-white/90 px-4 py-1.5 text-xs tracking-widest rounded-full backdrop-blur-sm">
              🪴 PLANTER BOXES
            </span>
            <span className="border border-white/30 text-white/90 px-4 py-1.5 text-xs tracking-widest rounded-full backdrop-blur-sm">
              🔧 HANDYMAN SERVICES
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-serif font-medium tracking-tight text-white mb-6 leading-tight">
            Crafted from Nature.<br/> Built to Last.
          </h1>
          
          <p className="text-lg md:text-xl text-white/75 mb-10 max-w-2xl mx-auto">
            Premium handcrafted wooden planter boxes and quality handyman services, made with care in New Zealand.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#products">
              <button className="px-8 py-3 bg-[#c8922a] text-white text-sm font-semibold tracking-widest hover:bg-[#b07d20] transition-colors">
                SHOP NOW
              </button>
            </a>
            <a href="#about">
              <button className="px-8 py-3 border border-white/50 text-white text-sm font-semibold tracking-widest hover:bg-white/10 transition-colors">
                OUR STORY
              </button>
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-serif font-medium mb-6">Honest Work, Beautiful Timber</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              We are a passionate New Zealand business dedicated to the craft of woodworking. What started as a love for shaping raw timber has grown into The Wood Curators. We believe in building things that stand the test of time, bringing the warmth of natural wood into homes and gardens across the country.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Every planter box we create is handcrafted with precision, and every handyman job we undertake is done with the same meticulous attention to detail. We don't just build; we curate wood to its finest form.
            </p>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-medium mb-4">Our Planter Boxes</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Thoughtfully designed and robustly built for any space.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              { name: "Standard Square", desc: "Perfect for statement trees or corner spaces." },
              { name: "Long Rectangular", desc: "Ideal for bordering patios or separating outdoor areas." },
              { name: "Privacy Screen Planter", desc: "Built-in trellis for climbing plants and added seclusion." },
              { name: "Raised Garden Beds", desc: "Ergonomic height for vegetable and herb gardening." },
              { name: "Tall Planters with Shelf", desc: "Elevated design with convenient storage underneath." },
              { name: "Custom Builds", desc: "Tailored dimensions to perfectly fit your unique space." }
            ].map((product, i) => (
              <Card key={i} className="bg-card border-border/50 hover:border-primary/30 transition-colors">
                <CardContent className="p-8 text-center">
                  <Trees className="h-10 w-10 text-primary mx-auto mb-4" strokeWidth={1.5} />
                  <h3 className="text-xl font-serif font-medium mb-2">{product.name}</h3>
                  <p className="text-sm text-muted-foreground">{product.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-secondary text-secondary-foreground">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16 max-w-6xl mx-auto">
            <div className="flex-1">
              <h2 className="text-3xl md:text-4xl font-serif font-medium mb-6">Quality Handyman Services</h2>
              <p className="text-secondary-foreground/80 text-lg mb-8 leading-relaxed">
                Beyond crafting planters, we offer a range of reliable handyman services. From minor repairs to custom woodworking projects, we bring the same level of care and professionalism to every job.
              </p>
              <ul className="space-y-4">
                {["General Home Repairs", "Custom Woodworking & Shelving", "Outdoor Decking Maintenance", "Fence Repairs & Installations"].map((service, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="text-primary h-6 w-6 shrink-0" />
                    <span className="text-lg font-medium">{service}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-10">
                <a href="#contact">
                  <Button variant="outline" className="h-12 px-8 border-secondary-foreground/20 text-secondary-foreground hover:bg-secondary-foreground hover:text-secondary">
                    Request a Quote
                  </Button>
                </a>
              </div>
            </div>
            <div className="flex-1 w-full relative">
              <div className="aspect-square bg-secondary-foreground/5 rounded-2xl border border-secondary-foreground/10 flex items-center justify-center p-12">
                <Wrench className="w-32 h-32 text-secondary-foreground/20" strokeWidth={1} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-medium mb-4">Our Work</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">A selection of our handcrafted pieces in their natural habitats.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-7xl mx-auto">
            {galleryImages.map((src, index) => (
              <div key={index} className="overflow-hidden rounded-xl border border-border/50 group relative">
                <div className="aspect-[4/3] w-full relative">
                  <img 
                    src={src} 
                    alt={`Planter box project ${index + 1}`} 
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section id="why-us" className="py-24 bg-card">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-serif font-medium text-center mb-16">Why Choose Us?</h2>
          <div className="grid md:grid-cols-3 gap-10">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <MapPin className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-serif font-medium mb-3">NZ Made</h3>
              <p className="text-muted-foreground">Proudly handcrafted right here in New Zealand, supporting local business and community.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <Trees className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-serif font-medium mb-3">Quality Timber</h3>
              <p className="text-muted-foreground">We source premium, durable wood ensuring your planters withstand the elements.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <Wrench className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-serif font-medium mb-3">Custom Fit</h3>
              <p className="text-muted-foreground">Need specific dimensions? We tailor our builds to perfectly suit your garden or patio.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-card rounded-3xl p-8 md:p-12 shadow-sm border border-border">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-serif font-medium mb-4">Get in Touch</h2>
              <p className="text-muted-foreground">Ready to start a project? Send us a message and we'll get back to you.</p>
            </div>

            <form onSubmit={handleContactSubmit} className="space-y-6 max-w-xl mx-auto">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" required placeholder="John Doe" className="bg-background" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" required placeholder="john@example.com" className="bg-background" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea 
                  id="message" 
                  required 
                  placeholder="Tell us about your project or inquiry..." 
                  className="min-h-[120px] bg-background"
                />
              </div>
              <Button type="submit" size="lg" className="w-full text-base h-12">
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-12">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <span className="font-serif text-2xl font-semibold text-primary block mb-2">The Wood Curators</span>
            <p className="text-background/60 text-sm">Crafted with care in New Zealand.</p>
          </div>
          <div className="flex gap-6 text-sm text-background/80">
            <a href="#about" className="hover:text-primary transition-colors">About</a>
            <a href="#products" className="hover:text-primary transition-colors">Products</a>
            <a href="#gallery" className="hover:text-primary transition-colors">Gallery</a>
            <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
          </div>
          <div className="text-sm text-background/40">
            &copy; {new Date().getFullYear()} The Wood Curators. All rights reserved.
          </div>
        </div>
      </footer>

    </div>
  );
}
