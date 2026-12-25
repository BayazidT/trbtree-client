export interface PostCommentDTO{
    id?: string,
    comment?: string,
    userId?: String,
    postId?: String
    name?: String,
    createdAt?: String,
    updatedAt?: String
}

export interface PostCommentList{
    content: PostCommentDTO[]
}