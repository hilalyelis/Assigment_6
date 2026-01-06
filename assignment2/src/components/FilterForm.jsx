import React from 'react';

const FilterForm = ({ searchTerm, onSearchChange }) => {
    return (
        <div className="filter-form">
            <input
                type="text"
                placeholder="Filter posts by title..."
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
                className="filter-input"
                aria-label="Filter posts by title"
            />
        </div>
    );
};

export default FilterForm;
