import { create } from "zustand";
import type { Request } from "@entities/request/types";

const API_URL = "http://localhost:3000/api";

interface RequestsStore {
  requests: Request[];
  isLoading: boolean;
  error: string | null;
  fetchRequests: () => Promise<void>;
  addRequest: (
    request: Omit<Request, "id" | "createdAt" | "status">,
  ) => Promise<void>;
  getRequestById: (id: string) => Request | undefined;
  deleteRequest: (id: string) => Promise<void>;
  updateRequest: (
    id: string,
    updates: Partial<Omit<Request, "id" | "createdAt">>,
  ) => Promise<void>;
}

export const useRequestsStore = create<RequestsStore>((set, get) => ({
  requests: [],
  isLoading: false,
  error: null,

  fetchRequests: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await fetch(`${API_URL}/requests`);
      if (!response.ok) {
        throw new Error("Failed to fetch requests");
      }
      const data: Request[] = await response.json();
      set({
        requests: data.map((req) => ({
          ...req,
          createdAt: new Date(req.createdAt),
        })),
        isLoading: false,
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unknown error";
      set({ error: message, isLoading: false });
    }
  },

  addRequest: async (newRequest) => {
    set({ isLoading: true, error: null });
    try {
      const response = await fetch(`${API_URL}/requests`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newRequest),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to create request");
      }

      const created: Request = await response.json();
      set((state) => ({
        requests: [
          ...state.requests,
          {
            ...created,
            createdAt: new Date(created.createdAt),
          },
        ],
        isLoading: false,
      }));
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unknown error";
      set({ error: message, isLoading: false });
      throw error;
    }
  },

  getRequestById: (id) => {
    return get().requests.find((req) => req.id === id);
  },

  deleteRequest: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const response = await fetch(`${API_URL}/requests/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete request");
      }

      set((state) => ({
        requests: state.requests.filter((req) => req.id !== id),
        isLoading: false,
      }));
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unknown error";
      set({ error: message, isLoading: false });
      throw error;
    }
  },

  updateRequest: async (id, updates) => {
    set({ isLoading: true, error: null });
    try {
      const response = await fetch(`${API_URL}/requests/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updates),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to update request");
      }

      const updated: Request = await response.json();
      set((state) => ({
        requests: state.requests.map((req) =>
          req.id === id
            ? {
                ...updated,
                createdAt: new Date(updated.createdAt),
              }
            : req,
        ),
        isLoading: false,
      }));
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unknown error";
      set({ error: message, isLoading: false });
      throw error;
    }
  },
}));
