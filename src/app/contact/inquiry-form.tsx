
"use client";

import type { FormEvent } from "react";

export default function InquiryForm() {
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = "Hello Meer Sons Group, I would like to inquire about your services.\nName: " +
      data.get("name") + "\nPhone: " + data.get("phone") +
      "\nService: " + data.get("service") + "\nMessage: " + data.get("message");
    window.location.href = "https://wa.me/923452519696?text=" + encodeURIComponent(message);
  }

  const field = "w-full border border-gray-300 bg-white px-4 py-3 outline-none focus:border-[#d4af37]";

  return (
    <form onSubmit={submit} className="space-y-5">
      <label className="block">Full Name
        <input name="name" required className={field} />
      </label>
      <label className="block">Phone Number
        <input name="phone" type="tel" required className={field} />
      </label>
      <label className="block">Select Service
        <select name="service" required className={field}>
          <option>Real Estate</option>
          <option>Construction</option>
          <option>Development Projects</option>
          <option>Property Sale & Purchase</option>
          <option>Property Rental</option>
          <option>E-Commerce</option>
        </select>
      </label>
      <label className="block">Your Message
        <textarea name="message" rows={4} required className={field} />
      </label>
      <button type="submit" className="w-full bg-[#d4af37] px-7 py-4 font-bold text-black">
        Continue to WhatsApp
      </button>
    </form>
  );
}
