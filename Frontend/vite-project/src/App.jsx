import React, { useState, useEffect } from 'react';
import { getChecks, createCheck, updateCheck, deleteCheck } from './pages/CheckListApi';
import ChecklistTable from './components/ChecklistTable';
import CreateCheckForm from './components/CreateCheckForm';
import './index.css';

function App() {
    const [checks, setChecks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchChecks = async () => {
        try {
            setError(null);
            setLoading(true);
            const data = await getChecks();
            setChecks(data);
        } catch (err) {
            setError('Failed to fetch checklist items. Check server connection.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchChecks();
    }, []);

    const handleCreateCheck = async (checkName) => {
        try {
            setError(null);
            const newCheck = await createCheck(checkName);
            setChecks(prevChecks => [...prevChecks, newCheck]);
        } catch (err) {
            setError('Failed to create new check item.');
            console.error(err);
        }
    };

    const handleUpdateCheck = async (id, updates) => {
        try {
            setError(null);
            const updatedCheck = await updateCheck(id, updates);
            
            setChecks(prevChecks => 
                prevChecks.map(check => 
                    check._id === id ? updatedCheck : check
                )
            );
        } catch (err) {
            setError('Failed to update check item.');
            console.error(err);
        }
    };

    const handleDeleteCheck = async (id) => {
        try {
            setError(null);
            await deleteCheck(id);
            
            setChecks(prevChecks => prevChecks.filter(check => check._id !== id));
        } catch (err) {
            setError('Failed to delete check item.');
            console.error(err);
        }
    };

    if (loading) return <h2 style={{ textAlign: 'center', marginTop: '50px' }}>Loading Checklist...</h2>;
    
    return (
        <div className="container">
            <h1 style={{ textAlign: 'center', borderBottom: '2px solid black', paddingBottom: '10px' }}>PRE-FLIGHT CHECKLIST</h1>
            
            {error && <div style={{ color: 'red', border: '1px solid red', padding: '10px', marginBottom: '20px' }}>Error: {error}</div>}

            <CreateCheckForm onCreateSuccess={handleCreateCheck} />

            <ChecklistTable 
                checks={checks}
                onUpdate={handleUpdateCheck}
                onDelete={handleDeleteCheck}
            />
        </div>
    );
}

export default App;

