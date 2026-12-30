import React from 'react'

/**
 * Reusable responsive data table.
 * - On md+ screens: clean scrollable horizontal table with crisp hover states.
 * - On compact screens (< md): renders `renderMobileCard(row, index)` if provided,
 *   otherwise falls back to smooth horizontal scrolling.
 */
const DataTable = ({
    columns = [],
    rows = [],
    rowKey = (row, index) => row?.id ?? index,
    renderMobileCard = null,
    className = '',
}) => {
    const getAlignClass = (align) => {
        if (align === 'right') return 'text-right'
        if (align === 'center') return 'text-center'
        return 'text-left'
    }

    return (
        <div className={`w-full ${className}`}>
            {renderMobileCard && (
                <div className="grid grid-cols-1 gap-3 md:hidden">
                    {rows.map((row, index) => (
                        <div
                            key={rowKey(row, index)}
                            className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
                        >
                            {renderMobileCard(row, index)}
                        </div>
                    ))}
                </div>
            )}

            <div className={`w-full overflow-x-auto ${renderMobileCard ? 'hidden md:block' : 'block'}`}>
                <table className="w-full min-w-[600px] border-collapse text-sm">
                    <thead>
                        <tr className="border-b border-slate-200 bg-slate-50/80">
                            {columns.map((col) => (
                                <th
                                    key={col.key}
                                    scope="col"
                                    className={`px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500 whitespace-nowrap ${getAlignClass(col.align)} ${col.headerClassName ?? ''}`}
                                >
                                    {col.header}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 bg-white">
                        {rows.map((row, index) => (
                            <tr
                                key={rowKey(row, index)}
                                className="transition-colors duration-100 hover:bg-slate-50/80"
                            >
                                {columns.map((col) => (
                                    <td
                                        key={col.key}
                                        className={`px-4 py-3.5 text-slate-700 align-middle ${getAlignClass(col.align)} ${col.cellClassName ?? ''}`}
                                    >
                                        {col.render ? col.render(row, index) : row[col.key]}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default DataTable
