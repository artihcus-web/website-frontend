import React, { useState, useEffect, useCallback } from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import {
  fetchEvents,
  fetchNews,
  fetchBlogs,
  createEvent,
  updateEvent,
  deleteEvent,
  createNews,
  updateNews,
  deleteNews,
  createBlog,
  updateBlog,
  deleteBlog,
  getContentApiUrl,
} from "../../api/content";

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
  });
  const [dataStore, setDataStore] = useState({
    events: [],
    news: [],
    blogs: [],
  });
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
      const [events, news, blogs] = await Promise.all([
        fetchEvents().catch(() => []),
        fetchNews().catch(() => []),
        fetchBlogs().catch(() => []),
      ]);
      setDataStore({ events, news, blogs });
    } catch {
      setDataStore({ events: [], news: [], blogs: [] });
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
      ...item,
      id,
      date: dateVal,
      images,
      imageFiles: [],
    });
  };

  const handleDelete = async (id) => {
    const storeKey = selectedPage.toLowerCase();
    const docId = id._id || id;
    try {
      if (storeKey === "events") await deleteEvent(docId);
      else if (storeKey === "news") await deleteNews(docId);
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
              <p className="text-sm text-gray-500">{formatDate(item.date)}</p>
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
            {["Events", "News", "Blogs"].map((page) => (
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
        ) : (
          <>
            <form onSubmit={handleSubmit} className="space-y-6 mb-8">
              {selectedPage === "Events" ? (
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
              <button type="submit" className="px-6 py-3 bg-blue-500 text-white rounded-lg">
                {formData.id ? "Update" : "Create"} {selectedPage}
              </button>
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
