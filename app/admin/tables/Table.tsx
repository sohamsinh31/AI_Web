import React, { useState } from 'react';
import EditBox from '@/app/admin/Components/Box/EditBox';
import { Edit as EditIcon, Delete as DeleteIcon, Search as SearchIcon } from '@mui/icons-material';
import { useTheme } from '@/app/Utils/Theme/ThemeProvider';
import { Button } from '@/app/Components/Button/Button';
import "./Table.css"

interface TableProps {
    data: any[];
    fieldsConfig: Record<string, { type: string }>;
    onSave: (updatedRecord: any) => void;
    onAdd: (newRecord: any) => void;
    onDelete: (record: any) => void;
    exportData: () => void;
    search: (query: string) => void;
}

const Table: React.FC<TableProps> = ({ data, fieldsConfig, onSave, onAdd, onDelete, exportData, search }) => {
    const { theme } = useTheme();
    const isDark = theme.text === '#FFFFFF';
    
    // Slightly brighter borders for dark mode to make the table pop
    const borderColor = isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.1)';
    const mutedText = isDark ? '#9ca3af' : '#6b7280';
    const headerBg = isDark ? 'rgba(255,255,255,0.04)' : '#f9fafb';

    const [selectedRecord, setSelectedRecord] = useState<any | null>(null);
    const [editBoxOpen, setEditBoxOpen] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const recordsPerPage = 10;

    const indexOfLastRecord = currentPage * recordsPerPage;
    const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
    const currentRecords = Array.isArray(data) ? data.slice(indexOfFirstRecord, indexOfLastRecord) : [];
    const totalPages = Math.ceil((data?.length || 0) / recordsPerPage);

    const paginate = (pageNumber: number) => setCurrentPage(pageNumber);

    const handleEditBoxClose = () => {
        setEditBoxOpen(false);
    };

    const handleEdit = (e: React.MouseEvent, record: any) => {
        e.stopPropagation();
        setSelectedRecord(record);
        setEditBoxOpen(true);
    };

    const handleDelete = (e: React.MouseEvent, record: any) => {
        e.stopPropagation();
        onDelete(record);
    };

    const handleRowClick = (record: any) => {
        setSelectedRecord(record);
        setEditBoxOpen(true);
    };

    const handleAddClick = () => {
        setSelectedRecord(null);
        setEditBoxOpen(true);
    };

    const capitalizeFirstLetter = (text: string) => {
        return text.charAt(0).toUpperCase() + text.slice(1);
    };

    const visibleColumns = Object.keys(fieldsConfig).filter(
        field => fieldsConfig[field].type !== 'hidden' && fieldsConfig[field].type !== 'checkbox' && fieldsConfig[field].type !== 'password'
    );

    return (
        <div className="flex w-full flex-col gap-5 p-2 sm:p-4">
            
            {/* Top Bar: Search & Actions */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                
                {/* Search Bar */}
                <div className="relative w-full sm:w-80">
                    <SearchIcon 
                        className="absolute left-3 top-1/2 -translate-y-1/2" 
                        style={{ color: mutedText, fontSize: '20px' }} 
                    />
                    <input 
                        style={{ 
                            background: isDark ? '#262626' : '#f3f4f6', 
                            color: theme.text,
                            borderColor: borderColor 
                        }} 
                        placeholder="Search records..." 
                        className="w-full rounded-full border px-10 py-2 text-sm outline-none transition-all focus:ring-2 focus:ring-blue-500/50" 
                        onChange={(e) => search(e.target.value)} 
                        type="text" 
                    />
                </div>

                {/* Actions (Fixed Hierarchy) */}
                <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                    {/* Secondary Outline Button */}
                    <button 
                        onClick={exportData} 
                        type="button"
                        className="rounded-lg border px-4 py-2 text-sm font-medium transition-colors hover:bg-black/5 dark:hover:bg-white/5"
                        style={{ color: theme.text, borderColor: borderColor, background: 'transparent' }}
                    >
                        Export Data
                    </button>
                    {/* Primary Solid Button */}
                    <button 
                        onClick={handleAddClick} 
                        type="button"
                        className="rounded-lg bg-blue-500 px-4 py-2 text-sm font-medium text-white shadow-sm transition-opacity hover:opacity-90"
                    >
                        + Add Record
                    </button>
                </div>
            </div>

            {/* Table Container */}
            <div 
                className="w-full overflow-hidden rounded-xl border shadow-sm"
                style={{ background: theme.primary, borderColor: borderColor }}
            >
                <div className="w-full overflow-x-auto custom-scrollbar">
                    <table className="w-full whitespace-nowrap text-left text-sm">
                        
                        {/* Table Header */}
                        <thead style={{ borderBottom: `1px solid ${borderColor}`, background: headerBg }}>
                            <tr>
                                {/* Text is now slightly brighter and bolder so it stands out */}
                                <th className="px-6 py-4 font-bold text-xs uppercase tracking-wider opacity-80" style={{ color: theme.text }}>S.No</th>
                                {visibleColumns.map((field) => (
                                    <th key={field} className="px-6 py-4 font-bold text-xs uppercase tracking-wider opacity-80" style={{ color: theme.text }}>
                                        {capitalizeFirstLetter(field)}
                                    </th>
                                ))}
                                <th className="px-6 py-4 font-bold text-xs uppercase tracking-wider opacity-80 text-right" style={{ color: theme.text }}>Actions</th>
                            </tr>
                        </thead>

                        {/* Table Body */}
                        <tbody>
                            {currentRecords.length > 0 ? (
                                currentRecords.map((record, index) => (
                                    <tr
                                        key={record.id || index}
                                        className="group cursor-pointer transition-colors border-b last:border-b-0"
                                        style={{ color: theme.text, borderColor: borderColor }}
                                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.02)'}
                                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                                        onClick={() => handleRowClick(record)}
                                    >
                                        <td className="px-6 py-4" style={{ color: mutedText }}>
                                            {indexOfFirstRecord + index + 1}
                                        </td>
                                        
                                        {visibleColumns.map((field) => (
                                            <td key={field} className="px-6 py-4">
                                                <div className="max-w-[200px] truncate" title={record[field]}>
                                                    {record[field]}
                                                </div>
                                            </td>
                                        ))}

                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <button
                                                    onClick={(e) => handleEdit(e, record)}
                                                    className="flex h-8 w-8 items-center justify-center rounded-md transition-colors hover:bg-black/10 dark:hover:bg-white/10"
                                                    title="Edit Record"
                                                >
                                                    <EditIcon style={{ fontSize: '18px', color: '#3b82f6' }} />
                                                </button>
                                                <button
                                                    onClick={(e) => handleDelete(e, record)}
                                                    className="flex h-8 w-8 items-center justify-center rounded-md transition-colors hover:bg-red-500/10"
                                                    title="Delete Record"
                                                >
                                                    <DeleteIcon style={{ fontSize: '18px', color: '#ef4444' }} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                /* Beautiful Empty State Design */
                                <tr>
                                    <td colSpan={visibleColumns.length + 2} className="px-6 py-20 text-center">
                                        <div className="flex flex-col items-center justify-center space-y-3">
                                            <div 
                                                className="flex h-12 w-12 items-center justify-center rounded-full" 
                                                style={{ background: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)' }}
                                            >
                                                <SearchIcon style={{ fontSize: '24px', color: mutedText }} />
                                            </div>
                                            <div>
                                                <p className="text-base font-medium" style={{ color: theme.text }}>No records found</p>
                                                <p className="text-sm mt-1" style={{ color: mutedText }}>Get started by adding a new record to your database.</p>
                                            </div>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination Footer */}
                {totalPages > 1 && (
                    <div 
                        className="flex items-center justify-between px-6 py-3 border-t"
                        style={{ borderColor: borderColor, background: headerBg }}
                    >
                        <span className="text-sm" style={{ color: mutedText }}>
                            Showing <span className="font-medium" style={{ color: theme.text }}>{indexOfFirstRecord + 1}</span> to <span className="font-medium" style={{ color: theme.text }}>{Math.min(indexOfLastRecord, data.length)}</span> of <span className="font-medium" style={{ color: theme.text }}>{data.length}</span> results
                        </span>
                        
                        <div className="flex gap-1">
                            {Array.from({ length: totalPages }).map((_, index) => {
                                const pageNumber = index + 1;
                                const isActive = currentPage === pageNumber;
                                return (
                                    <button
                                        key={index}
                                        onClick={() => paginate(pageNumber)}
                                        className={`flex h-8 w-8 items-center justify-center rounded-md text-sm font-medium transition-colors ${
                                            isActive 
                                            ? 'bg-blue-500 shadow-sm' 
                                            : 'hover:bg-black/5 dark:hover:bg-white/5'
                                        }`}
                                        style={{ color: isActive ? '#fff' : theme.text }}
                                    >
                                        {pageNumber}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                )}
            </div>

            <EditBox theme={theme} open={editBoxOpen} onClose={handleEditBoxClose} record={selectedRecord} onSave={onSave} onAdd={onAdd} fieldsConfig={fieldsConfig} />
        </div>
    );
};

export default Table;
