import { useState } from "react";
import emailjs from "@emailjs/browser";

function Form() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    emailjs
      .send(
        import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
        {
          title: "Request to Join",
          email: email,
          message: message,
        },
        import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY
      )
      .then(
        () => {
          alert("Thank you. I will get back to you as soon as possible.");

          setIsSubmitting(false);
          setEmail("");
          setMessage("");
        },
        (error) => {
          setIsSubmitting(false);
          console.error(error);
          alert("Ahh, something went wrong. Please try again.");
        }
      );
  };

  return (
    <div className="bg-gray-900 z-1 flex-1 max-w-[400px] rounded-3xl p-8 border border-blue-500/30 shadow-2xl shadow-blue-500/20">
      <div className="text-center mb-8">
        <div className="w-12 h-12 mx-auto mb-4 bg-gradient-to-r from-blue-500 to-violet-500 rounded-full flex items-center justify-center">
          <svg
            className="w-6 h-6 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
            />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">Join Our Mission</h2>
        <p className="text-gray-400">Ready to explore the unknown?</p>
      </div>

      <div className="space-y-6">
        <div>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-0 py-3 bg-transparent border-0 border-b-2 border-blue-500/30 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors duration-300"
            placeholder="Email Address"
          />
        </div>

        <div>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={4}
            className="w-full px-0 py-3 bg-transparent border-0 border-b-2 border-blue-500/30 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors duration-300 resize-none"
            placeholder="Tell us about yourself..."
          />
        </div>

        <button
          onClick={handleSubmit}
          disabled={isSubmitting}
          className="w-full py-4 bg-gradient-to-r from-blue-500 to-violet-500 text-white font-semibold rounded-full hover:from-blue-600 hover:to-violet-600 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:transform-none"
        >
          {isSubmitting ? "Sending..." : "Launch Mission"}
        </button>
      </div>
    </div>
  );
}

export default Form;
