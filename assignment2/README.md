# Assignment - Post Dashboard

## Project Structure
- src/api/postsApi.js: fetch logic only
- src/reducer/postsReducer.js: async state reducer
- src/components: Post, PostList, FilterForm
- src/App.jsx: orchestrates fetching, reducer, filtering, UI states

## Behavior
- Fetches posts on mount using useEffect + AbortController cleanup
- Manages loading/error/posts via useReducer
- Filters posts by title using controlled input (derived state, no extra state)

## Challenges
- Handling cleanup to avoid state updates after unmount (AbortController)
- Keeping filtered posts as derived state instead of storing in state
