export default function ContactPage() {
  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold mb-4 text-center">Contact Us</h2>
      <p className="text-lg text-center mb-6">
        Have questions about our products or your order? We’re here to help!
      </p>

      {/* Contact Form */}
      <form className="space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-2 border rounded"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full p-2 border rounded"
        />
        <textarea
          placeholder="Your Message"
          rows={4}
          className="w-full p-2 border rounded"
        />
        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Send Message
        </button>
      </form>

      {/* Contact Info */}
      <div className="mt-8 text-center">
        <p className="font-semibold">Or reach us at:</p>
        <p>Email: support@shopeasy.com</p>
        <p>Phone: +92 300 1234567</p>
        <p>Address: 45 Market Road, Shop City</p>
      </div>
    </div>
  );
}
