'use client';

import { useState, useMemo, useEffect } from 'react';

export type ItemType = 'piece' | 'weight';

export interface BillItem {
    id: string;
    name: string;
    type: ItemType;
    quantity: number;
    price: number;
    minPrice: number;
}

export function useBill() {
    const [items, setItems] = useState<BillItem[]>([]);
    const [isMinPriceMode, setIsMinPriceMode] = useState(false);
    const [isLoaded, setIsLoaded] = useState(false);

    // Load from localStorage
    useEffect(() => {
        const savedItems = localStorage.getItem('bill-items');
        const savedMode = localStorage.getItem('bill-min-mode');

        if (savedItems) {
            try {
                setItems(JSON.parse(savedItems));
            } catch (e) {
                console.error("Failed to parse saved items");
            }
        }

        if (savedMode) {
            setIsMinPriceMode(savedMode === 'true');
        }

        setIsLoaded(true);
    }, []);

    // Save to localStorage
    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem('bill-items', JSON.stringify(items));
            localStorage.setItem('bill-min-mode', String(isMinPriceMode));
        }

        // Apply theme globally
        if (isMinPriceMode) {
            document.documentElement.setAttribute('data-min-mode', 'true');
        } else {
            document.documentElement.removeAttribute('data-min-mode');
        }
    }, [items, isMinPriceMode, isLoaded]);

    const addItem = (item: Omit<BillItem, 'id'>) => {
        setItems([...items, { ...item, id: Math.random().toString(36).substr(2, 9) }]);
    };

    const removeItem = (id: string) => {
        setItems(items.filter((item) => item.id !== id));
    };

    const clearAll = () => {
        setItems([]);
        setIsMinPriceMode(false);
        localStorage.removeItem('bill-items');
        localStorage.removeItem('bill-min-mode');
    };

    const totals = useMemo(() => {
        return items.reduce(
            (acc, item) => {
                const currentPrice = isMinPriceMode ? item.minPrice : item.price;
                const lineTotal = item.quantity * currentPrice;
                return {
                    total: acc.total + lineTotal,
                };
            },
            { total: 0 }
        );
    }, [items, isMinPriceMode]);

    return {
        items,
        addItem,
        removeItem,
        clearAll,
        isMinPriceMode,
        setIsMinPriceMode,
        totals,
        isLoaded
    };
}
