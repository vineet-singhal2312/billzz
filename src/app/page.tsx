'use client';

import { useState } from 'react';
import { useBill, BillItem } from '@/hooks/useBill';
import ItemModal from '@/components/ItemModal';
import PasswordModal from '@/components/PasswordModal';

export default function Home() {
    const { items, addItem, removeItem, clearAll, isMinPriceMode, setIsMinPriceMode, totals, isLoaded } = useBill();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);

    const handleToggleAttempt = () => {
        if (!isMinPriceMode) {
            setIsPasswordModalOpen(true);
        } else {
            setIsMinPriceMode(false);
        }
    };

    const onPasswordConfirm = (password: string) => {
        if (password === '2266') {
            setIsMinPriceMode(true);
            setIsPasswordModalOpen(false);
        }
    };

    const handleClearAll = () => {
        if (confirm('Are you sure you want to clear all items?')) {
            clearAll();
        }
    };

    if (!isLoaded) {
        return <div style={{ display: 'flex', height: '100vh', alignItems: 'center', justifyContent: 'center' }}>Loading...</div>;
    }

    return (
        <main className="container">
            <header className="card" style={{ marginBottom: '2rem', textAlign: 'center' }}>
                <h1
                    onDoubleClick={handleToggleAttempt}
                    style={{
                        marginBottom: '1rem',
                        fontSize: '2.5rem',
                        fontWeight: '800',
                        background: 'linear-gradient(to right, var(--primary), #818cf8)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        cursor: 'default',
                        userSelect: 'none'
                    }}
                >
                    Billzz
                </h1>

                <button className="btn-primary" onClick={() => setIsModalOpen(true)} style={{ width: '100%', maxWidth: '200px' }}>
                    + Add Item
                </button>
            </header>

            <div className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: '700' }}>Items ({items.length})</h2>
                    {items.length > 0 && (
                        <button
                            onClick={handleClearAll}
                            style={{ background: 'none', color: 'var(--danger)', fontSize: '0.875rem', fontWeight: '500' }}
                        >
                            Clear All
                        </button>
                    )}
                </div>

                {items.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--text-muted)' }}>
                        <p style={{ marginBottom: '1rem' }}>No items added yet.</p>
                        <button className="btn-primary" onClick={() => setIsModalOpen(true)} style={{ background: 'none', color: 'var(--primary)', border: '1px solid var(--primary)' }}>
                            Add your first item
                        </button>
                    </div>
                ) : (
                    <div className="item-list">
                        {items.map((item) => (
                            <div key={item.id} className="item-row">
                                <div style={{ flex: 1 }}>
                                    <h3 style={{ fontSize: '1.05rem', fontWeight: '600', marginBottom: '0.25rem' }}>{item.name}</h3>
                                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                                        {item.quantity} {item.type === 'piece' ? 'pcs' : 'kg'} &times; ₹{isMinPriceMode ? item.minPrice : item.price}
                                    </p>
                                </div>
                                <div style={{ textAlign: 'right', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <div style={{ minWidth: '80px' }}>
                                        <span style={{ fontWeight: '700', fontSize: '1.1rem' }}>
                                            ₹{(item.quantity * (isMinPriceMode ? item.minPrice : item.price)).toFixed(2)}
                                        </span>
                                    </div>
                                    <button
                                        onClick={() => removeItem(item.id)}
                                        style={{ background: '#fee2e2', color: '#ef4444', padding: '0.4rem', borderRadius: '8px', fontSize: '0.75rem' }}
                                        title="Remove item"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                <div className="total-section" style={{ background: 'var(--bg-color)', margin: '1.5rem -1.5rem -1.5rem', padding: '1.5rem', borderRadius: '0 0 var(--radius) var(--radius)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '1rem', color: 'var(--text-muted)', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            Total Amount
                            {isMinPriceMode && <span style={{ width: '6px', height: '6px', background: 'var(--primary)', borderRadius: '50%', opacity: 0.6 }} title="Min Price Mode Active"></span>}
                        </span>
                        <span style={{ fontSize: '1.75rem', color: 'var(--primary)', fontWeight: '800' }}>
                            ₹{totals.total.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                    </div>
                </div>
            </div>

            {isModalOpen && (
                <ItemModal
                    onClose={() => setIsModalOpen(false)}
                    onAdd={addItem}
                />
            )}

            {isPasswordModalOpen && (
                <PasswordModal
                    onClose={() => setIsPasswordModalOpen(false)}
                    onConfirm={onPasswordConfirm}
                />
            )}

            <footer style={{ marginTop: '3rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                &copy; 2024 Billzz Calculator. All rights reserved.
            </footer>
        </main>
    );
}
