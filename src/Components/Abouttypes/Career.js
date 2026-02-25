import React, { useState, useEffect } from "react";
import { X, Upload, Check, AlertCircle, ChevronDown, ChevronUp, ArrowUpRight } from "lucide-react";
import { fetchJobs } from "../../api/content";

const Alert = ({ children, variant = "default", className = "" }) => {
  const baseStyles = "px-4 py-3 rounded-lg flex items-center gap-3";
  const variantStyles = {
    success: "bg-green-50 border border-green-200",
    error: "bg-red-50 border border-red-200",
    default: "bg-gray-50 border border-gray-200",
  };
  return (
    <div className={`${baseStyles} ${variantStyles[variant]} ${className}`}>
      {children}
    </div>
  );
};

const Career = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [selectedJobTitle, setSelectedJobTitle] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    resume: null,
  });
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [fileName, setFileName] = useState("");

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const data = await fetchJobs();
        setJobs(Array.isArray(data) ? data : []);
      } catch {
        setJobs([]);
      }
      setLoading(false);
    };
    load();
  }, []);

  const openApplicationForm = (jobTitle) => {
    setSelectedJobTitle(jobTitle || "");
    setFormOpen(true);
    setSuccessMessage("");
    setErrorMessage("");
  };

  const closeForm = () => {
    setFormOpen(false);
    setSelectedJobTitle("");
    setFormData({ name: "", email: "", phone: "", resume: null });
    setFileName("");
  };

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData({ ...formData, [id]: value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setErrorMessage("File size should be less than 5MB");
        return;
      }
      setFormData({ ...formData, resume: file });
      setFileName(file.name);
      setErrorMessage("");
    }
  };

  const removeFile = () => {
    setFormData({ ...formData, resume: null });
    setFileName("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage("");

    const formDataToSend = new FormData();
    formDataToSend.append("name", formData.name);
    formDataToSend.append("email", formData.email);
    formDataToSend.append("phone", formData.phone);
    if (formData.resume) formDataToSend.append("resume", formData.resume);
    if (selectedJobTitle) formDataToSend.append("jobTitle", selectedJobTitle);

    try {
      const apiUrl = process.env.REACT_APP_API_URL || "http://localhost:5000";
      const response = await fetch(`${apiUrl}/send-email/career`, {
        method: "POST",
        body: formDataToSend,
      });

      const data = await response.json();

      if (response.ok) {
        setSuccessMessage("Application submitted successfully! We'll contact you soon.");
        setFormData({ name: "", email: "", phone: "", resume: null });
        setFileName("");
        setTimeout(() => {
          closeForm();
        }, 2000);
      } else {
        setErrorMessage(data.error || "Error submitting the application. Please try again.");
      }
    } catch (error) {
      console.error("Error:", error);
      setErrorMessage("Network error. Please check your connection and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const contactEmail = "hello@artihcus.com";

  return (
    <div className="min-h-screen bg-white flex">
      {/* Left sidebar - Our Open Roles */}
      <div className="w-full lg:w-[380px] shrink-0 bg-[#faf8f6] border-r border-gray-200 py-12 px-8 lg:px-12">
        <h1 className="text-3xl lg:text-4xl font-bold text-[#0d4f4f] leading-tight mb-6">
          Our Open
          <br />
          Roles
        </h1>
        <p className="text-gray-500 text-sm uppercase tracking-wide mb-2">Or contact us with</p>
        <a
          href={`mailto:${contactEmail}`}
          className="text-[#c45c26] hover:underline font-medium"
        >
          {contactEmail}
        </a>
      </div>

      {/* Right - Job listings */}
      <div className="flex-1 py-12 px-6 lg:px-12 overflow-auto">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-10 h-10 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : jobs.length === 0 ? (
          <div className="text-center py-20 text-gray-500">
            <p className="text-lg">No open roles at the moment.</p>
            <p className="mt-2">Check back later or reach out to us at {contactEmail}.</p>
            <button
              type="button"
              onClick={() => openApplicationForm("")}
              className="mt-6 px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors inline-flex items-center gap-2"
            >
              Join our team
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <ul className="divide-y divide-gray-200">
            {jobs.map((job) => {
              const id = job._id || job.id;
              const isExpanded = expandedId === id;
              return (
                <li key={id} className="py-8 first:pt-0">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <p className="text-[#2a9d9d] text-xs font-medium uppercase tracking-wide mb-1">
                        Open roles
                      </p>
                      <h2 className="text-2xl font-bold text-[#0d4f4f] mb-2">{job.title}</h2>
                      <p className="text-gray-500 text-sm">
                        {job.employmentType || "Full Time"}
                        {(job.salaryRange || job.location) && " · "}
                        {job.salaryRange && `${job.salaryRange}`}
                        {job.salaryRange && job.location && " · "}
                        {job.location}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setExpandedId(isExpanded ? null : id)}
                        className="p-2 rounded-full border border-gray-300 text-gray-500 hover:bg-gray-100 transition-colors"
                        aria-label={isExpanded ? "Collapse" : "Expand"}
                      >
                        {isExpanded ? (
                          <ChevronUp className="w-5 h-5" />
                        ) : (
                          <ChevronDown className="w-5 h-5" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => openApplicationForm(job.title)}
                        className="px-5 py-2.5 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors inline-flex items-center gap-2 text-sm font-medium"
                      >
                        Join our team
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  {isExpanded && job.description && (
                    <div className="mt-4 pl-0 text-gray-600 text-sm leading-relaxed whitespace-pre-wrap">
                      {job.description}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Application form modal */}
      {formOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-8">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-orange-600">Join Our Team</h2>
                  {selectedJobTitle && (
                    <p className="text-gray-600 mt-1">Applying for: {selectedJobTitle}</p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={closeForm}
                  className="p-2 rounded-lg hover:bg-gray-100 text-gray-500"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {successMessage && (
                <Alert variant="success" className="mb-6">
                  <Check className="h-4 w-4 text-green-600 shrink-0" />
                  <span className="text-green-800">{successMessage}</span>
                </Alert>
              )}

              {errorMessage && (
                <Alert variant="error" className="mb-6">
                  <AlertCircle className="h-4 w-4 text-red-600 shrink-0" />
                  <span className="text-red-800">{errorMessage}</span>
                </Alert>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-1">
                  <label htmlFor="name" className="text-sm font-medium text-gray-700">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="John Doe"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="email" className="text-sm font-medium text-gray-700">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="john@example.com"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="phone" className="text-sm font-medium text-gray-700">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="+1 (555) 000-0000"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="resume" className="text-sm font-medium text-gray-700">
                    Resume (PDF or Word)
                  </label>
                  {!fileName ? (
                    <div className="relative w-full px-4 py-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-orange-500 transition-colors">
                      <input
                        type="file"
                        id="resume"
                        accept=".pdf,.doc,.docx"
                        onChange={handleFileChange}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        required
                      />
                      <div className="text-center pointer-events-none">
                        <Upload className="mx-auto h-6 w-6 text-gray-400" />
                        <p className="mt-1 text-sm text-gray-500">Click to upload (PDF or Word, max 5MB)</p>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg border border-orange-200">
                      <span className="text-sm text-gray-600 truncate">{fileName}</span>
                      <button
                        type="button"
                        onClick={removeFile}
                        className="p-1 hover:bg-orange-100 rounded-full"
                      >
                        <X className="h-4 w-4 text-gray-500" />
                      </button>
                    </div>
                  )}
                </div>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-orange-600 text-white py-3 rounded-lg hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    "Submit Application"
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Career;
