import { type FormEvent, useState } from "react";
import { Review } from "./Sandbox";

type ReviewFormProps = {
  onSubmit: (review: Review) => void;
};

const Form = ({ onSubmit }: ReviewFormProps) => {
  const [email, setEmail] = useState("");
  const [rating, setRating] = useState("");
  const [text, setText] = useState("");
  const [textError, setTextError] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (text.length >= 10) {
      const newReview = { email, rating, text };
      onSubmit(newReview);
      setEmail("");
      setRating("");
      setText("");
      setTextError("");
    } else {
      setTextError("Review must be at least 10 characters long");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 mb-8">
      {/* email input */}
      <div>
        <label htmlFor="email" className="block mb-2">
          Email
        </label>
        <input
          type="email"
          id="email"
          value={email}
          className="w-full border p-2 rounded"
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setEmail(e.target.value)
          }
          required
        />
      </div>

      {/* rating */}
      <div>
        <label htmlFor="rating" className="block mb-2">
          Rating
        </label>
        <select
          id="rating"
          value={rating}
          onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
            setRating(e.target.value)
          }
          className="w-full border p-2 rounded"
          required
        >
          <option value="">Select Rating</option>
          {[5, 4, 3, 2, 1].map((num) => (
            <option key={num} value={num}>
              {num} star{num !== 1 ? "s" : ""}
            </option>
          ))}
        </select>
      </div>

      {/* review */}
      <div>
        <label htmlFor="text" className="block mb-2">
          Your Review
        </label>
        <textarea
          id="text"
          value={text}
          className="w-full border p-2 rounded"
          rows={4}
          onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
            setText(e.target.value)
          }
          required
        />
        {textError && <p className="text-red-500 mt-1 text-sm">{textError}</p>}
      </div>

      <button
        type="submit"
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Submit Review
      </button>
    </form>
  );
};
export default Form;
