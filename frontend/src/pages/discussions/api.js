// All discussion network calls in one place, so pages only deal with state and layout.
import { api } from "../../lib/api";

const base = "/discussions";

export const discussionsApi = {
  list: ({ tab = "latest", search = "", tag = "", page = 1 } = {}, opts) => {
    const params = new URLSearchParams({ tab, page });
    if (search.trim()) params.set("search", search.trim());
    if (tag) params.set("tag", tag);
    return api.get(`${base}?${params}`, opts);
  },
  stats: () => api.get(`${base}/stats`),
  get: (id) => api.get(`${base}/${id}`),
  create: (payload) => api.post(base, payload),
  update: (id, payload) => api.patch(`${base}/${id}`, payload),
  remove: (id) => api.delete(`${base}/${id}`),
  react: (id, reaction) => api.post(`${base}/${id}/react`, { reaction }),
  reply: (id, body) => api.post(`${base}/${id}/answers`, { body }),
  removeReply: (id, replyId) => api.delete(`${base}/${id}/answers/${replyId}`),
  reactToReply: (id, replyId, reaction) => api.post(`${base}/${id}/answers/${replyId}/react`, { reaction }),
  accept: (id, replyId) => api.post(`${base}/${id}/answers/${replyId}/accept`),
};
