import { useState, useEffect } from "react";
import { CgSpinner } from "react-icons/cg";

function EnquiryForm({ modelName, onClose }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [model, setModel] = useState(modelName || "");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setModel(modelName);
  }, [modelName]);

  const pattern = /^[6-9][0-9]{9}$/;

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    // API / Firebase call here

    setTimeout(() => {
      setLoading(false);
      onClose(); // close popup after submit
      alert("Enquiry submitted successfully");
    }, 1000);
  };

  return (
    <div className="bg-white rounded-xl p-6 w-full max-w-md relative">
      {/* CLOSE */}
      <button
        onClick={onClose}
        className="absolute top-3 right-4 text-xl font-bold"
      >
        ✕
      </button>

      <p className="font-semibold text-xl mb-5">Get On Road Price</p>

      <form onSubmit={handleSubmit}>
        {/* NAME */}
        <div className="mt-3">
          <label>Name *</label>
          <input
            type="text"
            className="border w-full rounded p-2"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        {/* EMAIL */}
        <div className="mt-3">
          <label>Email</label>
          <input
            type="email"
            className="border w-full rounded p-2"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        {/* MOBILE */}
        <div className="mt-3">
          <label>Mobile *</label>
          <input
            type="text"
            className="border w-full rounded p-2"
            value={phone}
            maxLength="10"
            onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
            required
          />
          {!pattern.test(phone) && phone.length === 10 && (
            <small className="text-red-500">Invalid phone number</small>
          )}
        </div>

        {/* MODEL (AUTO FILLED) */}
        <div className="mt-3">
          <label>Model</label>
          <input
            type="text"
            value={model}
            readOnly
            className="border w-full rounded p-2 bg-gray-100"
          />
        </div>

        {/* SUBMIT */}
        <button
          disabled={!pattern.test(phone)}
          className="bg-red-600 text-white w-full mt-5 py-2 rounded"
        >
          {loading ? (
            <CgSpinner className="animate-spin mx-auto" />
          ) : (
            "Submit"
          )}
        </button>
      </form>
    </div>
  );
}

export default EnquiryForm;
