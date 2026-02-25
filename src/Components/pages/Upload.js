import React, { useState, useEffect, useCallback } from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import {
  fetchEvents,
  fetchNews,
  fetchBlogs,
  fetchJobs,
  fetchSiteContentList,
  createEvent,
  updateEvent,
  deleteEvent,
  createNews,
  updateNews,
  deleteNews,
  createBlog,
  updateBlog,
  deleteBlog,
  createJob,
  updateJob,
  deleteJob,
  createOrUpdateSiteContent,
  deleteSiteContentByKey,
  getContentApiUrl,
} from "../../api/content";

function CmsPanel({ list, getContentApiUrl, onSave, onDelete }) {
  const [form, setForm] = React.useState({ key: "", value: "", type: "image", label: "", category: "general" });
  const [file, setFile] = React.useState(null);
  const [editingKey, setEditingKey] = React.useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const key = (form.key || editingKey || "").trim().replace(/\s+/g, "_");
    if (!key) return;
    const fd = new FormData();
    fd.append("key", key);
    fd.append("type", form.type);
    fd.append("category", form.category || "general");
    fd.append("label", form.label || key);
    if (form.type === "image" && file) fd.append("file", file);
    if (form.value) fd.append("value", form.value);
    onSave(fd);
    setForm({ key: "", value: "", type: "image", label: "", category: "general" });
    setFile(null);
    setEditingKey(null);
  };

  const handleEdit = (item) => {
    setForm({ key: item.key, value: item.value, type: item.type || "image", label: item.label || item.key, category: item.category || "general" });
    setEditingKey(item.key);
    setFile(null);
  };

  return (
    <div className="space-y-8">
      <h3 className="text-xl font-bold">Site Content (Logos &amp; Section Images)</h3>
      <form onSubmit={handleSubmit} className="p-4 bg-white rounded-lg shadow space-y-4 max-w-xl">
        <input
          type="text"
          placeholder="Key (e.g. header_logo)"
          value={editingKey || form.key}
          onChange={(e) => setForm((p) => ({ ...p, key: e.target.value }))}
          className="w-full px-4 py-2 border rounded-lg"
          disabled={!!editingKey}
        />
        <input
          type="text"
          placeholder="Label (optional)"
          value={form.label}
          onChange={(e) => setForm((p) => ({ ...p, label: e.target.value }))}
          className="w-full px-4 py-2 border rounded-lg"
        />
        <select value={form.type} onChange={(e) => setForm((p) => ({ ...p, type: e.target.value }))} className="w-full px-4 py-2 border rounded-lg">
          <option value="image">Image</option>
          <option value="text">Text</option>
          <option value="link">Link</option>
        </select>
        {form.type === "image" ? (
          <input type="file" accept="image/*" onChange={(e) => setFile(e.target.files?.[0] || null)} className="block w-full text-sm border rounded-lg" />
        ) : (
          <input
            type="text"
            placeholder="Value"
            value={form.value}
            onChange={(e) => setForm((p) => ({ ...p, value: e.target.value }))}
            className="w-full px-4 py-2 border rounded-lg"
          />
        )}
        <div className="flex gap-2">
          <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded-lg">Save</button>
          {editingKey && (
            <button type="button" onClick={() => { setEditingKey(null); setForm({ key: "", value: "", type: "image", label: "", category: "general" }); setFile(null); }} className="px-4 py-2 bg-gray-300 rounded-lg">Cancel</button>
          )}
        </div>
      </form>
      <ul className="space-y-3">
        {(list || []).map((item) => (
          <li key={item.key} className="p-4 bg-white rounded-lg shadow flex items-center justify-between gap-4">
            <div className="flex items-center gap-4 min-w-0">
              {item.type === "image" && item.value && (
                <img src={getContentApiUrl(item.value)} alt="" className="w-12 h-12 object-contain rounded border" />
              )}
              <div className="min-w-0">
                <p className="font-mono text-sm font-medium truncate">{item.key}</p>
                <p className="text-xs text-gray-500">{item.label || item.category}</p>
              </div>
            </div>
            <div className="flex gap-2 shrink-0">
              <button type="button" onClick={() => handleEdit(item)} className="px-3 py-1 bg-yellow-500 text-white rounded text-sm">Edit</button>
              <button type="button" onClick={() => onDelete(item.key)} className="px-3 py-1 bg-red-500 text-white rounded text-sm">Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

const Upload = () => {
  const [selectedPage, setSelectedPage] = useState("Events");
  const [formData, setFormData] = useState({
    id: null,
    name: "",
    description: "",
    date: "",
    images: [],
    imageFiles: [],
    title: "",
    category: "",
    content: "",
    employmentType: "Full Time",
    salaryRange: "",
    location: "",
    jobDescription: "",
  });
  const [dataStore, setDataStore] = useState({
    events: [],
    news: [],
    blogs: [],
    jobs: [],
    siteContent: [],
  });
  const [cmsForm, setCmsForm] = useState({ key: "", value: "", type: "image", label: "", category: "general" });
  const [cmsFile, setCmsFile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notification, setNotification] = useState(null);

  const modules = {
    toolbar: [
      [{ header: "1" }, { header: "2" }, { font: [] }],
      [{ list: "ordered" }, { list: "bullet" }],
      ["bold", "italic", "underline"],
      [{ align: [] }],
      ["link", "image"],
      [{ color: [] }, { background: [] }],
      ["blockquote", "code-block"],
    ],
  };

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [events, news, blogs, jobs, siteContent] = await Promise.all([
        fetchEvents().catch(() => []),
        fetchNews().catch(() => []),
        fetchBlogs().catch(() => []),
        fetchJobs().catch(() => []),
        fetchSiteContentList().catch(() => []),
      ]);
      setDataStore((prev) => ({ ...prev, events: events || [], news: news || [], blogs: blogs || [], jobs: jobs || [], siteContent: siteContent || [] }));
    } catch {
      setDataStore((prev) => ({ ...prev, siteContent: [] }));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const resetFormData = () => {
    setFormData({
      id: null,
      name: "",
      description: "",
      date: "",
      images: [],
      imageFiles: [],
      title: "",
      category: "",
      content: "",
      employmentType: "Full Time",
      salaryRange: "",
      location: "",
      jobDescription: "",
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    const urls = files.map((f) => URL.createObjectURL(f));
    setFormData((prev) => ({
      ...prev,
      images: [...prev.images, ...urls],
      imageFiles: [...prev.imageFiles, ...files],
    }));
  };

  const handleImageRemove = (index) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
      imageFiles: prev.imageFiles.filter((_, i) => i !== index),
    }));
  };

  const buildFormData = () => {
    const fd = new FormData();
    const storeKey = selectedPage.toLowerCase();
    if (storeKey === "events") {
      fd.append("name", formData.name);
      fd.append("description", formData.description);
      fd.append("date", new Date(formData.date).toISOString());
    } else {
      fd.append("title", formData.title);
      fd.append("category", formData.category);
      fd.append("content", formData.content);
      fd.append("date", new Date(formData.date).toISOString());
    }
    formData.imageFiles.forEach((file) => fd.append("images", file));
    return fd;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const storeKey = selectedPage.toLowerCase();

    if (storeKey === "jobs") {
      const isValid = formData.title?.trim();
      if (!isValid) {
        setNotification({ message: "Job title is required", type: "error" });
        setTimeout(() => setNotification(null), 3000);
        return;
      }
      try {
        const payload = {
          title: formData.title,
          employmentType: formData.employmentType || "Full Time",
          salaryRange: formData.salaryRange || "",
          location: formData.location || "",
          description: formData.jobDescription || "",
        };
        formData.id ? await updateJob(formData.id, payload) : await createJob(payload);
        setNotification({
          message: formData.id ? "Job updated successfully" : "Job created successfully",
          type: "success",
        });
        setTimeout(() => setNotification(null), 3000);
        resetFormData();
        loadData();
      } catch (err) {
        setNotification({ message: err.message || "Request failed", type: "error" });
        setTimeout(() => setNotification(null), 3000);
      }
      return;
    }

    const requiredFields =
      storeKey === "events"
        ? ["name", "description", "date"]
        : ["title", "category", "content", "date"];
    const isValid = requiredFields.every((field) => formData[field]);
    if (!isValid) {
      setNotification({ message: "Please fill all required fields", type: "error" });
      setTimeout(() => setNotification(null), 3000);
      return;
    }

    try {
      const formPayload = buildFormData();
      if (storeKey === "events") {
        formData.id ? await updateEvent(formData.id, formPayload) : await createEvent(formPayload);
      } else if (storeKey === "news") {
        formData.id ? await updateNews(formData.id, formPayload) : await createNews(formPayload);
      } else {
        formData.id ? await updateBlog(formData.id, formPayload) : await createBlog(formPayload);
      }
      setNotification({
        message: formData.id ? `${selectedPage} updated successfully` : `${selectedPage} created successfully`,
        type: "success",
      });
      setTimeout(() => setNotification(null), 3000);
      resetFormData();
      loadData();
    } catch (err) {
      setNotification({ message: err.message || "Request failed", type: "error" });
      setTimeout(() => setNotification(null), 3000);
    }
  };

  const handleEdit = (item) => {
    const id = item._id || item.id;
    const dateVal = item.date ? new Date(item.date).toISOString().split("T")[0] : "";
    const images = (item.images || []).map((src) => (src.startsWith("http") || src.startsWith("/") ? getContentApiUrl(src) : src));
    setFormData({
      ...formData,
      ...item,
      id,
      date: dateVal,
      images: item.images ? images : formData.images,
      imageFiles: [],
      jobDescription: item.description ?? formData.jobDescription,
    });
  };

  const handleDelete = async (id) => {
    const storeKey = selectedPage.toLowerCase();
    const docId = id._id || id;
    try {
      if (storeKey === "events") await deleteEvent(docId);
      else if (storeKey === "news") await deleteNews(docId);
      else if (storeKey === "jobs") await deleteJob(docId);
      else await deleteBlog(docId);
      setNotification({ message: `${selectedPage} deleted successfully`, type: "success" });
      setTimeout(() => setNotification(null), 3000);
      loadData();
    } catch (err) {
      setNotification({ message: err.message || "Delete failed", type: "error" });
      setTimeout(() => setNotification(null), 3000);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "No date provided";
    const options = { year: "numeric", month: "long", day: "numeric" };
    const parsed = new Date(dateString);
    return isNaN(parsed) ? "Invalid date" : parsed.toLocaleDateString(undefined, options);
  };

  const renderList = () => {
    const storeKey = selectedPage.toLowerCase();
    const list = dataStore[storeKey] || [];
    return (
      <ul className="space-y-4">
        {list.map((item) => {
          const id = item._id || item.id;
          return (
            <li key={id} className="p-4 bg-white rounded-lg shadow">
              <h4 className="font-bold text-lg">{item.title || item.name}</h4>
              {storeKey === "jobs" && (
                <p className="text-sm text-gray-500">
                  {item.employmentType} · {item.salaryRange || "—"} · {item.location || "—"}
                </p>
              )}
              {storeKey !== "jobs" && <p className="text-sm text-gray-500">{formatDate(item.date)}</p>}
              <div
                className="text-sm mt-2"
                dangerouslySetInnerHTML={{ __html: item.content || item.description || "" }}
              />
              <div className="flex space-x-2 mt-4">
                <button
                  type="button"
                  onClick={() => handleEdit(item)}
                  className="px-4 py-2 bg-yellow-500 text-white rounded-lg"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(id)}
                  className="px-4 py-2 bg-red-500 text-white rounded-lg"
                >
                  Delete
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    );
  };

  useEffect(() => {
    resetFormData();
  }, [selectedPage]);

  return (
    <div className="flex h-screen bg-gray-100">
      <div className="w-64 bg-white shadow-lg">
        <div className="p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-6">Dashboard</h2>
          <nav>
            {["Events", "News", "Blogs", "Jobs", "CMS"].map((page) => (
              <button
                key={page}
                type="button"
                onClick={() => setSelectedPage(page)}
                className={`block w-full p-3 rounded-lg ${selectedPage === page ? "bg-blue-500 text-white" : ""}`}
              >
                {page}
              </button>
            ))}
          </nav>
        </div>
      </div>
      <div className="flex-1 overflow-auto p-8">
        {notification && (
          <div
            className={`p-4 mb-4 rounded ${
              notification.type === "success" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
            }`}
          >
            {notification.message}
          </div>
        )}
{loading ? (
        <p className="text-gray-600">Loading...</p>
        ) : selectedPage === "CMS" ? (
          <CmsPanel
            list={dataStore.siteContent}
            getContentApiUrl={getContentApiUrl}
            onSave={async (fd) => {
              try {
                await createOrUpdateSiteContent(fd);
                setNotification({ message: "Saved", type: "success" });
                setTimeout(() => setNotification(null), 3000);
                loadData();
              } catch (e) {
                setNotification({ message: e.message || "Failed", type: "error" });
                setTimeout(() => setNotification(null), 3000);
              }
            }}
            onDelete={async (key) => {
              try {
                await deleteSiteContentByKey(key);
                setNotification({ message: "Deleted", type: "success" });
                setTimeout(() => setNotification(null), 3000);
                loadData();
              } catch (e) {
                setNotification({ message: e.message || "Failed", type: "error" });
                setTimeout(() => setNotification(null), 3000);
              }
            }}
          />
        ) : (
          <>
            <form onSubmit={handleSubmit} className="space-y-6 mb-8">
              {selectedPage === "Jobs" ? (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Job Title</label>
                    <input
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border rounded-lg"
                      placeholder="e.g. Senior Software Developer"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Employment Type</label>
                    <select
                      name="employmentType"
                      value={formData.employmentType}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border rounded-lg"
                    >
                      <option value="Full Time">Full Time</option>
                      <option value="Part Time">Part Time</option>
                      <option value="Contract">Contract</option>
                      <option value="Internship">Internship</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Salary Range</label>
                    <input
                      type="text"
                      name="salaryRange"
                      value={formData.salaryRange}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border rounded-lg"
                      placeholder="e.g. $100K-$500K"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border rounded-lg"
                      placeholder="e.g. Boston, United States"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                    <textarea
                      name="jobDescription"
                      value={formData.jobDescription}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border rounded-lg min-h-[120px]"
                      placeholder="Job description and requirements"
                    />
                  </div>
                  <button type="submit" className="px-6 py-3 bg-blue-500 text-white rounded-lg">
                    {formData.id ? "Update" : "Create"} Job
                  </button>
                </>
              ) : selectedPage === "Events" ? (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border rounded-lg"
                      placeholder="Enter event name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border rounded-lg"
                      placeholder="Enter event description"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border rounded-lg"
                    />
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                    <input
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border rounded-lg"
                      placeholder="Enter title"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                    <input
                      type="text"
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border rounded-lg"
                      placeholder="Enter category"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Content</label>
                    <ReactQuill
                      value={formData.content}
                      onChange={(value) => setFormData((prev) => ({ ...prev, content: value }))}
                      modules={modules}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border rounded-lg"
                    />
                  </div>
                </>
              )}
              {selectedPage !== "Jobs" && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Upload Images</label>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="block w-full text-sm text-gray-700 border rounded-lg cursor-pointer"
                />
                <div className="flex space-x-4 mt-4 flex-wrap">
                  {formData.images.map((url, index) => (
                    <div key={index} className="relative">
                      <img
                        src={url}
                        alt={`upload ${index}`}
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => handleImageRemove(index)}
                        className="absolute top-0 right-0 bg-red-500 text-white rounded-full w-4 h-4 flex items-center justify-center"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              </div>
              )}
              {selectedPage !== "Jobs" && (
              <button type="submit" className="px-6 py-3 bg-blue-500 text-white rounded-lg">
                {formData.id ? "Update" : "Create"} {selectedPage}
              </button>
              )}
            </form>
            <div>
              <h3 className="text-xl font-bold mb-6">{selectedPage} List</h3>
              {renderList()}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Upload;
