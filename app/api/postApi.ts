import { fetchAPI } from "../lib/api";
import { PostListResponse, PostResponse } from "../types/post.types";


export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

if (!API_BASE_URL) {
  throw new Error("NEXT_PUBLIC_API_BASE_URL is not configured");
}


export const getPosts = async(id: String): Promise<PostListResponse> => {
  return fetchAPI(`${API_BASE_URL}/private/post/`);
};

export const createPost = async(post: PostResponse, id: string) => {
  return fetchAPI(`${API_BASE_URL}/private/post/${id}`, {
    method: "POST",
    body: post
  });
}


export const updatePost = async(id: String, content: any) => {
  return fetchAPI(`${API_BASE_URL}/private/post/${id}`, {
    method: "PUT",
    body: content
  });
}

export const updatePostLike = async(id: String, userId: String) =>{
  return fetchAPI(`${API_BASE_URL}/private/post/${id}/${userId}`,
    {method: "PATCH"}
  );
}

export const deletePostById = async(id: String) => {
  return fetchAPI(`${API_BASE_URL}/private/post/${id}`,
    {method: "DELETE"}
  );
};