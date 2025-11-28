import { Button } from "@/components/ui/button";
import { Heart, Users, BookOpen, Stethoscope, ArrowRight } from "lucide-react";

/**
 * DESIGN PHILOSOPHY: Warm Community Connection
 * - Warm terracotta (#B85C38), warm beige (#D4A574), soft teal (#6BA89F)
 * - Organic curved layouts, circular image frames, gentle interactions
 * - Emphasis on human stories and community connection
 * - Typography: Montserrat (headlines), Lato (body)
 */

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <img src="/logo.png" alt="Obitech Projects and Breakthrough" className="h-12 w-12" />
            <div>
              <h1 className="text-lg font-bold text-primary">OBITECH</h1>
              <p className="text-xs text-accent">Projects & Breakthrough</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-foreground hover:text-primary transition-colors">About</a>
            <a href="#impact" className="text-foreground hover:text-primary transition-colors">Our Impact</a>
            <a href="#mission" className="text-foreground hover:text-primary transition-colors">Mission</a>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">Get Involved</Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-secondary/30 to-background pt-12 pb-20">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6">
              <div className="space-y-3">
                <h1 className="text-4xl md:text-5xl font-bold text-primary leading-tight">
                  Transforming Lives in Zimbabwe
                </h1>
                <p className="text-lg text-foreground/80 leading-relaxed">
                  Obitech Projects and Breakthrough is dedicated to empowering communities across Zimbabwe with essential resources, education, healthcare, and opportunities for sustainable growth.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-base flex items-center gap-2">
                  Join Our Mission <ArrowRight className="w-4 h-4" />
                </Button>
                <Button variant="outline" className="border-primary text-primary hover:bg-primary/10 px-8 py-6 text-base">
                  Learn More
                </Button>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative">
              <div className="rounded-full overflow-hidden shadow-lg border-8 border-secondary/50">
                <img 
                  src="/hero-banner.jpg" 
                  alt="Community gathering" 
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative accent */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent/20 rounded-full blur-2xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className="relative order-2 md:order-1">
              <div className="rounded-3xl overflow-hidden shadow-lg">
                <img 
                  src="/aid-1.jpg" 
                  alt="Community support" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-primary/10 rounded-full blur-xl"></div>
            </div>

            {/* Content */}
            <div className="space-y-6 order-1 md:order-2">
              <div>
                <p className="text-accent font-semibold text-sm uppercase tracking-wide">About Us</p>
                <h2 className="text-3xl md:text-4xl font-bold text-primary mt-2">
                  Who We Are
                </h2>
              </div>
              <p className="text-foreground/80 leading-relaxed text-lg">
                Obitech Projects and Breakthrough is a compassionate non-governmental organization committed to alleviating poverty and improving the quality of life for vulnerable communities across Zimbabwe. We believe that every individual deserves access to basic necessities, quality education, and healthcare.
              </p>
              <p className="text-foreground/80 leading-relaxed text-lg">
                Since our inception, we have been working tirelessly to provide food security, educational support, medical assistance, and livelihood opportunities to thousands of families in need. Our holistic approach addresses immediate needs while building long-term sustainable solutions.
              </p>
              <div className="pt-4">
                <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  Read Our Full Story
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section id="mission" className="py-20 bg-gradient-to-b from-secondary/20 to-background">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary">Our Mission & Vision</h2>
            <div className="w-16 h-1 bg-accent rounded-full mx-auto mt-4"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Mission */}
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <Heart className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-4">Our Mission</h3>
              <p className="text-foreground/80 leading-relaxed">
                To empower and uplift vulnerable communities in Zimbabwe by providing comprehensive support including food assistance, quality education, healthcare services, and sustainable livelihood programs that foster dignity, hope, and lasting positive change.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mb-6">
                <Users className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-2xl font-bold text-accent mb-4">Our Vision</h3>
              <p className="text-foreground/80 leading-relaxed">
                A Zimbabwe where every individual, regardless of their circumstances, has access to basic necessities, quality education, and healthcare. We envision thriving communities built on mutual support, sustainable development, and shared prosperity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Areas Section */}
      <section id="impact" className="py-20 bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary">Our Areas of Impact</h2>
            <p className="text-foreground/70 mt-4 text-lg">Comprehensive support across multiple dimensions of community wellbeing</p>
            <div className="w-16 h-1 bg-accent rounded-full mx-auto mt-4"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Education */}
            <div className="group">
              <div className="relative overflow-hidden rounded-2xl mb-6 h-64 shadow-md hover:shadow-lg transition-shadow">
                <img 
                  src="/impact-education.jpg" 
                  alt="Education support" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <BookOpen className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-primary">Education</h3>
                </div>
                <p className="text-foreground/80 leading-relaxed">
                  Providing school supplies, scholarships, and learning support to children in underserved communities, ensuring access to quality education.
                </p>
              </div>
            </div>

            {/* Healthcare */}
            <div className="group">
              <div className="relative overflow-hidden rounded-2xl mb-6 h-64 shadow-md hover:shadow-lg transition-shadow">
                <img 
                  src="/impact-health.jpg" 
                  alt="Healthcare support" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                    <Stethoscope className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="text-xl font-bold text-accent">Healthcare</h3>
                </div>
                <p className="text-foreground/80 leading-relaxed">
                  Facilitating access to medical services, health education, and preventive care programs for vulnerable populations.
                </p>
              </div>
            </div>

            {/* Community Support */}
            <div className="group">
              <div className="relative overflow-hidden rounded-2xl mb-6 h-64 shadow-md hover:shadow-lg transition-shadow">
                <img 
                  src="/aid-3.jpg" 
                  alt="Community support" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Users className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-primary">Community Support</h3>
                </div>
                <p className="text-foreground/80 leading-relaxed">
                  Distributing food assistance, livelihood support, and emergency relief to families facing hardship.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 bg-gradient-to-r from-primary/10 to-accent/10">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">50K+</div>
              <p className="text-foreground/80 font-semibold">Lives Impacted</p>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-accent mb-2">200+</div>
              <p className="text-foreground/80 font-semibold">Communities Served</p>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">15+</div>
              <p className="text-foreground/80 font-semibold">Years of Service</p>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-accent mb-2">1000+</div>
              <p className="text-foreground/80 font-semibold">Active Volunteers</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="bg-gradient-to-r from-primary to-accent rounded-3xl p-12 md:p-16 text-center text-white shadow-lg">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Make a Difference Today</h2>
            <p className="text-lg mb-8 opacity-95 max-w-2xl mx-auto">
              Join us in our mission to transform lives and build stronger communities across Zimbabwe. Your support can provide food, education, and healthcare to families in need.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-white text-primary hover:bg-secondary px-8 py-6 text-base font-semibold">
                Donate Now
              </Button>
              <Button variant="outline" className="border-white text-white hover:bg-white/10 px-8 py-6 text-base font-semibold">
                Become a Volunteer
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-white py-12">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <img src="/logo.png" alt="Obitech" className="h-10 w-10" />
                <div>
                  <h4 className="font-bold">OBITECH</h4>
                  <p className="text-xs text-gray-400">Projects & Breakthrough</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm">Empowering communities across Zimbabwe.</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#impact" className="hover:text-white transition-colors">Our Impact</a></li>
                <li><a href="#mission" className="hover:text-white transition-colors">Mission</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Get Involved</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Donate</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Volunteer</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Partner With Us</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Email: info@obitech.org</li>
                <li>Phone: +263 123 456 789</li>
                <li>Zimbabwe</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; 2025 Obitech Projects and Breakthrough. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
