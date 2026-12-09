export type PostStatus = "draft" | "published";

export interface Post {
    id: number;
    title: string;
    content: string;
    slug?: string;
    author: number;
    status: PostStatus;
    created_at: string;
    updated_at: string;
}

export interface PaginatedResponse<T> {
    count: number;
    next: string | null;
    previous: string | null;
    results: T[];
}