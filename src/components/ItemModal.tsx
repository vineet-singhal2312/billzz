import { useState } from 'react';
import { ItemType, BillItem } from '@/hooks/useBill';

interface ItemModalProps {
    onClose: () => void;
    onAdd: (item: Omit<BillItem, 'id'>) => void;
}

export default function ItemModal({ onClose, onAdd }: ItemModalProps) {
    const [name, setName] = useState('');
    const [type, setType] = useState<ItemType>('piece');
    const [quantity, setQuantity] = useState<number>(0);
    const [price, setPrice] = useState<number>(0);
    const [minPrice, setMinPrice] = useState<number>(0);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name || quantity <= 0 || price <= 0 || minPrice <= 0) {
            alert('Please fill all fields');
            return;
        }
        onAdd({ name, type, quantity, price, minPrice });
        onClose();
    };

    return (
        <div className="modal-overlay">
            <div className="modal">
                <div className="modal-header">
                    <h2>Add Item</h2>
                    <button onClick={onClose} style={{ background: 'none', fontSize: '1.5rem', color: 'var(--text-muted)' }}>&times;</button>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label>Item Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="e.g. Milk"
                        />
                    </div>

                    <div className="input-group">
                        <label>Type</label>
                        <select value={type} onChange={(e) => setType(e.target.value as ItemType)}>
                            <option value="piece">Per Piece</option>
                            <option value="weight">Weight Wise</option>
                        </select>
                    </div>

                    <div className="grid">
                        <div className="input-group">
                            <label>{type === 'piece' ? 'Quantity' : 'Weight (kg)'}</label>
                            <input
                                type="number"
                                value={quantity || ''}
                                onChange={(e) => setQuantity(Number(e.target.value))}
                                step={type === 'piece' ? '1' : '0.001'}
                            />
                        </div>
                        <div className="input-group">
                            <label>Price</label>
                            <input
                                type="number"
                                value={price || ''}
                                onChange={(e) => setPrice(Number(e.target.value))}
                            />
                        </div>
                    </div>

                    <div className="input-group">
                        <label>Minimum Price</label>
                        <input
                            type="number"
                            value={minPrice || ''}
                            onChange={(e) => setMinPrice(Number(e.target.value))}
                        />
                    </div>

                    <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                        Add to Bill
                    </button>
                </form>
            </div>
        </div>
    );
}
