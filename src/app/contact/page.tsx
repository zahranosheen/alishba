export default function Contact() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center text-center p-6">
      <h1 className="text-4xl font-bold text-blue-800 mb-4">Contact Us</h1>
      <p className="text-lg text-gray-700 max-w-2xl mb-6">
        Have questions about our computers or need technical support?  
        Get in touch with us using the details below or send us a message.
      </p>

      {/* ✅ Contact Info */}
      <div className="bg-white shadow-lg rounded-lg p-6 w-full max-w-md mb-6">
        <p className="text-gray-700 mb-2">📍 Address: 45 Tech Park, Lahore, Pakistan</p>
        <p className="text-gray-700 mb-2">📞 Phone: +92 321 4567890</p>
        <p className="text-gray-700 mb-4">📧 Email: support@techworld.com</p>
      </div>

      {/* ✅ Contact Form */}
      <form className="bg-white shadow-lg rounded-lg p-6 w-full max-w-md flex flex-col space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="p-2 border rounded-md"
          required
        />
        <input
          type="email"
          placeholder="Your Email"
          className="p-2 border rounded-md"
          required
        />
        <textarea
          placeholder="Your Message"
          rows={4}
          className="p-2 border rounded-md"
          required
        ></textarea>
        <button
          type="submit"
          className="bg-blue-700 text-white py-2 rounded-md hover:bg-blue-800"
        >
          Send Message
        </button>
      </form>
    </div>
  );
}
