// src/components/FAQ.tsx
import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Plus, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const faqs = [
    {
      question: "What is the minimum investment amount?",
      answer:
        "Start your investment journey with just ₹36 lakhs for a commercial unit that offering up to 18%* annual returns.",
    },
    {
      question: "How many Payment options are available?",
      answer:
        "You can choose between two payment options – a single payment or a monthly installment plan. Pick the one that suits you best.",
    },
    {
      question: "How does the installment plan work?",
      answer:
        "You can opt for a flexible installment plan where you make monthly payments for a set duration. Once all installments are completed, you start receiving a fixed rental income every month thereafter.",
    },
    {
      question: "Are returns guaranteed and secure?",
      answer:
        "Yes, we guarantee uninterrupted rental income regardless of occupancy, backed by our comprehensive tenant management and legal compliance.",
    },
    {
      question: "Can NRIs invest in this project?",
      answer:
        "Absolutely. NRIs can invest subject to FEMA compliance, with our team providing complete documentation support through our secure platform.",
    },
    {
      question: "Who handles property management?",
      answer:
        "Our professional facility management team handles everything - tenant relations, maintenance, legal compliance - ensuring truly passive income for you.",
    },
    {
      question: "What legal documentation is provided?",
      answer:
        "You receive comprehensive legal documents defining your ownership rights, terms, and obligations, all reviewed by legal professionals for complete transparency.",
    },
  ];

  // Split FAQs into two columns
  const leftColumnFaqs = faqs.slice(0, Math.ceil(faqs.length / 2));
  const rightColumnFaqs = faqs.slice(Math.ceil(faqs.length / 2));

  return (
    <div 
      ref={sectionRef}
      className="min-h-screen bg-gradient-to-br from-gray-50 to-white py-20 relative overflow-hidden"
    >
      <div className="container-professional relative z-10">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 
            className={`text-5xl md:text-7xl font-bold mb-8 text-gray-900 transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
            style={{ fontFamily: 'Georgia, serif' }}
          >
            FAQ's
          </h1>
          <div 
            className={`w-24 h-1 bg-gradient-to-r from-amber-500 to-orange-500 mx-auto mb-12 transition-all duration-1000 delay-300 ${
              isVisible ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"
            }`}
          ></div>
        </div>

        {/* Two Column FAQ Layout */}
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left Column */}
            <div className="space-y-6">
              {leftColumnFaqs.map((faq, index) => (
                <div
                  key={index}
                  className={`transition-all duration-1000 ${
                    isVisible
                      ? "opacity-100 translate-x-0"
                      : "opacity-0 -translate-x-20"
                  }`}
                  style={{ transitionDelay: `${index * 200}ms` }}
                >
                  <div className="bg-white border-l-4 border-amber-500 shadow-md hover:shadow-lg transition-all duration-300 group">
                    <button
                      onClick={() => toggleFAQ(index)}
                      className="w-full text-left p-8"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="w-2 h-2 bg-amber-500 rounded-full flex-shrink-0"></div>
                          <h3 
                            className="text-xl font-semibold text-gray-800 group-hover:text-amber-600 transition-colors duration-300"
                            style={{ fontFamily: 'Arial, sans-serif' }}
                          >
                            {faq.question}
                          </h3>
                        </div>
                        <div
                          className={`w-8 h-8 rounded-full border-2 border-amber-500 flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                            openIndex === index
                              ? "bg-amber-500 text-white rotate-180"
                              : "bg-white text-amber-500 group-hover:bg-amber-500 group-hover:text-white"
                          }`}
                        >
                          {openIndex === index ? (
                            <Minus className="w-4 h-4" />
                          ) : (
                            <Plus className="w-4 h-4" />
                          )}
                        </div>
                      </div>

                      <div
                        className={`overflow-hidden transition-all duration-500 ease-in-out ${
                          openIndex === index
                            ? "max-h-96 opacity-100 mt-6"
                            : "max-h-0 opacity-0"
                        }`}
                      >
                        <div className="pl-6">
                          <div className="h-px bg-gradient-to-r from-amber-200 to-transparent mb-4"></div>
                          <p 
                            className="text-gray-600 leading-relaxed text-lg"
                            style={{ fontFamily: 'Arial, sans-serif' }}
                          >
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              {rightColumnFaqs.map((faq, index) => {
                const originalIndex = index + leftColumnFaqs.length;
                return (
                  <div
                    key={originalIndex}
                    className={`transition-all duration-1000 ${
                      isVisible
                        ? "opacity-100 translate-x-0"
                        : "opacity-0 translate-x-20"
                    }`}
                    style={{ transitionDelay: `${(index + leftColumnFaqs.length) * 200}ms` }}
                  >
                    <div className="bg-white border-l-4 border-amber-500 shadow-md hover:shadow-lg transition-all duration-300 group">
                      <button
                        onClick={() => toggleFAQ(originalIndex)}
                        className="w-full text-left p-8"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <div className="w-2 h-2 bg-amber-500 rounded-full flex-shrink-0"></div>
                            <h3 
                              className="text-xl font-semibold text-gray-800 group-hover:text-amber-600 transition-colors duration-300"
                              style={{ fontFamily: 'Arial, sans-serif' }}
                            >
                              {faq.question}
                            </h3>
                          </div>
                          <div
                            className={`w-8 h-8 rounded-full border-2 border-amber-500 flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                              openIndex === originalIndex
                                ? "bg-amber-500 text-white rotate-180"
                                : "bg-white text-amber-500 group-hover:bg-amber-500 group-hover:text-white"
                            }`}
                          >
                            {openIndex === originalIndex ? (
                              <Minus className="w-4 h-4" />
                            ) : (
                              <Plus className="w-4 h-4" />
                            )}
                          </div>
                        </div>

                        <div
                          className={`overflow-hidden transition-all duration-500 ease-in-out ${
                            openIndex === originalIndex
                              ? "max-h-96 opacity-100 mt-6"
                              : "max-h-0 opacity-0"
                          }`}
                        >
                          <div className="pl-6">
                            <div className="h-px bg-gradient-to-r from-amber-200 to-transparent mb-4"></div>
                            <p 
                              className="text-gray-600 leading-relaxed text-lg"
                              style={{ fontFamily: 'Arial, sans-serif' }}
                            >
                              {faq.answer}
                            </p>
                          </div>
                        </div>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* CTA Section - Original Content */}
        <div
          className={`mt-20 text-center transition-all duration-1000 delay-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="bg-white rounded-3xl shadow-xl border border-amber-100 p-10 md:p-12 max-w-2xl mx-auto">
            <div className="mb-2">
              <span className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                Ready to Invest?
              </span>
            </div>
            <h3 className="text-3xl font-bold mb-4 text-gray-900">
              Still have questions?
            </h3>
            <p className="text-gray-600 mb-8 leading-relaxed text-lg">
              Our investment consultants are here to help you make informed decisions about your financial future.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="flex-1 max-w-xs">
                <Button className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white px-8 py-4 text-base font-semibold rounded-xl transition-all duration-300 hover:transform hover:scale-105 shadow-lg hover:shadow-amber-500/25">
                  Contact Our Team
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/projects" className="flex-1 max-w-xs">
                <Button className="w-full bg-transparent border-2 border-amber-500 text-amber-600 hover:bg-amber-500 hover:text-white px-8 py-4 text-base font-semibold rounded-xl transition-all duration-300 hover:transform hover:scale-105">
                  View Projects
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;