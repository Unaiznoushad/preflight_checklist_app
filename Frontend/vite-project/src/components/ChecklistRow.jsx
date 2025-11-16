import React, { useState } from 'react';

const ChecklistRow = ({ checkItem, onUpdate, onDelete }) => {
    const [status, setStatus] = useState(checkItem.status);
    const [comment, setComment] = useState(checkItem.comment);

    const handleStatusChange = (e) => {
        const newStatus = e.target.value;
        setStatus(newStatus);
        onUpdate(checkItem._id, { status: newStatus });
    };

    const handleCommentBlur = () => {
        if (comment !== checkItem.comment) {
             onUpdate(checkItem._id, { comment });
        }
    };
    
 
    const getRowStyle = (currentStatus) => {
        switch (currentStatus) {
            case 'Completed':
                return { backgroundColor: '#e6ffe6' }; 
            case 'N/A':
                return { backgroundColor: '#f0f0f0' }; 
            default:
                return {};
        }
    }

    return (
        <tr style={getRowStyle(status)}>
            <td>{checkItem.check}</td>
            <td>
                <select value={status} onChange={handleStatusChange}>
                    <option value="Pending">Pending</option>
                    <option value="Completed">Completed</option>
                    <option value="N/A">N/A</option>
                </select>
            </td>
            <td>
                <input
                    type="text"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    onBlur={handleCommentBlur} 
                    style={{ width: '90%', border: '1px solid #ddd', padding: '5px' }}
                />
            </td>
            <td>
                <button 
                    onClick={() => onDelete(checkItem._id)} 
                    style={{ backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer' }}
                >
                    Delete
                </button>
            </td>
        </tr>
    );
};

export default ChecklistRow;
