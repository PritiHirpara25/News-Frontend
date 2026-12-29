export interface Article {
    _id: string;
    title: string;
    content: string;
    category: {
        _id: string;
        name: string;
    };
    author: {
        _id: string;
        fullname: string;
    };
    image: {
        url: string;
        public_id: string;
    };
    createdAt?: string;
    updatedAt?: string;
}

export interface ArticleFormData {
    title: string;
    content: string;
    category: string;
    image: File | null;
}

export interface GetArticlesResponse {
    message: string;
    articles: Article[];
}

export interface CreateArticlePayload {
    title: string;
    content: string;
    category: string;
    image: File;
}

export interface CreateArticleResponse {
    message: string;
    article: Article;
}

export interface UpdateArticlePayload {
    title: string;
    content: string;
    category: string;
    image?: File | null;
}

export interface UpdateArticleResponse {
    message: string;
    article: Article;
}

export interface DeleteArticleResponse {
    message: string;
}