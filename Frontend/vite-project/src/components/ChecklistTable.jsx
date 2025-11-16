import React from 'react';
import ChecklistRow from './ChecklistRow';

const ChecklistTable = ({ checks, onUpdate, onDelete }) => {
    return (
        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
            <thead>
                <tr style={{ backgroundColor: '#343a40', color: 'white' }}>
                    <th style={{ border: '1px solid #ddd', padding: '10px' }}>CHECKS</th>
                    <th style={{ border: '1px solid #ddd', padding: '10px' }}>STATUS</th>
                    <th style={{ border: '1px solid #ddd', padding: '10px' }}>COMMENT(S)</th>
                    <th style={{ border: '1px solid #ddd', padding: '10px' }}>ACTIONS</th>
                </tr>
            </thead>
            <tbody>
                {checks.length === 0 ? (
                    <tr>
                        <td colSpan="4" style={{ textAlign: 'center', padding: '20px' }}>No checks added yet.</td>
                    </tr>
                ) : (
                    checks.map(check => (
                        <ChecklistRow 
                            key={check._id} 
                            checkItem={check} 
                            onUpdate={onUpdate}
                            onDelete={onDelete}
                        />
                    ))
                )}
            </tbody>
        </table>
    );
};

export default ChecklistTable;

