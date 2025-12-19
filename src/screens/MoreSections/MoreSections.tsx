import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { AccordionItem } from "../../components/ui/accordion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

export const MoreSections: React.FC = () => {
  const location = useLocation();
  const [activeTestimonial, setActiveTestimonial] = useState(1);
  const [activeFaq, setActiveFaq] = useState<number | null>(7);
  const [pricingPeriod, setPricingPeriod] = useState<"monthly" | "yearly">("monthly");

  useEffect(() => {
    if (location.hash) {
      const element = document.querySelector(location.hash);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 100);
      }
    }
  }, [location.hash]);

  const testimonials = [
    {
      text: "Designers need to have a strong understanding of the principles of design in order to create effective solutions. They must also be aware of the latest trends and technologies so that they can stay ahead of the curve.",
      name: "Jane Doe",
      title: "CEO of Inkyy.com",
      rating: 5,
      avatar: "/group-108.png",
    },
    {
      text: "Designers need to have a strong understanding of the principles of design in order to create effective solutions. They must also be aware of the latest trends and technologies so that they can stay ahead of the curve.",
      name: "Jane Doe",
      title: "CEO of Inkyy.com",
      rating: 5,
      avatar: "/group-108.png",
    },
    {
      text: "Designers need to have a strong understanding of the principles of design in order to create effective solutions. They must also be aware of the latest trends and technologies so that they can stay ahead of the curve.",
      name: "Jane Doe",
      title: "CEO of Inkyy.com",
      rating: 2,
      avatar: "/group-108.png",
    },
  ];

  const faqItems = [
    { question: "How to use this template?", answer: "" },
    { question: "What is your refund policy?", answer: "" },
    { question: "How to Use this Template?", answer: "" },
    { question: "Best web design agency ever is?", answer: "" },
    { question: "How can i order web design services?", answer: "" },
    { question: "What are your shipping rates?", answer: "" },
    { question: "How can I track my order?", answer: "" },
    { question: "I received the wrong item, what do I do?", answer: "" },
    { question: "What are benefits of this template?", answer: "" },
    {
      question: "How promote the product?",
      answer: "A good design is not only aesthetically pleasing, but also functional. It should be able to solve the problem good design is not only aesthetically pleasing, but also functional.",
    },
  ];

  const pricingPlans = [
    {
      name: "Silver Package",
      price: { monthly: 40, yearly: 400 },
      icon: "💎",
      features: [
        "100 + Free Template",
        "10 Team Members",
        "Priority Support",
        "Premium Features",
        "50 Integrations",
      ],
    },
    {
      name: "Golden Package",
      price: { monthly: 70, yearly: 700 },
      icon: "💎",
      features: [
        "100 + Free Template",
        "10 Team Members",
        "Priority Support",
        "Premium Features",
        "50 Integrations",
      ],
    },
    {
      name: "Premium Package",
      price: { monthly: 120, yearly: 1200 },
      icon: "💎",
      features: [
        "100 + Free Template",
        "10 Team Members",
        "Priority Support",
        "Premium Features",
        "50 Integrations",
      ],
    },
  ];


  const handleFaqToggle = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="bg-black min-h-screen w-full">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden" id="features">
        {/* Background blurry circles */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-1/4 w-96 h-96 bg-gray-900 rounded-full blur-3xl opacity-30"></div>
          <div className="absolute top-1/2 left-1/3 w-96 h-96 bg-gray-800 rounded-full blur-3xl opacity-30"></div>
          <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-gray-900 rounded-full blur-3xl opacity-30"></div>
          <div className="absolute top-1/3 right-1/3 w-96 h-96 bg-gray-800 rounded-full blur-3xl opacity-30"></div>
        </div>

        <div className="relative z-10 text-center">
          <h1 className="text-6xl md:text-8xl font-bold text-white mb-8">More Features</h1>
          <Button
            className="bg-gradient-to-r from-pink-400 to-purple-500 text-white px-8 py-6 text-lg rounded-lg hover:opacity-90"
          >
            Get Started
          </Button>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-4 md:px-8 scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-12">
            Testimonials
          </h2>

          <div className="relative">
            <div className="flex overflow-hidden relative h-[400px]">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className={`min-w-full transition-all duration-500 absolute inset-0 ${
                    index === activeTestimonial
                      ? "translate-x-0 opacity-100"
                      : index < activeTestimonial
                      ? "-translate-x-full opacity-0"
                      : "translate-x-full opacity-0"
                  }`}
                >
                  <div className="bg-[#1F1F1F] rounded-2xl p-8 max-w-4xl mx-auto h-full flex flex-col justify-center">
                    <p className="text-white text-lg mb-6 leading-relaxed">
                      {testimonial.text}
                    </p>
                    <div className="border-t border-gray-700 pt-6"></div>
                    <div className="flex items-center gap-4 mt-6">
                      <img
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        className="w-16 h-16 rounded-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'%3E%3Crect width='64' height='64' fill='%23999'/%3E%3C/svg%3E";
                        }}
                      />
                      <div className="flex-1">
                        <h3 className="text-white font-bold text-lg">{testimonial.name}</h3>
                        <p className="text-gray-400 text-sm">{testimonial.title}</p>
                      </div>
                      <div className="flex gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-5 h-5 ${
                              i < testimonial.rating
                                ? "fill-yellow-400 text-yellow-400"
                                : "text-gray-600"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation arrows */}
            <button
              onClick={prevTestimonial}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-[#1F1F1F] p-2 rounded-full text-white hover:bg-[#2A2A2A]"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={nextTestimonial}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-[#1F1F1F] p-2 rounded-full text-white hover:bg-[#2A2A2A]"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Pagination dots */}
            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTestimonial(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === activeTestimonial
                      ? "bg-purple-500 w-8"
                      : "bg-gray-700"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 px-4 md:px-8 bg-black scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-12">
            Frequently Asked Questions
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {faqItems.map((item, index) => (
              <AccordionItem
                key={index}
                question={item.question}
                answer={item.answer}
                isOpen={activeFaq === index}
                onToggle={() => handleFaqToggle(index)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Download Cards Section */}
      <section className="py-20 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Light Mode Card */}
            <div className="relative rounded-2xl p-8 bg-gradient-to-br from-pink-400 via-purple-500 to-purple-600 overflow-hidden">
              <div className="absolute inset-0 opacity-10">
                <svg className="w-full h-full" viewBox="0 0 400 400">
                  <path
                    d="M 0 200 Q 100 100 200 200 T 400 200"
                    stroke="white"
                    strokeWidth="2"
                    fill="none"
                  />
                  <path
                    d="M 0 300 Q 150 200 300 300"
                    stroke="white"
                    strokeWidth="2"
                    fill="none"
                  />
                </svg>
              </div>
              <div className="relative z-10">
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
                  We're here to guide and help you at all times
                </h3>
                <p className="text-white/90 text-lg mb-8">
                  A good design is not only aesthetically pleasing, but also functional.
                </p>
                <Button className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-900">
                  Download
                </Button>
              </div>
            </div>

            {/* Dark Mode Card */}
            <div className="relative rounded-2xl p-8 bg-[#1F1F1F] overflow-hidden">
              <div className="absolute inset-0 opacity-10">
                <svg className="w-full h-full" viewBox="0 0 400 400">
                  <path
                    d="M 0 200 Q 100 100 200 200 T 400 200"
                    stroke="white"
                    strokeWidth="2"
                    fill="none"
                  />
                  <path
                    d="M 0 300 Q 150 200 300 300"
                    stroke="white"
                    strokeWidth="2"
                    fill="none"
                  />
                </svg>
              </div>
              <div className="relative z-10">
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
                  We're here to guide and help you at all times
                </h3>
                <p className="text-white/90 text-lg mb-8">
                  A good design is not only aesthetically pleasing, but also functional.
                </p>
                <Button className="bg-gradient-to-r from-pink-400 to-purple-500 text-white px-6 py-3 rounded-lg hover:opacity-90">
                  Download
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4 md:px-8 scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white">Pricing</h2>
            <div className="flex items-center gap-4 bg-[#1F1F1F] rounded-lg p-1">
              <button
                onClick={() => setPricingPeriod("monthly")}
                className={`px-6 py-2 rounded-md transition-all ${
                  pricingPeriod === "monthly"
                    ? "bg-gradient-to-r from-pink-400 to-purple-500 text-white"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setPricingPeriod("yearly")}
                className={`px-6 py-2 rounded-md transition-all ${
                  pricingPeriod === "yearly"
                    ? "bg-gradient-to-r from-pink-400 to-purple-500 text-white"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                Yearly
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <div
                key={index}
                className="bg-[#1F1F1F] rounded-2xl p-8 flex flex-col"
              >
                <div className="w-16 h-16 rounded-full bg-[#2A2A2A] flex items-center justify-center mb-6 text-2xl">
                  {plan.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-6">{plan.name}</h3>
                <ul className="space-y-4 mb-8 flex-1">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-gray-300">
                      <span className="text-green-500">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-white">
                    ${plan.price[pricingPeriod]}
                  </span>
                  <span className="text-gray-400 ml-2">/mo</span>
                </div>
                <Button className="w-full bg-gradient-to-r from-pink-400 to-purple-500 text-white py-3 rounded-lg hover:opacity-90">
                  Signup Now
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Register Section */}
      <section id="register" className="py-20 px-4 md:px-8 scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Form Section */}
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Register</h2>
              <p className="text-gray-400 text-lg mb-8">
                A good design is not only aesthetically pleasing, but also functional.
              </p>

              <div className="space-y-4 mb-6">
                <Input
                  type="text"
                  placeholder="Full Name"
                  className="bg-[#1F1F1F] border-gray-700 text-white placeholder:text-gray-500 rounded-lg h-12"
                />
                <Input
                  type="email"
                  placeholder="Your Email"
                  className="bg-[#1F1F1F] border-gray-700 text-white placeholder:text-gray-500 rounded-lg h-12"
                />
                <Input
                  type="password"
                  placeholder="Password"
                  className="bg-[#1F1F1F] border-gray-700 text-white placeholder:text-gray-500 rounded-lg h-12"
                />
                <Input
                  type="password"
                  placeholder="Repeat Password"
                  className="bg-[#1F1F1F] border-gray-700 text-white placeholder:text-gray-500 rounded-lg h-12"
                />
              </div>

              <Button className="w-full bg-gradient-to-r from-pink-400 to-purple-500 text-white py-3 rounded-lg mb-6 hover:opacity-90">
                Signup Now
              </Button>

              <div className="grid grid-cols-2 gap-4">
                <Button className="bg-[#1F1F1F] border border-gray-700 text-white py-3 rounded-lg hover:bg-[#2A2A2A] flex items-center justify-center gap-2">
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path
                      fill="currentColor"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="currentColor"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="currentColor"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="currentColor"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                  Register with Google
                </Button>
                <Button className="bg-[#1F1F1F] border border-gray-700 text-white py-3 rounded-lg hover:bg-[#2A2A2A] flex items-center justify-center gap-2">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                  Register with Twitter
                </Button>
              </div>
            </div>

            {/* Team Images */}
            <div className="relative rounded-2xl overflow-hidden bg-[#1F1F1F] min-h-[500px] flex items-center justify-center">
              <img
                src="/team.png"
                alt="Team"
                className="object-cover w-full h-full"
                style={{ minHeight: "500px" }}
              />
              <div className="absolute inset-0 bg-black/20"></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
