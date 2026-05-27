import React, { useState, useEffect, useMemo } from "react";
import "./DataGrid.css";
import {
  FileSpreadsheet,
  Filter,
  RefreshCwIcon,
  Trash2Icon,
  Loader2,
  ChevronLeft,
  ChevronRight,
  PencilIcon,
  Check,
  X,
} from "lucide-react";
import { DataGridHelper } from "./DataGridHelper";
import { useTheme } from "@/app/Utils/Theme/ThemeProvider";

interface FieldConfig {
  type: string;
  label?: string;
  isEditable?: boolean;
}

interface DataGridProps {
  dataOverride?: any[];
  dataSource?: string;
  fieldsConfig: Record<string, FieldConfig>;
  onRowClick?: (record: any) => void;
  className?: string;
  isSRRequired?: boolean;
  isSelectionEnabled?: boolean;
  schema?: string;
  themes?: boolean;
  isCellEditable?: (record: any, field: string, config: FieldConfig) => boolean;
}

const DataGrid: React.FC<DataGridProps> = ({
  dataOverride,
  fieldsConfig,
  onRowClick,
  className,
  isSRRequired = true,
  isSelectionEnabled = false,
  dataSource,
  schema,
  themes,
  isCellEditable,
}) => {
  const { theme } = useTheme();
  const isDark = theme.text === "#FFFFFF";
  const dgHelper = useMemo(() => new DataGridHelper(), []);
  const [data, setData] = useState<any[]>([]);
  const [selectedRows, setSelectedRows] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [editingCell, setEditingCell] = useState<{ rowIndex: number; field: string } | null>(null);
  const [editingValue, setEditingValue] = useState<string>("");
  const pageSize = 10;

  useEffect(() => {
    let isMounted = true;

    const bindGridData = async () => {
      dgHelper.setSchema(schema);
      if (dataSource) {
        dgHelper.setUrl(dataSource);
        const remoteData = await dgHelper.callDataSource(dataSource);
        if (isMounted) setData(remoteData || []);
        return;
      }

      dgHelper.setData(dataOverride || []);
      if (isMounted) setData(dgHelper.getData() || []);
    };

    bindGridData().catch(() => {
      if (isMounted) setData([]);
    });

    return () => {
      isMounted = false;
    };
  }, [dgHelper, dataSource, schema]);

  useEffect(() => {
    if (dataSource) return;
    dgHelper.setSchema(schema);
    dgHelper.setData(dataOverride || []);
    setData(dgHelper.getData() || []);
  }, [dgHelper, dataOverride, dataSource, schema]);

  const totalPages = Math.ceil(data.length / pageSize);
  const startIndex = (page - 1) * pageSize;
  const visibleData = data.slice(startIndex, startIndex + pageSize);

  const capitalizeFirstLetter = (text: string) =>
    text.charAt(0).toUpperCase() + text.slice(1);

  // ✅ Single checkbox click
  const handleCheckBoxChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    row: any
  ) => {
    e.stopPropagation();
    setSelectedRows((prev) =>
      prev.includes(row)
        ? prev.filter((r) => r !== row)
        : [...prev, row]
    );
  };

  // ✅ Select All
  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.stopPropagation();
    e.target.checked ? setSelectedRows(data) : setSelectedRows([]);
  };

  const isAllSelected = data.length > 0 && selectedRows.length === data.length;

  // ✅ Refresh button logic
  const handleRefreshClick = async () => {
    setIsLoading(true);
    if (dataSource) {
      const refreshedData = await dgHelper.callDataSource(dataSource);
      setData(refreshedData || []);
    } else {
      dgHelper.setData(dataOverride || []);
      setData(dgHelper.getData() || []);
    }
    setSelectedRows([]);
    setIsLoading(false);
  };

  // ✅ Pagination navigation
  const handlePrev = () => setPage((p) => Math.max(1, p - 1));
  const handleNext = () => setPage((p) => Math.min(totalPages, p + 1));

  const handleStartCellEdit = (record: any, field: string, rowIndex: number): void => {
    setEditingCell({ rowIndex, field });
    setEditingValue(String(record[field] ?? ""));
  };

  const handleCellInputChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setEditingValue(e.target.value);
  };

  const handleSaveCellEdit = (record: any, field: string): void => {
    // Template hook: wire API update logic here later.
    const newValue = editingValue;
    setData((prev) =>
      prev.map((row) => (row === record ? { ...row, [field]: newValue } : row))
    );
    setEditingCell(null);
    setEditingValue("");
  };

  const handleCancelCellEdit = (): void => {
    // Template hook: add rollback/cleanup logic here later.
    setEditingCell(null);
    setEditingValue("");
  };

  return (
    <div
      className={`relative overflow-x-auto ${className || ""} border rounded-lg ${isDark ? "datagrid-dark" : "datagrid-light"}`}
    >
      {/* 🔹 Loader Overlay */}
      {isLoading && (
        <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center z-10 rounded-lg">
          <Loader2 className="animate-spin text-white" size={36} />
          <p className="text-white mt-2 text-sm">Refreshing data...</p>
        </div>
      )}

      {/* 🔹 Top Action Bar */}
      <div className="actions-grid p-2 px-3 flex justify-between items-center">
        <input
          type="text"
          className="actions-grid-searchbox p-1 rounded text-black"
          placeholder="Search here..."
        />

        <div className="flex gap-2">
          <button className="action-grid-buttons border rounded-full p-1 text-red-500">
            <Trash2Icon size={18} />
          </button>
          <button className="action-grid-buttons border rounded-full p-1 text-green-500">
            <FileSpreadsheet size={18} />
          </button>
          <button className="action-grid-buttons border rounded-full p-1">
            <Filter size={18} />
          </button>
          <button
            onClick={handleRefreshClick}
            disabled={isLoading}
            className="action-grid-buttons border rounded-full p-1 hover:rotate-90 transition-transform"
          >
            <RefreshCwIcon size={18} />
          </button>
        </div>
      </div>

      {/* 🔹 Data Table */}
      <table className="datagrid-table min-w-100 w-full">
        <thead>
          <tr>
            {isSelectionEnabled && (
              <th className="px-4 py-2">
                <input
                  type="checkbox"
                  className="input-grid-checkbox"
                  onChange={handleSelectAll}
                  checked={isAllSelected}
                />
              </th>
            )}
            {isSRRequired && <th className="px-4 py-2">Serial No</th>}

            {Object.keys(fieldsConfig).map((field) => {
              const config = fieldsConfig[field];
              if (config.type === "hidden" || config.type === "checkbox")
                return null;
              const headerLabel =
                config.label || capitalizeFirstLetter(field);
              return (
                <th key={field} className="px-4 py-2">
                  {headerLabel}
                </th>
              );
            })}
          </tr>
        </thead>

        <tbody>
          {visibleData.map((record, index) => (
            <tr
              key={record.id || index}
              onClick={() => onRowClick && onRowClick(record)}
              className="cursor-pointer transition-colors"
            >
              {isSelectionEnabled && (
                <td className="px-4 py-2">
                  <input
                    type="checkbox"
                    className="input-grid-checkbox"
                    onChange={(e) => handleCheckBoxChange(e, record)}
                    checked={selectedRows.includes(record)}
                  />
                </td>
              )}
              {isSRRequired && (
                <td className="px-4 py-2">{startIndex + index + 1}</td>
              )}

              {Object.keys(fieldsConfig).map((field) => {
                const config = fieldsConfig[field];
                if (config.type === "hidden" || config.type === "checkbox")
                  return null;

                const value = record[field];
                let displayValue: any;
                if (value === null || value === undefined) {
                  displayValue = "-";
                } else if (typeof value === "object") {
                  try {
                    displayValue = JSON.stringify(value);
                  } catch {
                    displayValue = "[object]";
                  }
                } else if (typeof value === "string" && value.length > 30) {
                  displayValue = `${value.substring(0, 30)}...`;
                } else {
                  displayValue = value;
                }

                const rowIndex = startIndex + index;
                const isEditingCurrentCell =
                  editingCell?.rowIndex === rowIndex && editingCell?.field === field;

                return (
                  <td key={field} className="px-4 py-2">
                    <div className="flex items-center">
                      {(() => {
                        const canEditCell = isCellEditable
                          ? isCellEditable(record, field, config)
                          : record.isEditable || !!config.isEditable;

                        if (!canEditCell) return displayValue;

                        if (isEditingCurrentCell) {
                          return (
                            <>
                              <input
                                type="text"
                                value={editingValue}
                                onChange={handleCellInputChange}
                                onClick={(e) => e.stopPropagation()}
                                className="bg-transparent border rounded px-2 py-1 focus:outline-none w-auto"
                                style={{ color: theme.text }}
                              />
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleSaveCellEdit(record, field);
                                }}
                                className="ml-1 text-green-400"
                                title="Save"
                              >
                                <Check size={14} />
                              </button>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleCancelCellEdit();
                                }}
                                className="ml-1 text-red-400"
                                title="Cancel"
                              >
                                <X size={14} />
                              </button>
                            </>
                          );
                        }

                        return (
                          <>
                            <span>{displayValue}</span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleStartCellEdit(record, field, rowIndex);
                              }}
                              className="ml-1 text-gray-400"
                              title="Edit"
                            >
                              <PencilIcon size={14} className="inline-block" />
                            </button>
                          </>
                        );
                      })()}
                    </div>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>

      {/* 🔹 Pagination Footer */}
      <div className="datagrid-footer flex justify-between items-center px-4 py-2 text-sm">
        <div>
          Showing{" "}
          <span className="font-semibold">
            {startIndex + 1}-{Math.min(startIndex + pageSize, data.length)}
          </span>{" "}
          of <span className="font-semibold">{data.length}</span> entries
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handlePrev}
            disabled={page === 1}
            className={`p-1 rounded-full border ${page === 1
                ? "opacity-40 cursor-not-allowed"
                : "hover:bg-slate-500"
              }`}
          >
            <ChevronLeft size={18} />
          </button>
          <span>
            Page <strong>{page}</strong> of {totalPages || 1}
          </span>
          <button
            onClick={handleNext}
            disabled={page === totalPages}
            className={`p-1 rounded-full border ${page === totalPages
                ? "opacity-40 cursor-not-allowed"
                : "hover:bg-slate-500"
              }`}
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default DataGrid;
