import api from "./api";
import type { Post, PaginatedResponse } from "../types/post";

export const getPublishedPosts = async (): Promise<PaginatedResponse<Post>> => {
  const response = await api.get<PaginatedResponse<Post>>("/posts/");
  return response.data;
};

export const getPostById = async (id: number): Promise<Post> => {
  const response = await api.get<Post>(`/posts/${id}/`);
  return response.data;
};
