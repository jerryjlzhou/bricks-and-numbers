"use client";

import { Mail, Phone, MapPin } from "lucide-react";
import Button from "../ui/Button";
import Input from "../ui/Input";

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4 tracking-tight">Get In Touch</h2>
          <p className="text-gray-500 text-lg">Have questions? We&apos;d love to hear from you.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <div className="space-y-6">
            {[
              { icon: <Mail className="h-5 w-5" />, label: "Email", value: "hello@bricksandnumbers.com.au" },
              { icon: <Phone className="h-5 w-5" />, label: "Phone", value: "+61 2 9385 0000" },
              { icon: <MapPin className="h-5 w-5" />, label: "Address", value: "UNSW Sydney, Kensington NSW 2052" },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-4">
                <div className="w-12 h-12 bg-navy/5 rounded-xl flex items-center justify-center text-navy">{item.icon}</div>
                <div>
                  <p className="font-semibold text-navy">{item.label}</p>
                  <p className="text-gray-500 text-sm">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
          <form onSubmit={(e) => { e.preventDefault(); alert("Message sent! (Demo)"); }} className="bg-white rounded-2xl border border-gray-200 p-8 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Input label="First Name" placeholder="John" />
              <Input label="Last Name" placeholder="Smith" />
            </div>
            <Input label="Email" type="email" placeholder="john@example.com" />
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
              <textarea
                rows={4}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-navy/50"
                placeholder="How can we help?"
              />
            </div>
            <Button type="submit" className="w-full">Send Message</Button>
          </form>
        </div>
      </div>
    </section>
  );
}
