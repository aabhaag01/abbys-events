"use client";
import Image from "next/image";
import { FaFacebookF, FaInstagram, FaWhatsapp, FaTiktok, FaYoutube } from "react-icons/fa";
import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Baby,
  BriefcaseBusiness,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Gift,
  GraduationCap,
  Heart,
  Mail,
  MapPin,
  Menu,
  PartyPopper,
  Phone,
  Sparkles,
  Star,
  Users,
  WandSparkles,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const services = [
  {
    icon: Baby,
    title: "Baby Showers & Gender Reveals",
    text: "Soft, elegant balloon styling for showers, reveal backdrops, welcome displays, and photo moments.",
  },
  {
    icon: Gift,
    title: "Birthdays & Milestones",
    text: "Custom garlands, number stacks, themed arches, cake-table styling, and statement balloon walls.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Corporate Events",
    text: "Brand-color balloon installations for grand openings, anniversaries, launches, office parties, and activations.",
  },
  {
    icon: Heart,
    title: "Weddings & Bridal Events",
    text: "Romantic balloon accents for bridal showers, engagement parties, bachelorettes, and reception photo areas.",
  },
];

const packages = [
  {
    name: "Mini Moment",
    price: "From $299",
    details: "Perfect for small home celebrations and quick photo areas.",
    features: ["6–8 ft balloon garland", "Color consultation", "Basic delivery options", "Great for cake tables"],
  },
  {
    name: "Signature Setup",
    price: "From $399",
    details: "A polished event look with a larger installation and premium styling.",
    features: ["12–16 ft organic garland", "Backdrop or stand styling", "Theme-based design", "Setup included"],
    featured: true,
  },
  {
    name: "Luxury Event Design",
    price: "From $599",
    details: "For full event styling, corporate installs, and high-impact statement designs.",
    features: ["Large-scale balloon decor", "Custom props/backdrops", "Delivery + teardown", "Full design planning"],
  },
];

const courses = [
  {
    title: "Balloon Basics Bootcamp",
    level: "Beginner",
    price: "$149",
    duration: "1 Day",
    description: "Learn balloon sizing, tying, garland building, columns, tools, and clean finishing techniques.",
  },
  {
    title: "Organic Garland Masterclass",
    level: "Intermediate",
    price: "$249",
    duration: "1 Day",
    description: "Create luxury organic garlands, color palettes, and professional installs for client-ready events.",
  },
  {
    title: "Event Decor Business Starter",
    level: "Business",
    price: "$399",
    duration: "2 Days",
    description: "Learn pricing, client communication, quoting, setup checklists, and social media portfolio basics.",
  },
];

const gallery = [
  "Baby Shower",
  "Gender Reveal",
  "Birthday Party",
  "Corporate Event",
  "Balloon Arch",
  "Luxury Backdrop",
];

const dates = [
  { date: "Comming Soon...", title: "Balloon Basics Bootcamp", location: "DFW Area" },
  { date: "Comming Soon..", title: "Organic Garland Masterclass", location: "DFW Area" },
  { date: "Comming Soon.", title: "Event Decor Business Starter", location: "DFW Area" },
]; 

const reviews = [
  "Abby’s Events made our gender reveal look beautiful. The balloon colors and setup were exactly what we wanted.",
  "Professional, on time, and so creative. Our corporate anniversary backdrop was a huge hit.",
  "The balloon class was clear, fun, and hands-on. I left feeling confident enough to start practicing for clients.",
];

const faqs = [
  {
    q: "How far in advance should I book?",
    a: "For best availability, book 2–4 weeks ahead. Rush bookings may be available depending on the event date and design size.",
  },
  {
    q: "Do you deliver and set up?",
    a: "Yes. Setup is included with most medium and large installations. Delivery fees may vary by location and event requirements.",
  },
  {
    q: "Can you match my theme or colors?",
    a: "Yes. Abby’s Events can design around your colors, invitation, brand palette, theme, or inspiration photos.",
  },
  {
    q: "Do you offer balloon classes?",
    a: "Yes. Abby’s Events offers beginner, intermediate, and business-focused balloon decor classes.",
  },
];

function BalloonCluster() {
  const colors = ["bg-pink-400", "bg-rose-300", "bg-purple-300", "bg-fuchsia-400", "bg-pink-200", "bg-white", "bg-purple-200", "bg-rose-400", "bg-pink-300"];
  return (
    <div className="grid grid-cols-3 gap-3 rounded-[2rem] bg-gradient-to-br from-pink-100 via-white to-purple-100 p-6">
      {colors.map((color, i) => <div key={i} className={`aspect-square rounded-full ${color} shadow-lg`} />)}
    </div>
  );
}

export default function AbbysEventsFullWebsite() {
  const [openMenu, setOpenMenu] = useState(false);
  const [formData, setFormData] = useState({
  name: "",
  email: "",
  phone: "",
  eventDate: "",
  eventType: "",
  message: "",
});

const [formError, setFormError] = useState("");
const [formSuccess, setFormSuccess] = useState("");
const [isSubmitting, setIsSubmitting] = useState(false);
const galleryImages = [
  {
    title: "Baby Shower",
    image: "/images/rcb-baby-shower.jpeg",
  },
  {
    title: "Gender Reveal",
    image: "/images/pink-blue-baby-shower.jpg",
  },
  {
    title: "Birthday Party",
    image: "/images/mario-birthday.jpeg",
  },
  {
    title: "Corporate Event",
    image: "/images/corporate-event.jpg",
  },
  {
    title: "Balloon Arch",
    image: "/images/baby-boss-birthday.jpeg",
  },
  {
    title: "Luxury Backdrop",
    image: "/images/full-event-setup.jpeg",
  },
];
const handleFormChange = (
  e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value,
  });
};

const handleSubmitRequest = async () => {
  setFormError("");
  setFormSuccess("");

  const requiredFields = [
    formData.name,
    formData.email,
    formData.phone,
    formData.eventDate,
    formData.eventType,
    formData.message,
  ];

  if (requiredFields.some((field) => !field.trim())) {
    setFormError("Please fill in all required fields.");
    return;
  }

  setIsSubmitting(true);

  try {
    const response = await fetch("/api/send-enquiry", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    if (!response.ok) {
      throw new Error("Failed to send enquiry.");
    }

    setFormSuccess("Thank you! Your enquiry has been sent successfully.");
    setFormData({
      name: "",
      email: "",
      phone: "",
      eventDate: "",
      eventType: "",
      message: "",
    });
  } catch {
    setFormError("Something went wrong. Please try again.");
  } finally {
    setIsSubmitting(false);
  }
};
  const [openFaq, setOpenFaq] = useState(0);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const nav = ["Home","Services", "Packages", "Gallery", "Courses", "About Us", "Contact"];

  return (
    <div className="min-h-screen bg-rose-50 text-slate-950">
      <header className="sticky top-0 z-50 border-b border-white/70 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a href="#home" className="flex items-center gap-3">
            
            <div className="flex items-center gap-3">
  <Image
  src="/images/logo.png"
  alt="Abby's Events Logo"
  width={180}
  height={80}
  className="h-20 w-auto object-contain"
/>

  <div>
    <p className="text-base sm:text-lg lg:text-xl font-black tracking-[0.12em] text-pink-600">
      Abby’s Events
    </p>

    <p className="text-xs font-semibold tracking-[0.15em] text-slate-500">
      DFW Event Stylist & Artist
    </p>
  </div>
</div>
          </a>

          <nav className="hidden items-center gap-7 text-sm font-semibold text-slate-700 md:flex">
            {nav.map((item) => <a key={item} href={item === "Home" ? "#home" : `#${item.toLowerCase()}`} className="hover:text-pink-600">{item}</a>)}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
  <a
    href="https://www.facebook.com/Events with Abby"
    target="_blank"
    rel="noopener noreferrer"
    className="flex h-10 w-10 items-center justify-center rounded-full bg-pink-100 text-pink-700 hover:bg-pink-600 hover:text-white"
  >
    <FaFacebookF />
  </a>

  <a
    href="https://www.instagram.com/abbys.events"
    target="_blank"
    rel="noopener noreferrer"
    className="flex h-10 w-10 items-center justify-center rounded-full bg-pink-100 text-pink-700 hover:bg-pink-600 hover:text-white"
  >
    <FaInstagram />
  </a>

  <a
    href="https://www.tiktok.com/@abbys.events"
    target="_blank"
    rel="noopener noreferrer"
    className="flex h-10 w-10 items-center justify-center rounded-full bg-pink-100 text-pink-700 hover:bg-pink-600 hover:text-white"
  >
    <FaTiktok />
  </a>

  <a
    href="https://www.youtube.com/@abbys.events"
    target="_blank"
    rel="noopener noreferrer"
    className="flex h-10 w-10 items-center justify-center rounded-full bg-pink-100 text-pink-700 hover:bg-pink-600 hover:text-white"
  >
    <FaYoutube />
  </a>

  <Button
  className="rounded-full bg-pink-600 px-5 hover:bg-pink-700"
  onClick={() => {
    const section = document.getElementById("contact");

    if (section) {
      section.scrollIntoView({ behavior: "smooth" });

      setTimeout(() => {
        nameInputRef.current?.focus();
      }, 700);
    }
  }}
>
  Book Now
</Button>
</div>

          <button className="md:hidden" onClick={() => setOpenMenu(!openMenu)} aria-label="Toggle menu">
            {openMenu ? <X /> : <Menu />}
          </button>
        </div>
        {openMenu && (
          <div className="border-t bg-white px-4 py-4 md:hidden">
            <div className="flex flex-col gap-4 text-sm font-bold">
              {nav.map((item) => <a key={item} href={item === "Home" ? "#home" : `#${item.toLowerCase()}`} onClick={() => setOpenMenu(false)}>{item}</a>)}
              <Button className="rounded-full bg-pink-600 hover:bg-pink-700">Book Now</Button>
            </div>
          </div>
        )}
      </header>

      <main id="home">
        <section className="relative min-h-screen overflow-hidden">
 <motion.div
  initial={{ scale: 1.12, opacity: 0 }}
  animate={{ scale: 1, opacity: 1 }}
  transition={{ duration: 1.2, ease: "easeOut" }}
  className="absolute inset-0"
>
  <Image
    src="/images/40-birthday.jpeg"
    alt="Abby's Events Hero"
    fill
    priority
    className="object-cover"
  />
</motion.div>
  <div className="absolute inset-0 bg-black/45" />

  <div className="relative z-10 flex min-h-screen items-center justify-center px-6">
    <div className="mx-auto max-w-5xl text-center text-white">
      <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-bold text-white backdrop-blur-md">
        <Sparkles size={16} />
        Thoughtfully crafted balloon decor for life’s most special moments
      </div>

      <h1 className="text-5xl font-black leading-tight tracking-tight sm:text-6xl lg:text-7xl">
        Designing unforgettable celebrations with personalized luxury balloon decor.
      </h1>

      <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-slate-200 sm:text-xl">
        Abby’s Events creates elegant balloon styling for birthdays,
        baby showers, gender reveals, weddings, and corporate events
        throughout the DFW area.
      </p>

      <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
        <Button
          size="lg"
          className="rounded-full bg-pink-600 px-8 text-base hover:bg-pink-700"
          onClick={() => {
            const section = document.getElementById("contact");

            if (section) {
              section.scrollIntoView({ behavior: "smooth" });

              setTimeout(() => {
                nameInputRef.current?.focus();
              }, 700);
            }
          }}
        >
          Request a Quote
        </Button>

        <a href="#gallery">
          <Button
            size="lg"
            variant="outline"
            className="rounded-full border-white/40 bg-pink-600 px-8 text-base text-white backdrop-blur-md hover:bg-white hover:text-slate-900"
          >
            View Our Work
          </Button>
        </a>
      </div>
    </div>
  </div>
</section>

        <section id="services" className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-black uppercase tracking-[0.25em] text-pink-600">Services</p>
              <h2 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">Event Decor For Every Celebration</h2>
              <p className="mt-4 text-lg text-slate-600">From intimate home parties to corporate installations, Abby’s Events designs balloon decor that fits your theme, colors, and venue.</p>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {services.map((service) => {
                const Icon = service.icon;
                return (
                  <Card key={service.title} className="rounded-[2rem] border-pink-100 shadow-lg transition hover:-translate-y-1 hover:shadow-2xl">
                    <CardContent className="p-7">
                      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-pink-100 text-pink-700">
                        <Icon size={28} />
                      </div>
                      <h3 className="text-xl font-black">{service.title}</h3>
                      <p className="mt-3 leading-7 text-slate-600">{service.text}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        <section id="packages" className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <p className="text-sm font-black uppercase tracking-[0.25em] text-pink-600">Packages</p>
              <h2 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">Simple Starting Points</h2>
            </div>
            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {packages.map((pkg) => (
                <Card key={pkg.name} className={`rounded-[2rem] shadow-lg ${pkg.featured ? "border-2 border-pink-500 bg-white" : "border-pink-100 bg-white"}`}>
                  <CardContent className="p-7">
                    {pkg.featured && <span className="mb-5 inline-flex rounded-full bg-pink-600 px-3 py-1 text-xs font-black uppercase tracking-wide text-white">Most Popular</span>}
                    <h3 className="text-2xl font-black">{pkg.name}</h3>
                    <p className="mt-3 text-slate-600">{pkg.details}</p>
                    <div className="mt-6 text-4xl font-black text-pink-600">{pkg.price}</div>
                    <ul className="mt-6 space-y-3">
                      {pkg.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-3 text-sm font-semibold text-slate-700">
                          <CheckCircle2 size={18} className="text-pink-600" /> {feature}
                        </li>
                      ))}
                    </ul>
                    <Button className="mt-7 w-full rounded-full bg-slate-950 hover:bg-pink-600">Get a Quote</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="gallery" className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
<div className="mx-auto max-w-3xl text-center">
                <div>
                <p className="text-sm font-black uppercase text-center tracking-[0.25em] text-pink-600">Gallery</p>
                <h2 className="mt-3 text-4xl font-black text-center tracking-tight sm:text-5xl">Recent Design Inspiration</h2>
              </div>
            </div>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
  {galleryImages.map((item) => (
    <div
      key={item.title}
      className="group relative h-80 overflow-hidden rounded-[2rem] shadow-lg"
    >
      <Image
        src={item.image}
        alt={item.title}
        width={600}
        height={500}
        className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
      />

      <div className="absolute inset-0 bg-black/30" />

      <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
        <h3 className="text-2xl font-black">{item.title}</h3>
      </div>
    </div>
  ))}
</div>
          </div>
        </section>

        <section id="courses" className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-black uppercase tracking-[0.25em] text-pink-600">Balloon Classes</p>
              <h2 className="mt-3 whitespace-nowrap text-4xl font-black tracking-tight sm:text-5xl">Learn Balloon Decor With Abby’s Events</h2>
              <p className="mt-4 text-lg text-slate-600">Hands-on courses for beginners, growing decorators, and creative entrepreneurs.</p>
            </div>
            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {courses.map((course) => (
                <Card key={course.title} className="rounded-[2rem] border-pink-100 bg-white shadow-lg transition hover:-translate-y-1 hover:shadow-2xl">
                  <CardContent className="p-7">
                    <div className="mb-6 flex items-center justify-between">
                      <span className="rounded-full bg-pink-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-pink-700">{course.level}</span>
                      <span className="text-sm font-bold text-slate-500">{course.duration}</span>
                    </div>
                    <GraduationCap className="mb-5 text-pink-600" size={34} />
                    <h3 className="text-2xl font-black">{course.title}</h3>
                    <p className="mt-4 min-h-24 text-slate-600">{course.description}</p>
                    <div className="mt-6 text-4xl font-black text-pink-600">{course.price}</div>
                    <Button className="mt-7 w-full rounded-full bg-slate-950 hover:bg-pink-600">Register</Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="mt-10 space-y-4">
              {dates.map((item) => (
                <Card key={item.date} className="rounded-[1.75rem] border-pink-100 bg-white shadow-md">
                  <CardContent className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-sm font-black uppercase tracking-[0.18em] text-pink-600">{item.date}</p>
                      <h3 className="mt-2 text-2xl font-black">{item.title}</h3>
                      <p className="mt-2 flex items-center gap-2 text-slate-600"><MapPin size={17} /> {item.location}</p>
                    </div>
                    <Button className="rounded-full bg-pink-600 px-7 hover:bg-pink-700">Reserve Seat</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="about us" className="bg-white py-20">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
           <div className="overflow-hidden rounded-[2rem] shadow-xl">
  <Image
    src="/images/about-uss.jpeg"
    alt="About Abby's Events"
    width={700}
    height={700}
    className="h-full w-full object-cover"
  />
</div>
            <div className="flex flex-col justify-center">
              <p className="text-sm font-black  text-center uppercase tracking-[0.25em] text-pink-600">About Us:</p>
              <div className="rounded-2xl bg-rose-50 p-5 text-center">
              <p className="text-2xl font-black text-pink-600">Abby’s Events- DFW Event Stylist & Artist</p></div>
              <h3 className="mt-3 text-4xl font-black tracking-tight sm:text-3xl lg:text-4xl">Meet Abby - A Certified Balloon Artist</h3>
              <p className="mt-5 text-lg leading-8 text-slate-700">
Hi, I’m Abby! A certified balloon artist and the heart behind Abby’s Events. What started as a creative passion has grown into this small business dedicated to bringing joy, color, and unforgettable moments to every celebration. </p>
              <p className="mt-5 text-lg leading-8 text-slate-700">
             I believe every event deserves a personal touch, and I love working with my clients to design balloon decor that reflects their style, story, and vision. From birthdays to baby showers, weddings to corporate events — I’m here to make your moments extra special. </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl bg-rose-50 p-5 text-center">
                  <p className="text-3xl font-black text-pink-600">30+</p>
                  <p className="text-sm font-bold text-slate-600">Celebrations Styled</p>
                </div>
                <div className="rounded-2xl bg-rose-50 p-5 text-center">
                  <p className="text-3xl font-black text-pink-600">5★</p>
                  <p className="text-sm font-bold text-slate-600">Client Experience</p>
                </div>
                <div className="rounded-2xl bg-rose-50 p-5 text-center">
                  <p className="text-3xl font-black text-pink-600">DFW</p>
                  <p className="text-sm font-bold text-slate-600">Local Service</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <p className="text-sm font-black uppercase tracking-[0.25em] text-pink-600">Reviews</p>
              <h2 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">Happy Clients</h2>
            </div>
            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {reviews.map((quote, i) => (
                <Card key={quote} className="rounded-[2rem] border-white bg-white shadow-lg">
                  <CardContent className="p-7">
                    <div className="mb-4 flex gap-1 text-pink-500">
                      {[...Array(5)].map((_, star) => <Star key={star} size={18} fill="currentColor" />)}
                    </div>
                    <p className="text-lg font-semibold leading-8 text-slate-800">“{quote}”</p>
                    <p className="mt-5 text-sm font-black uppercase tracking-[0.18em] text-slate-500">Client {i + 1}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="bg-white py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <p className="text-sm font-black uppercase tracking-[0.25em] text-pink-600">FAQ</p>
              <h2 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">Common questions</h2>
            </div>
            <div className="mt-10 space-y-4">
              {faqs.map((faq, index) => (
                <button key={faq.q} onClick={() => setOpenFaq(openFaq === index ? -1 : index)} className="w-full rounded-[1.5rem] border border-pink-100 bg-rose-50 p-6 text-left shadow-sm">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="text-lg font-black">{faq.q}</h3>
                    <ChevronDown className={`text-pink-600 transition ${openFaq === index ? "rotate-180" : ""}`} />
                  </div>
                  {openFaq === index && <p className="mt-4 leading-7 text-slate-700">{faq.a}</p>}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="bg-slate-950 px-4 py-20 text-white sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="flex flex-col justify-center">
              <p className="text-sm font-black uppercase tracking-[0.25em] text-pink-300">Contact</p>
              <h2 className="mt-3 whitespace-nowrap text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">Let’s Design Your Next Event </h2>
              <p className="mt-5 text-lg leading-8 text-slate-300">Share your event date, location, theme, colors, and inspiration. Abby’s Events will help you choose the right balloon setup or class.</p>
              <div className="mt-8 space-y-4 text-slate-200">
  <p className="flex items-center gap-3">
    <Phone className="text-pink-300" /> +1 (469) 304-6438
  </p>

  <p className="flex items-center gap-3">
    <Mail className="text-pink-300" /> abbys.eventz@gmail.com
  </p>

  <p className="flex items-center gap-3">
    <MapPin className="text-pink-300" /> Dallas–Fort Worth Area
  </p>

  <div className="flex flex-wrap gap-4 pt-2">
  <a
    href="https://www.facebook.com/Events with Abby"
    target="_blank"
    rel="noopener noreferrer"
    className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-pink-600"
  >
    <FaFacebookF />
  </a>

  <a
    href="https://www.instagram.com/abbys.events"
    target="_blank"
    rel="noopener noreferrer"
    className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-pink-600"
  >
    <FaInstagram />
  </a>

  <a
    href="https://www.tiktok.com/@YOUR_PAGE"
    target="_blank"
    rel="noopener noreferrer"
    className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-pink-600"
  >
    <FaTiktok />
  </a>

  <a
    href="https://www.youtube.com/@YOUR_CHANNEL"
    target="_blank"
    rel="noopener noreferrer"
    className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-pink-600"
  >
    <FaYoutube />
  </a>
</div>
</div>
            </div>
            <Card className="rounded-[2rem] border-white/10 bg-white text-slate-950 shadow-2xl">
              <CardContent className="p-7">
                <h3 className="text-2xl font-black">Request a Quote</h3>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <input ref={nameInputRef} name="name" value={formData.name} onChange={handleFormChange} className="rounded-2xl border border-pink-100 bg-rose-50 px-4 py-3 outline-none focus:border-pink-500" placeholder="Name *" />
<input name="email" value={formData.email} onChange={handleFormChange} className="rounded-2xl border border-pink-100 bg-rose-50 px-4 py-3 outline-none focus:border-pink-500" placeholder="Email *" />
<input name="phone" value={formData.phone} onChange={handleFormChange} className="rounded-2xl border border-pink-100 bg-rose-50 px-4 py-3 outline-none focus:border-pink-500" placeholder="Phone *" />

  <div
  className="relative w-full cursor-pointer rounded-2xl focus-within:ring-1 focus-within:ring-pink-500"
  onClick={() => {
    const input = document.getElementById(
      "event-date-picker"
    ) as HTMLInputElement;

    if (input?.showPicker) {
      input.showPicker();
    } else {
      input?.click();
    }
  }}
>
  <input
    id="event-date-picker"
    type="date"
    name="eventDate"
    value={formData.eventDate}
    onChange={handleFormChange}
    className="absolute bottom-0 left-0 h-0 w-0 opacity-0"
  />

  <div
  className={
    formData.eventDate
      ? "w-full rounded-2xl border border-pink-100 bg-rose-50 px-4 py-3 text-slate-700 transition-all"
      : "w-full rounded-2xl border border-pink-100 bg-rose-50 px-4 py-3 text-slate-400 transition-all"
  }
>
    {formData.eventDate || "Event Date *"}
  </div>
</div>
<input name="eventType" value={formData.eventType} onChange={handleFormChange} className="rounded-2xl border border-pink-100 bg-rose-50 px-4 py-3 outline-none focus:border-pink-500 sm:col-span-2" placeholder="Event Type *" />
<textarea name="message" value={formData.message} onChange={handleFormChange} className="min-h-32 rounded-2xl border border-pink-100 bg-rose-50 px-4 py-3 outline-none focus:border-pink-500 sm:col-span-2" placeholder="Tell us about your theme, colors, location, and decor ideas. *" />
</div>
      {formError && (
  <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-600">
    {formError}
  </p>
)}

{formSuccess && (
  <p className="mt-4 rounded-xl bg-green-50 px-4 py-3 text-sm font-semibold text-green-700">
    {formSuccess}
  </p>
)}          
  <Button
  onClick={handleSubmitRequest}
  disabled={isSubmitting}
  className="mt-6 w-full rounded-full bg-pink-600 py-6 text-base hover:bg-pink-700 disabled:opacity-60"
>
  {isSubmitting ? "Sending..." : "Submit Request"}
  <WandSparkles className="ml-2" size={18} />
</Button>
              </CardContent>
            </Card>
          </div>
        </section>
        <div className="group fixed bottom-6 right-6 z-50">
  <div className="absolute right-20 top-1/2 hidden -translate-y-1/2 whitespace-nowrap rounded-full bg-green-500 px-4 py-2 text-sm font-semibold text-white shadow-lg group-hover:block">
  WhatsApp Us
</div>

  <a
    href="https://wa.me/1234567890?text=Hi%20Abby!%20I%20am%20interested%20in%20balloon%20decor%20for%20my%20party%20,%20could%20you%20please%20provide%20me%20more%20information%20about%20your%20services."
    target="_blank"
    rel="noopener noreferrer"
    className="flex h-16 w-16 items-center justify-center rounded-full bg-green-500 text-white shadow-2xl transition hover:scale-110 hover:bg-green-600"
  >
    <FaWhatsapp size={34} />
  </a>
</div>
      </main>

      <footer className="bg-slate-950 px-4 pb-10 text-center text-sm text-slate-400 sm:px-6 lg:px-8">
    
        <div className="mx-auto max-w-7xl border-t border-white/10 pt-8">
          <p>© 2026 Abby’s Events. All Rights Reserved. </p>
        </div>
      </footer>
    </div>
  );
}
