import React, { useEffect, useReducer, useState } from 'react';
import './App.css';
import { fetchPosts } from './api/postsApi';
import { postsReducer, initialState } from './reducer/postsReducer';
import PostList from './components/PostList';
import FilterForm from './components/FilterForm';

function App() {
    const [state, dispatch] = useReducer(postsReducer, initialState);
    const [searchTerm, setSearchTerm] = useState('');

    const { posts, loading, error } = state;

    useEffect(() => {
        const getPosts = async () => {
            dispatch({ type: 'FETCH_START' });
            try {
                const data = await fetchPosts();
                dispatch({ type: 'FETCH_SUCCESS', payload: data });
            } catch (err) {
                dispatch({ type: 'FETCH_ERROR', payload: err.message });
            }
        };

        getPosts();
    }, []);

    // Derived state for filtering
    const filteredPosts = posts.filter((post) =>
        post.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="app-container">
            <h1>Post Dashboard</h1>

            <FilterForm searchTerm={searchTerm} onSearchChange={setSearchTerm} />

            {loading && <div className="loading">Loading posts...</div>}

            {error && <div className="error">Error: {error}</div>}

            {!loading && !error && filteredPosts.length === 0 && (
                <div className="empty-state">No posts found.</div>
            )}

            {!loading && !error && filteredPosts.length > 0 && (
                <PostList posts={filteredPosts} />
            )}
        </div>
    );
}

export default App;
