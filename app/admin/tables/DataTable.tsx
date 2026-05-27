"use client"
import React from 'react';

const DataTable: React.FC = () => {
    return (
        <div className="rounded-2xl border border-dashed border-slate-300/70 bg-white/60 p-6 text-sm text-slate-600 shadow-sm dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Manage Data</h3>
            <p className="mt-3 leading-6">
                The legacy `records` endpoints are not part of `backend_new`, so this screen is intentionally paused during the gateway migration.
            </p>
            <p className="mt-2 leading-6">
                Once the new records/resource API is finalized, we can wire this panel to `/api/ai/...` the same way as chat and users.
            </p>
        </div>
    );
};

export default DataTable;
