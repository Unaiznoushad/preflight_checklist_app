import React, { useState } from 'react';

const CreateCheckForm = ({ onCreateSuccess }) => {
    const [checkName, setCheckName] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (checkName.trim()) {
            onCreateSuccess(checkName.trim());
            setCheckName('');
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{ margin: '20px 0', padding: '10px', border: '1px solid #ccc' }}>
            <input
                type="text"
                value={checkName}
                onChange={(e) => setCheckName(e.target.value)}
                placeholder="Enter new preflight check item..."
                required
                style={{ width: '80%', padding: '8px' }}
            />
            <button type="submit" style={{ width: '20%', padding: '8px', backgroundColor: '#007bff', color: 'white', border: 'none' }}>
                Add Check
            </button>
        </form>
    );
}

export default CreateCheckForm;

