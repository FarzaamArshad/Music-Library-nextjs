"use client"
import { Meteors } from "@/components/ui/meteors";
function ContactCard({
  title,
  value,
}: {
  title: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-6 text-center hover:border-violet-400 transition">
      <h3 className="text-lg font-semibold mb-2">
        {title}
      </h3>
      <p className="text-neutral-400">
        {value}
      </p>
    </div>
  );
}
function page() {
  return (
   
       <div className="pt-36 pb-20 px-6 max-w-7xl mx-auto">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-bold">
          Contact Us
        </h1>
        <p className="mt-4 text-neutral-400 max-w-2xl mx-auto">
          Have questions about courses, collaborations, or support?
          We’d love to hear from you 🎶
        </p>
      </div>

      {/* Contact Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
        <ContactCard
          title="Email Us"
          value="farzaamarshad@gmail.com"
        />
        <ContactCard
          title="Call Us"
          value="+92 (309) 7942536"
        />
        <ContactCard
          title="Collaborations"
          value="musiclibrary@gmail.com"
        />
      </div>

      {/* Contact Form */}
      <div className="max-w-3xl mx-auto bg-neutral-900 border border-neutral-800 rounded-2xl p-8">
        <h2 className="text-2xl font-semibold mb-6 text-center">
          Send Us a Message
        </h2>

        <form className="space-y-6">
          
          <input
            type="text"
            placeholder="Your Name"
            className="w-full rounded-lg bg-black border border-neutral-700 px-4 py-3 focus:outline-none focus:border-teal-500"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full rounded-lg bg-black border border-neutral-700 px-4 py-3 focus:outline-none focus:border-teal-500"
          />

          <textarea
            placeholder="Your Message"
            rows={5}
            className="w-full rounded-lg bg-black border border-neutral-700 px-4 py-3 focus:outline-none focus:border-teal-500"
          />

          <button
            type="submit"
            className="w-full rounded-lg bg-white hover:bg-violet-400 transition px-6 py-3 font-semibold text-black"
          >
            Send Message →
          </button>
           <Meteors number={500} />
        </form>
      </div>
    </div>
    
    
  )
}

export default page
