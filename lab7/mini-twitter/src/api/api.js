const MOCK_SERVER_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

export const getAllPosts = async () => {
  try {
    const response = await fetch(`${MOCK_SERVER_URL}/posts`);
    if (!response.ok) {
      throw new Error(`Failed to fetch posts (HTTP ${response.status})`);
    }
    return await response.json();
  } catch (error) {
    console.error('Error in getAllPosts:', error);
    throw error;
  }
};

export const getPostDetails = async (postId) => {
  try {
    const [postResponse, commentsResponse] = await Promise.all([
      fetch(`${MOCK_SERVER_URL}/posts/${postId}`),
      fetch(`${MOCK_SERVER_URL}/posts/${postId}/comments`),
    ]);

    if (!postResponse.ok) {
      throw new Error(`Failed to fetch post ${postId} (HTTP ${postResponse.status})`);
    }
    if (!commentsResponse.ok) {
      throw new Error(`Failed to fetch comments for post ${postId} (HTTP ${commentsResponse.status})`);
    }

    const post = await postResponse.json();
    const comments = await commentsResponse.json();
    return { post, comments };
  } catch (error) {
    console.error(`Error in getPostDetails(${postId}):`, error);
    throw error;
  }
};

export const createNewPost = async (newPostData) => {
  try {
    const response = await fetch(`${MOCK_SERVER_URL}/posts`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newPostData),
    });
    if (!response.ok) {
      throw new Error(`Failed to create post (HTTP ${response.status})`);
    }
    return await response.json();
  } catch (error) {
    console.error('Error in createNewPost:', error);
    throw error;
  }
};

export const updatePost = async (postId, updatedData) => {
  try {
    const response = await fetch(`${MOCK_SERVER_URL}/posts/${postId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updatedData),
    });
    if (!response.ok) {
      throw new Error(`Failed to update post ${postId} (HTTP ${response.status})`);
    }
    return await response.json();
  } catch (error) {
    console.error(`Error in updatePost(${postId}):`, error);
    throw error;
  }
};

export const deletePost = async (postId) => {
  try {
    const response = await fetch(`${MOCK_SERVER_URL}/posts/${postId}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      throw new Error(`Failed to delete post ${postId} (HTTP ${response.status})`);
    }
    return await response.json();
  } catch (error) {
    console.error(`Error in deletePost(${postId}):`, error);
    throw error;
  }
};

export const createNewComment = async (postId, newCommentData) => {
  try {
    const response = await fetch(`${MOCK_SERVER_URL}/posts/${postId}/comments`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newCommentData),
    });
    if (!response.ok) {
      throw new Error(`Failed to create comment on post ${postId} (HTTP ${response.status})`);
    }
    return await response.json();
  } catch (error) {
    console.error(`Error in createNewComment(${postId}):`, error);
    throw error;
  }
};
