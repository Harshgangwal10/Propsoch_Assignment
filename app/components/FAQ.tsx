'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqs = [
    {
      question: 'What services does Propsoch offer?',
      answer: 'Propsoch provides comprehensive real estate advisory services including property consultation, investment advisory, legal assistance, and home loan guidance. We help you find the right property, negotiate better deals, and ensure a smooth transaction process.'
    },
    {
      question: 'How much do your services cost?',
      answer: 'Our pricing is flexible and depends on the service package you choose. We offer Basic (₹999/month), Pro (₹2,499/month), and Enterprise (₹4,999/month) plans. Contact us for a personalized quote based on your specific needs.'
    },
    {
      question: 'Do you operate in all cities?',
      answer: 'We currently operate in 15+ major cities across India. Our expert advisors provide local market insights and personalized guidance. If your city isn\'t listed, we can still assist with remote consultation.'
    },
    {
      question: 'How do I get started?',
      answer: 'Getting started is easy! Simply book an appointment through our website or contact us directly. Our team will assess your requirements and assign a dedicated advisor to guide you through the entire process.'
    },
    {
      question: 'What makes Propsoch different from other real estate consultants?',
      answer: 'Unlike traditional brokers, we focus on advisory services with zero hidden charges. Our data-driven approach, experienced team, and end-to-end support ensure you make informed decisions and get the best value for your investment.'
    },
    {
      question: 'Do you provide post-purchase support?',
      answer: 'Yes, we offer comprehensive post-purchase assistance including property management guidance, renovation advice, and ongoing market updates to help you maximize your property\'s value.'
    }
  ];

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          <p className="text-xl text-gray-600">Find answers to common questions about our services</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-gray-50 rounded-lg border border-gray-200">
              <button
                className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-100 transition-colors"
                onClick={() => toggleFAQ(index)}
              >
                <span className="text-lg font-semibold text-gray-900">{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="w-5 h-5 text-gray-500" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-500" />
                )}
              </button>
              {openIndex === index && (
                <div className="px-6 pb-4">
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
