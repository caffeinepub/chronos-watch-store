import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import {
  Clock,
  Facebook,
  Instagram,
  Loader2,
  Mail,
  MapPin,
  Menu,
  Phone,
  Shield,
  ShoppingCart,
  Truck,
  Twitter,
  Watch,
  X,
} from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { useActor } from "./hooks/useActor";

type CartItem = { id: number; name: string; price: number; quantity: number };

const PRODUCTS = [
  {
    id: 0,
    name: "Classic Gold",
    category: "CLASSIC",
    price: 2400,
    description:
      "Timeless elegance in 18k gold-plated case with sapphire crystal",
    image: "/assets/generated/watch-classic-gold.dim_400x400.jpg",
  },
  {
    id: 1,
    name: "Sport Chrono",
    category: "SPORT",
    price: 890,
    description: "Precision chronograph built for performance and endurance",
    image: "/assets/generated/watch-sport-chrono.dim_400x400.jpg",
  },
  {
    id: 2,
    name: "Modern Silver",
    category: "CLASSIC",
    price: 1200,
    description:
      "Minimalist design with brushed stainless steel and clean dial",
    image: "/assets/generated/watch-modern-silver.dim_400x400.jpg",
  },
  {
    id: 3,
    name: "Limited Tourbillon",
    category: "LIMITED EDITION",
    price: 18500,
    description:
      "Only 50 pieces worldwide — hand-assembled tourbillon complication",
    image: "/assets/generated/watch-limited-tourbillon.dim_400x400.jpg",
  },
];

function FadeInSection({
  children,
  delay = 0,
}: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [orderForm, setOrderForm] = useState({
    name: "",
    email: "",
    address: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderId, setOrderId] = useState<bigint | null>(null);
  const { actor } = useActor();

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  function addToCart(product: (typeof PRODUCTS)[number]) {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i,
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          quantity: 1,
        },
      ];
    });
    toast.success(`${product.name} added to cart`, {
      description: `$${product.price.toLocaleString()}`,
    });
  }

  function removeFromCart(id: number) {
    setCart((prev) => prev.filter((i) => i.id !== id));
  }

  async function handlePlaceOrder(e: React.FormEvent) {
    e.preventDefault();
    if (cart.length === 0) {
      toast.error("Your cart is empty");
      return;
    }
    if (!actor) {
      toast.error("Service unavailable, please try again");
      return;
    }
    setIsSubmitting(true);
    try {
      const items = cart.map((item) => ({
        productId: BigInt(item.id),
        quantity: BigInt(item.quantity),
      }));
      const id = await actor.placeOrder(
        orderForm.name,
        orderForm.email,
        orderForm.address,
        items,
      );
      setOrderId(id);
      setCart([]);
      setOrderForm({ name: "", email: "", address: "" });
      toast.success("Order placed successfully!", {
        description: `Order #${id}`,
      });
    } catch {
      toast.error("Failed to place order. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  const navLinks = [
    { label: "HOME", href: "#home" },
    { label: "COLLECTION", href: "#collection" },
    { label: "ABOUT", href: "#about" },
    { label: "FEATURES", href: "#features" },
    { label: "CONTACT", href: "#contact" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Toaster theme="dark" position="top-right" />

      {/* Announcement Bar */}
      <div className="bg-gold/90 text-[oklch(0.12_0_0)] text-center py-2 text-xs font-medium tracking-widest">
        Free worldwide shipping on orders over $500 —{" "}
        <a
          href="#collection"
          className="underline underline-offset-2 font-bold"
        >
          Shop Now
        </a>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-[oklch(0.12_0_0)/95] backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <a
              href="#home"
              className="flex flex-col leading-none"
              data-ocid="nav.link"
            >
              <span className="font-serif text-xl font-bold tracking-[0.2em] text-foreground">
                CHRONOS
              </span>
              <span className="text-[10px] tracking-[0.35em] text-gold font-medium">
                TIMEPIECES
              </span>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-xs tracking-widest text-muted-foreground hover:text-gold transition-colors duration-200"
                  data-ocid="nav.link"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Cart + Mobile toggle */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                className="relative p-2 text-muted-foreground hover:text-gold transition-colors"
                aria-label="Shopping cart"
                onClick={() => {
                  const el = document.getElementById("contact");
                  el?.scrollIntoView({ behavior: "smooth" });
                }}
                data-ocid="cart.button"
              >
                <ShoppingCart size={20} />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-destructive text-destructive-foreground text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
              <button
                type="button"
                className="md:hidden p-2 text-muted-foreground hover:text-foreground transition-colors"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle menu"
                data-ocid="nav.toggle"
              >
                {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[oklch(0.14_0.005_240)] border-t border-border"
          >
            <nav className="flex flex-col px-4 py-4 gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-xs tracking-widest text-muted-foreground hover:text-gold transition-colors py-1"
                  onClick={() => setMobileMenuOpen(false)}
                  data-ocid="nav.link"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </header>

      <main>
        {/* Hero Section */}
        <section
          id="home"
          className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden"
        >
          <img
            src="/assets/generated/hero-watches.dim_1600x900.jpg"
            alt="CHRONOS luxury watches"
            className="absolute inset-0 w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[oklch(0.08_0_0/0.7)] via-[oklch(0.08_0_0/0.55)] to-[oklch(0.12_0_0/0.9)]" />
          <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
            <motion.p
              initial={{ opacity: 0, letterSpacing: "0.5em" }}
              animate={{ opacity: 1, letterSpacing: "0.35em" }}
              transition={{ duration: 1, delay: 0.2 }}
              className="text-gold text-xs tracking-[0.35em] mb-6 font-medium"
            >
              ESTABLISHED GENEVA 1987
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.9,
                delay: 0.4,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-foreground leading-[1.05] mb-6"
            >
              Precision.
              <br />
              <span className="text-gold italic">Crafted.</span>
              <br />
              Timeless Excellence.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="text-muted-foreground text-base sm:text-lg mb-10 tracking-wide"
            >
              Handcrafted Swiss timepieces for the discerning collector
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <a href="#collection">
                <Button
                  className="bg-gold text-[oklch(0.12_0_0)] hover:bg-gold/90 font-bold tracking-widest text-xs px-8 py-3 h-auto shadow-gold"
                  data-ocid="hero.primary_button"
                >
                  SHOP NOW
                </Button>
              </a>
              <a href="#collection">
                <Button
                  variant="outline"
                  className="border-foreground/50 text-foreground hover:bg-foreground/10 hover:border-foreground font-bold tracking-widest text-xs px-8 py-3 h-auto"
                  data-ocid="hero.secondary_button"
                >
                  VIEW COLLECTION
                </Button>
              </a>
            </motion.div>
          </div>
          {/* Scroll indicator */}
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Number.POSITIVE_INFINITY, duration: 2 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 w-px h-12 bg-gradient-to-b from-gold to-transparent"
          />
        </section>

        {/* Collection Section */}
        <section id="collection" className="py-24 px-4 bg-background">
          <div className="max-w-7xl mx-auto">
            <FadeInSection>
              <div className="text-center mb-16">
                <p className="text-gold text-xs tracking-[0.3em] mb-3 font-medium">
                  HANDCRAFTED EXCELLENCE
                </p>
                <h2 className="font-serif text-4xl sm:text-5xl font-bold text-foreground">
                  Our Collection
                </h2>
                <div className="w-16 h-px bg-gold mx-auto mt-6" />
              </div>
            </FadeInSection>

            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
              data-ocid="collection.list"
            >
              {PRODUCTS.map((product, i) => (
                <FadeInSection key={product.id} delay={i * 0.1}>
                  <div
                    className="group bg-card border border-border hover:border-gold/40 transition-all duration-300 hover:shadow-card-hover flex flex-col"
                    data-ocid={`collection.item.${i + 1}`}
                  >
                    <div className="relative overflow-hidden aspect-square">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute top-3 left-3">
                        <Badge
                          className={`text-[9px] tracking-widest font-bold px-2 py-0.5 rounded-none ${
                            product.category === "LIMITED EDITION"
                              ? "bg-gold text-[oklch(0.12_0_0)]"
                              : "bg-[oklch(0.22_0.005_240)] text-muted-foreground border border-border"
                          }`}
                        >
                          {product.category}
                        </Badge>
                      </div>
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                      <h3 className="font-serif text-lg font-bold text-foreground mb-1">
                        {product.name}
                      </h3>
                      <p className="text-muted-foreground text-xs leading-relaxed mb-4 flex-1">
                        {product.description}
                      </p>
                      <div className="flex items-center justify-between mt-auto">
                        <span className="text-gold font-bold text-lg tracking-wide">
                          ${product.price.toLocaleString()}
                        </span>
                        <Button
                          size="sm"
                          className="bg-gold text-[oklch(0.12_0_0)] hover:bg-gold/90 text-[10px] tracking-widest font-bold rounded-none px-4 h-8"
                          onClick={() => addToCart(product)}
                          data-ocid={`collection.item.${i + 1}`}
                        >
                          ADD TO CART
                        </Button>
                      </div>
                    </div>
                  </div>
                </FadeInSection>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 px-4 bg-[oklch(0.14_0.005_240)]">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <FadeInSection>
                <div className="relative overflow-hidden aspect-[4/3]">
                  <img
                    src="/assets/generated/hero-watches.dim_1600x900.jpg"
                    alt="CHRONOS atelier"
                    className="w-full h-full object-cover object-center"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-transparent to-background/40" />
                  {/* Gold accent frame */}
                  <div className="absolute top-4 left-4 right-4 bottom-4 border border-gold/20 pointer-events-none" />
                </div>
              </FadeInSection>
              <FadeInSection delay={0.15}>
                <div>
                  <p className="text-gold text-xs tracking-[0.3em] mb-4 font-medium">
                    OUR STORY
                  </p>
                  <h2 className="font-serif text-4xl sm:text-5xl font-bold text-foreground mb-6 leading-tight">
                    About CHRONOS
                  </h2>
                  <div className="w-12 h-px bg-gold mb-8" />
                  <p className="text-muted-foreground leading-relaxed text-sm mb-10">
                    Founded in Geneva in 1987, CHRONOS has been crafting
                    precision timepieces for over three decades. Each watch is
                    assembled by master watchmakers using traditional Swiss
                    techniques combined with cutting-edge materials. Our
                    commitment to excellence extends from the smallest gear to
                    the final polish.
                  </p>
                  <div className="grid grid-cols-3 gap-6 border-t border-border pt-8">
                    {[
                      { stat: "35+", label: "Years of Craftsmanship" },
                      { stat: "12K+", label: "Watches Sold" },
                      { stat: "48", label: "Countries Served" },
                    ].map(({ stat, label }) => (
                      <div key={label} className="text-center">
                        <div className="font-serif text-3xl font-bold text-gold mb-1">
                          {stat}
                        </div>
                        <div className="text-muted-foreground text-xs leading-tight">
                          {label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeInSection>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 px-4 bg-background">
          <div className="max-w-7xl mx-auto">
            <FadeInSection>
              <div className="text-center mb-16">
                <p className="text-gold text-xs tracking-[0.3em] mb-3 font-medium">
                  WHY CHRONOS
                </p>
                <h2 className="font-serif text-4xl sm:text-5xl font-bold text-foreground">
                  The CHRONOS Promise
                </h2>
                <div className="w-16 h-px bg-gold mx-auto mt-6" />
              </div>
            </FadeInSection>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: <Watch size={28} className="text-gold" />,
                  title: "Swiss Movement",
                  desc: "Every timepiece features a certified Swiss mechanical or automatic movement",
                },
                {
                  icon: <Shield size={28} className="text-gold" />,
                  title: "5-Year Warranty",
                  desc: "Full manufacturer warranty covering all mechanical defects and craftsmanship",
                },
                {
                  icon: <Truck size={28} className="text-gold" />,
                  title: "Free Worldwide Shipping",
                  desc: "Complimentary insured shipping on all orders above $500",
                },
              ].map(({ icon, title, desc }, i) => (
                <FadeInSection key={title} delay={i * 0.12}>
                  <div className="group p-8 bg-card border border-border hover:border-gold/30 transition-all duration-300 text-center">
                    <div className="flex justify-center mb-5">
                      <div className="w-14 h-14 border border-gold/30 flex items-center justify-center group-hover:bg-gold/10 transition-colors">
                        {icon}
                      </div>
                    </div>
                    <h3 className="font-serif text-xl font-bold text-foreground mb-3">
                      {title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {desc}
                    </p>
                  </div>
                </FadeInSection>
              ))}
            </div>
          </div>
        </section>

        {/* Contact + Checkout Section */}
        <section id="contact" className="py-24 px-4 bg-[oklch(0.14_0.005_240)]">
          <div className="max-w-7xl mx-auto">
            <FadeInSection>
              <div className="text-center mb-16">
                <p className="text-gold text-xs tracking-[0.3em] mb-3 font-medium">
                  SECURE CHECKOUT
                </p>
                <h2 className="font-serif text-4xl sm:text-5xl font-bold text-foreground">
                  Complete Your Order
                </h2>
                <div className="w-16 h-px bg-gold mx-auto mt-6" />
              </div>
            </FadeInSection>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
              {/* Checkout Form */}
              <div className="lg:col-span-3">
                <FadeInSection>
                  {orderId !== null ? (
                    <div
                      className="bg-card border border-gold/40 p-10 text-center"
                      data-ocid="checkout.success_state"
                    >
                      <div className="text-gold text-5xl mb-4">✓</div>
                      <h3 className="font-serif text-2xl font-bold text-foreground mb-2">
                        Order Confirmed!
                      </h3>
                      <p className="text-muted-foreground mb-4">
                        Thank you for your purchase.
                      </p>
                      <p className="text-gold font-bold tracking-widest text-sm">
                        ORDER #{orderId.toString()}
                      </p>
                      <p className="text-muted-foreground text-xs mt-2">
                        You will receive a confirmation email shortly.
                      </p>
                      <Button
                        className="mt-6 bg-gold text-[oklch(0.12_0_0)] hover:bg-gold/90 text-xs tracking-widest font-bold rounded-none"
                        onClick={() => setOrderId(null)}
                        data-ocid="checkout.primary_button"
                      >
                        PLACE ANOTHER ORDER
                      </Button>
                    </div>
                  ) : (
                    <form
                      onSubmit={handlePlaceOrder}
                      className="space-y-6"
                      data-ocid="checkout.panel"
                    >
                      <div className="bg-card border border-border p-6">
                        <h3 className="font-serif text-xl font-bold text-foreground mb-4 pb-3 border-b border-border">
                          Order Summary
                        </h3>
                        {cart.length === 0 ? (
                          <div
                            className="text-muted-foreground text-sm py-6 text-center"
                            data-ocid="checkout.empty_state"
                          >
                            Your cart is empty. Add items from the collection
                            above.
                          </div>
                        ) : (
                          <div className="space-y-3">
                            {cart.map((item) => (
                              <div
                                key={item.id}
                                className="flex items-center justify-between py-2"
                              >
                                <div>
                                  <p className="text-foreground text-sm font-medium">
                                    {item.name}
                                  </p>
                                  <p className="text-muted-foreground text-xs">
                                    Qty: {item.quantity}
                                  </p>
                                </div>
                                <div className="flex items-center gap-4">
                                  <span className="text-gold font-bold">
                                    $
                                    {(
                                      item.price * item.quantity
                                    ).toLocaleString()}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => removeFromCart(item.id)}
                                    className="text-muted-foreground hover:text-destructive transition-colors text-xs"
                                    data-ocid="checkout.delete_button"
                                  >
                                    ✕
                                  </button>
                                </div>
                              </div>
                            ))}
                            <div className="border-t border-border pt-3 mt-3 flex justify-between">
                              <span className="text-foreground font-bold tracking-wide">
                                Total
                              </span>
                              <span className="text-gold font-bold text-lg">
                                ${cartTotal.toLocaleString()}
                              </span>
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="bg-card border border-border p-6 space-y-4">
                        <h3 className="font-serif text-xl font-bold text-foreground mb-4 pb-3 border-b border-border">
                          Shipping Details
                        </h3>
                        <div>
                          <label
                            htmlFor="checkout-name"
                            className="text-xs tracking-widest text-muted-foreground font-medium block mb-2"
                          >
                            FULL NAME
                          </label>
                          <Input
                            id="checkout-name"
                            value={orderForm.name}
                            onChange={(e) =>
                              setOrderForm((p) => ({
                                ...p,
                                name: e.target.value,
                              }))
                            }
                            placeholder="John Doe"
                            required
                            className="bg-input border-border text-foreground placeholder:text-muted-foreground/50 rounded-none focus:border-gold focus:ring-gold"
                            data-ocid="checkout.input"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="checkout-email"
                            className="text-xs tracking-widest text-muted-foreground font-medium block mb-2"
                          >
                            EMAIL ADDRESS
                          </label>
                          <Input
                            id="checkout-email"
                            type="email"
                            value={orderForm.email}
                            onChange={(e) =>
                              setOrderForm((p) => ({
                                ...p,
                                email: e.target.value,
                              }))
                            }
                            placeholder="john@example.com"
                            required
                            className="bg-input border-border text-foreground placeholder:text-muted-foreground/50 rounded-none focus:border-gold focus:ring-gold"
                            data-ocid="checkout.input"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="checkout-address"
                            className="text-xs tracking-widest text-muted-foreground font-medium block mb-2"
                          >
                            SHIPPING ADDRESS
                          </label>
                          <Textarea
                            id="checkout-address"
                            value={orderForm.address}
                            onChange={(e) =>
                              setOrderForm((p) => ({
                                ...p,
                                address: e.target.value,
                              }))
                            }
                            placeholder="Street, City, Country, Postal Code"
                            required
                            rows={3}
                            className="bg-input border-border text-foreground placeholder:text-muted-foreground/50 rounded-none focus:border-gold focus:ring-gold resize-none"
                            data-ocid="checkout.textarea"
                          />
                        </div>
                        <Button
                          type="submit"
                          disabled={isSubmitting || cart.length === 0}
                          className="w-full bg-gold text-[oklch(0.12_0_0)] hover:bg-gold/90 font-bold tracking-widest text-xs rounded-none h-12 mt-2 disabled:opacity-50"
                          data-ocid="checkout.submit_button"
                        >
                          {isSubmitting ? (
                            <>
                              <Loader2 className="mr-2 h-4 w-4 animate-spin" />{" "}
                              PROCESSING...
                            </>
                          ) : (
                            "PLACE ORDER"
                          )}
                        </Button>
                      </div>
                    </form>
                  )}
                </FadeInSection>
              </div>

              {/* Contact Info */}
              <div className="lg:col-span-2">
                <FadeInSection delay={0.15}>
                  <div className="bg-card border border-border p-8 h-full">
                    <h3 className="font-serif text-2xl font-bold text-foreground mb-2">
                      Get In Touch
                    </h3>
                    <div className="w-8 h-px bg-gold mb-8" />
                    <div className="space-y-6">
                      <div className="flex gap-4">
                        <MapPin
                          size={18}
                          className="text-gold mt-0.5 shrink-0"
                        />
                        <div>
                          <p className="text-foreground text-sm font-medium mb-1">
                            Our Boutique
                          </p>
                          <p className="text-muted-foreground text-sm leading-relaxed">
                            1 Place de la Gare
                            <br />
                            Geneva, Switzerland
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-4">
                        <Phone
                          size={18}
                          className="text-gold mt-0.5 shrink-0"
                        />
                        <div>
                          <p className="text-foreground text-sm font-medium mb-1">
                            Phone
                          </p>
                          <a
                            href="tel:+41225550100"
                            className="text-muted-foreground text-sm hover:text-gold transition-colors"
                          >
                            +41 22 555 0100
                          </a>
                        </div>
                      </div>
                      <div className="flex gap-4">
                        <Mail size={18} className="text-gold mt-0.5 shrink-0" />
                        <div>
                          <p className="text-foreground text-sm font-medium mb-1">
                            Email
                          </p>
                          <a
                            href="mailto:hello@chronos-watches.com"
                            className="text-muted-foreground text-sm hover:text-gold transition-colors"
                          >
                            hello@chronos-watches.com
                          </a>
                        </div>
                      </div>
                      <div className="flex gap-4">
                        <Clock
                          size={18}
                          className="text-gold mt-0.5 shrink-0"
                        />
                        <div>
                          <p className="text-foreground text-sm font-medium mb-1">
                            Boutique Hours
                          </p>
                          <p className="text-muted-foreground text-sm">
                            Mon–Fri: 9am–6pm CET
                          </p>
                          <p className="text-muted-foreground text-sm">
                            Sat: 10am–4pm CET
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-8 pt-6 border-t border-border">
                      <p className="text-xs tracking-widest text-muted-foreground mb-4 font-medium">
                        FOLLOW US
                      </p>
                      <div className="flex gap-3">
                        {[
                          {
                            icon: <Instagram size={16} />,
                            label: "Instagram",
                            href: "#",
                          },
                          {
                            icon: <Facebook size={16} />,
                            label: "Facebook",
                            href: "#",
                          },
                          {
                            icon: <Twitter size={16} />,
                            label: "Twitter",
                            href: "#",
                          },
                        ].map(({ icon, label, href }) => (
                          <a
                            key={label}
                            href={href}
                            aria-label={label}
                            className="w-9 h-9 border border-border hover:border-gold hover:text-gold text-muted-foreground flex items-center justify-center transition-colors duration-200"
                          >
                            {icon}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </FadeInSection>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[oklch(0.10_0_0)] border-t border-border pt-16 pb-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            {/* Brand */}
            <div>
              <div className="mb-4">
                <div className="font-serif text-2xl font-bold tracking-[0.2em] text-foreground">
                  CHRONOS
                </div>
                <div className="text-[10px] tracking-[0.35em] text-gold font-medium">
                  TIMEPIECES
                </div>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Swiss precision watchmaking since 1987. Every timepiece is a
                testament to the art of horology.
              </p>
            </div>

            {/* Address */}
            <div>
              <h4 className="text-xs tracking-widest font-bold text-foreground mb-4">
                VISIT US
              </h4>
              <address className="not-italic text-muted-foreground text-sm leading-relaxed space-y-1">
                <p>1 Place de la Gare</p>
                <p>Geneva, Switzerland</p>
                <p className="mt-2">+41 22 555 0100</p>
                <p>hello@chronos-watches.com</p>
              </address>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-xs tracking-widest font-bold text-foreground mb-4">
                QUICK LINKS
              </h4>
              <nav className="space-y-2">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="block text-muted-foreground text-sm hover:text-gold transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>

            {/* Social */}
            <div>
              <h4 className="text-xs tracking-widest font-bold text-foreground mb-4">
                FOLLOW US
              </h4>
              <div className="space-y-3">
                {[
                  {
                    icon: <Instagram size={15} />,
                    label: "Instagram",
                    handle: "@chronos.watches",
                  },
                  {
                    icon: <Facebook size={15} />,
                    label: "Facebook",
                    handle: "CHRONOS Watches",
                  },
                  {
                    icon: <Twitter size={15} />,
                    label: "Twitter",
                    handle: "@chronos",
                  },
                ].map(({ icon, label, handle }) => (
                  <a
                    key={label}
                    href="/#social"
                    className="flex items-center gap-3 text-muted-foreground hover:text-gold transition-colors group"
                  >
                    <span className="text-gold/60 group-hover:text-gold transition-colors">
                      {icon}
                    </span>
                    <span className="text-sm">{handle}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-muted-foreground text-xs">
            <p>
              © {new Date().getFullYear()} CHRONOS Timepieces. All rights
              reserved.
            </p>
            <p>
              Built with ♥ using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold transition-colors underline underline-offset-2"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
