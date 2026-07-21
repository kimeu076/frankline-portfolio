"use client";

export default function ContactForm() {
  return (
    <form className="bg-white rounded-3xl shadow-xl border border-slate-200 p-8 space-y-6">

      <input
        type="text"
        placeholder="Your Name"
        className="w-full border rounded-xl p-4 outline-none focus:border-blue-600"
      />

      <input
        type="email"
        placeholder="Email Address"
        className="w-full border rounded-xl p-4 outline-none focus:border-blue-600"
      />

      <input
        type="text"
        placeholder="Subject"
        className="w-full border rounded-xl p-4 outline-none focus:border-blue-600"
      />

      <textarea
        rows={6}
        placeholder="Tell me about your project..."
        className="w-full border rounded-xl p-4 outline-none resize-none focus:border-blue-600"
      />

      <button
        className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-4 font-semibold transition-all"
      >
        Send Message
      </button>

    </form>
  );
}