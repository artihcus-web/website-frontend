const apiUrl = process.env.REACT_APP_API_URL || "";

export function getContentApiUrl(path) {
  if (!path) return "";
  if (path.startsWith("http")) return path;
  return `${apiUrl.replace(/\/$/, "")}${path.startsWith("/") ? path : `/${path}`}`;
}

export async function fetchEvents() {
  const res = await fetch(`${apiUrl}/api/events`);
  if (!res.ok) throw new Error("Failed to fetch events");
  return res.json();
}

export async function fetchNews() {
  const res = await fetch(`${apiUrl}/api/news`);
  if (!res.ok) throw new Error("Failed to fetch news");
  return res.json();
}

export async function fetchBlogs() {
  const res = await fetch(`${apiUrl}/api/blogs`);
  if (!res.ok) throw new Error("Failed to fetch blogs");
  return res.json();
}

export async function createEvent(formData) {
  const res = await fetch(`${apiUrl}/api/events`, {
    method: "POST",
    body: formData,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || "Failed to create event");
  }
  return res.json();
}

export async function updateEvent(id, formData) {
  const res = await fetch(`${apiUrl}/api/events/${id}`, {
    method: "PUT",
    body: formData,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || "Failed to update event");
  }
  return res.json();
}

export async function deleteEvent(id) {
  const res = await fetch(`${apiUrl}/api/events/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete event");
}

export async function createNews(formData) {
  const res = await fetch(`${apiUrl}/api/news`, {
    method: "POST",
    body: formData,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || "Failed to create news");
  }
  return res.json();
}

export async function updateNews(id, formData) {
  const res = await fetch(`${apiUrl}/api/news/${id}`, {
    method: "PUT",
    body: formData,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || "Failed to update news");
  }
  return res.json();
}

export async function deleteNews(id) {
  const res = await fetch(`${apiUrl}/api/news/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete news");
}

export async function createBlog(formData) {
  const res = await fetch(`${apiUrl}/api/blogs`, {
    method: "POST",
    body: formData,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || "Failed to create blog");
  }
  return res.json();
}

export async function updateBlog(id, formData) {
  const res = await fetch(`${apiUrl}/api/blogs/${id}`, {
    method: "PUT",
    body: formData,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || "Failed to update blog");
  }
  return res.json();
}

export async function deleteBlog(id) {
  const res = await fetch(`${apiUrl}/api/blogs/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete blog");
}

export async function fetchJobs() {
  const res = await fetch(`${apiUrl}/api/jobs`);
  if (!res.ok) throw new Error("Failed to fetch jobs");
  return res.json();
}

export async function createJob(body) {
  const res = await fetch(`${apiUrl}/api/jobs`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || "Failed to create job");
  }
  return res.json();
}

export async function updateJob(id, body) {
  const res = await fetch(`${apiUrl}/api/jobs/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || "Failed to update job");
  }
  return res.json();
}

export async function deleteJob(id) {
  const res = await fetch(`${apiUrl}/api/jobs/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete job");
}

export async function fetchSiteContent() {
  const res = await fetch(`${apiUrl}/api/site-content`);
  if (!res.ok) return {};
  return res.json();
}

export async function fetchSiteContentList() {
  const res = await fetch(`${apiUrl}/api/site-content/list`);
  if (!res.ok) throw new Error("Failed to fetch site content list");
  return res.json();
}

export async function createOrUpdateSiteContent(formData) {
  const res = await fetch(`${apiUrl}/api/site-content`, {
    method: "POST",
    body: formData,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || "Failed to save");
  }
  return res.json();
}

export async function updateSiteContentByKey(key, body) {
  const res = await fetch(`${apiUrl}/api/site-content/${encodeURIComponent(key)}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error("Failed to update");
  return res.json();
}

export async function deleteSiteContentByKey(key) {
  const res = await fetch(`${apiUrl}/api/site-content/${encodeURIComponent(key)}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Failed to delete");
}
