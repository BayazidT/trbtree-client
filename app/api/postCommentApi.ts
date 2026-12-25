import { fetchAPI } from "../lib/api";
import { PostCommentDTO, PostCommentList } from "../types/comment.types";
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

if (!API_BASE_URL) {
  throw new Error("NEXT_PUBLIC_API_BASE_URL is not configured");
}

export const createPostComment = async(comment: PostCommentDTO) => {
  return fetchAPI(`${API_BASE_URL}/private/post/comment/`, {
    method: "POST",
    body: comment
  });
}

export const getPostComments = async(postId: String): Promise<PostCommentList> => {
  return fetchAPI(`${API_BASE_URL}/private/post/comment/post/${postId}`);
}


export const deletePostComment = async(commentId: any, postId: String) => {
  return fetchAPI(`${API_BASE_URL}/private/post/comment/${commentId}/post/${postId}`, {
    method: "DELETE"
  });
}