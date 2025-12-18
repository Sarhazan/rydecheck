const { useState, useMemo, useEffect, useCallback, useRef } = React;

// --- Atomic UI Components ---

const Card = ({ children, className = "" }) => (
    <div className={`bg-white rounded-xl shadow-sm border border-gray-100 p-6 transition-all hover:shadow-md ${className}`}>
        {children}
    </div>
);

const Button = ({ children, onClick, disabled, variant = "primary", className = "" }) => {
    const variants = {
        primary: "bg-blue-600 hover:bg-blue-700 text-white shadow-blue-100",
        secondary: "bg-gray-100 hover:bg-gray-200 text-gray-700",
        success: "bg-emerald-500 hover:bg-emerald-600 text-white shadow-emerald-100",
        danger: "bg-rose-500 hover:bg-rose-600 text-white shadow-rose-100",
        purple: "bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-100",
        ghost: "bg-transparent hover:bg-gray-50 text-gray-600"
    };
    return (
        <button
            onClick={onClick}
            disabled={disabled}
            className={`px-5 py-2.5 rounded-xl font-medium transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm ${variants[variant]} ${className}`}
        >
            {children}
        </button>
    );
};

const Badge = ({ children, variant = "default" }) => {
    const variants = {
        default: "bg-gray-100 text-gray-800",
        blue: "bg-blue-50 text-blue-700 border border-blue-100",
        green: "bg-emerald-50 text-emerald-700 border border-emerald-100",
        red: "bg-rose-50 text-rose-700 border border-rose-100",
        orange: "bg-amber-50 text-amber-700 border border-amber-100"
    };
    return (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${variants[variant]}`}>
            {children}
        </span>
    );
};

// FileUpload Component with animation support
const FileUpload = ({ label, onFileSelect, accept, fileName, isLoading, isSuccess, secondaryLabel }) => {
    const [dragOver, setDragOver] = useState(false);

    const handleDrop = (e) => {
        e.preventDefault();
        setDragOver(false);
        const file = e.dataTransfer.files[0];
        if (file) onFileSelect(file);
    };

    return (
        <div className="flex-1 min-w-[240px]">
            <label className="block text-sm font-bold text-gray-700 mb-2 px-1">
                {label}
                {secondaryLabel && <span className="text-gray-400 font-normal mr-2">({secondaryLabel})</span>}
            </label>
            <div
                className={`relative overflow-hidden border-2 border-dashed rounded-2xl p-8 text-center transition-all cursor-pointer group ${dragOver ? 'border-blue-500 bg-blue-50 shadow-lg scale-[1.02]' : 'border-gray-200 bg-white hover:border-blue-400 hover:bg-blue-50/30'
                    } ${isSuccess ? 'border-emerald-500 bg-emerald-50/30' : ''}`}
                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={handleDrop}
                onClick={() => document.getElementById(`file-${label}`).click()}
            >
                <input
                    type="file"
                    accept={accept}
                    onChange={(e) => onFileSelect(e.target.files[0])}
                    className="hidden"
                    id={`file-${label}`}
                />

                {isLoading ? (
                    <div className="flex flex-col items-center gap-3 py-2">
                        <div className="w-10 h-10 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin"></div>
                        <span className="text-sm font-medium text-blue-600 animate-pulse">מעבד קובץ...</span>
                    </div>
                ) : (
                    <div className="flex flex-col items-center gap-3">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-transform group-hover:scale-110 ${isSuccess ? 'bg-emerald-100 text-emerald-600' : 'bg-blue-50 text-blue-500'}`}>
                            {isSuccess ? (
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                                </svg>
                            ) : (
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                                </svg>
                            )}
                        </div>
                        <div className="space-y-1">
                            <span className="text-sm font-bold text-gray-700 block">
                                {fileName ? fileName : 'לחץ להעלאה או גרור לכאן'}
                            </span>
                            {!fileName && <span className="text-xs text-gray-400">תומך ב-CSV, XLSX</span>}
                        </div>
                        {isSuccess && <Badge variant="green">נטען בהצלחה</Badge>}
                    </div>
                )}
            </div>
        </div>
    );
};

// CustomSelect Component
const CustomSelect = ({ options, value, onChange, placeholder, className }) => {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef(null);

    useEffect(() => {
        if (!isOpen) return;
        const handleClickOutside = (e) => {
            if (containerRef.current && !containerRef.current.contains(e.target)) setIsOpen(false);
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [isOpen]);

    return (
        <div ref={containerRef} className={`relative ${className}`}>
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-right flex justify-between items-center hover:border-blue-400 hover:shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            >
                <span className={!value ? 'text-gray-400' : 'font-medium text-gray-700'}>
                    {value || placeholder}
                </span>
                <svg className={`w-4 h-4 text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
            </button>
            {isOpen && (
                <div className="absolute top-full left-0 mt-2 w-full bg-white border border-gray-100 rounded-xl shadow-xl max-h-60 overflow-y-auto z-[100] animate-in fade-in slide-in-from-top-2 duration-200">
                    {options.map((opt, idx) => (
                        <div
                            key={idx}
                            onClick={() => { onChange(opt); setIsOpen(false); }}
                            className="px-4 py-3 hover:bg-blue-50 cursor-pointer text-gray-700 transition font-medium border-b border-gray-50 last:border-0"
                        >
                            {opt}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

// DepartmentManager Component
const DepartmentManager = ({ departments, onAdd, onRemove }) => {
    const [newDept, setNewDept] = useState('');

    const handleAdd = () => {
        if (newDept.trim() && !departments.includes(newDept.trim())) {
            onAdd(newDept.trim());
            setNewDept('');
        }
    };

    return (
        <Card className="mb-6 border-r-4 border-blue-500">
            <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-800">ניהול מחלקות</h3>
            </div>
            <div className="flex flex-wrap gap-2 mb-8 min-h-[40px]">
                {departments.length > 0 ? departments.map((dept, idx) => (
                    <Badge key={idx} variant="blue">
                        {dept}
                        <button onClick={() => onRemove(dept)} className="mr-2 text-blue-300 hover:text-blue-600 transition-colors">
                            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                            </svg>
                        </button>
                    </Badge>
                )) : (
                    <span className="text-gray-400 text-sm italic">טרם נוספו מחלקות</span>
                )}
            </div>
            <div className="flex gap-3">
                <input
                    type="text"
                    value={newDept}
                    onChange={(e) => setNewDept(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleAdd()}
                    placeholder="הוסף שם מחלקה..."
                    className="flex-1 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
                />
                <Button onClick={handleAdd} variant="success">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    הוסף
                </Button>
            </div>
        </Card>
    );
};

// ResultsTable Component
const ResultsTable = ({ title, columns, data, filterOptions, currentFilter, onFilterChange, colorRow }) => {
    return (
        <Card className="mb-6 overflow-hidden !p-0">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 p-6 border-b border-gray-50">
                <h3 className="text-xl font-bold text-gray-800 flex items-center gap-3">
                    <span className="w-1.5 h-8 bg-blue-600 rounded-full"></span>
                    {title}
                    <Badge variant="blue">{data.length}</Badge>
                </h3>
                {filterOptions && (
                    <div className="flex items-center gap-1.5 bg-gray-50/80 p-1 rounded-xl border border-gray-100">
                        {filterOptions.map((opt, idx) => (
                            <button
                                key={idx}
                                onClick={() => onFilterChange(opt.value)}
                                className={`px-4 py-1.5 rounded-lg text-sm font-bold transition-all ${currentFilter === opt.value
                                    ? 'bg-white shadow-sm text-blue-600 ring-1 ring-black/5'
                                    : 'text-gray-400 hover:text-gray-600'
                                    }`}
                            >
                                {opt.label}
                            </button>
                        ))}
                    </div>
                )}
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-right">
                    <thead>
                        <tr className="bg-gray-50/50">
                            {columns.map((col, idx) => (
                                <th key={idx} className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest border-b border-gray-50">
                                    {col.label}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {data.length > 0 ? data.map((row, idx) => (
                            <tr
                                key={idx}
                                className={`hover:bg-blue-50/30 transition-colors ${colorRow ? colorRow(row) : (idx % 2 === 0 ? 'bg-white' : 'bg-gray-50/10')}`}
                            >
                                {columns.map((col, cIdx) => (
                                    <td key={cIdx} className="px-6 py-4 text-sm text-gray-700 font-medium">
                                        {row[col.key]}
                                    </td>
                                ))}
                            </tr>
                        )) : (
                            <tr>
                                <td colSpan={columns.length} className="px-6 py-12 text-center text-gray-400 italic">
                                    אין נתונים להצגה
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </Card>
    );
};

// --- Utilities ---

const parsePrice = (val) => {
    if (val == null) return 0;
    if (typeof val === 'number') return val;
    const str = val.toString().trim().replace(/[^\d.-]/g, '');
    return parseFloat(str) || 0;
};

const getPriceFromRow = (row, primaryKey) => {
    if (!row) return 0;
    if (row[primaryKey] !== undefined) return parsePrice(row[primaryKey]);
    const keys = Object.keys(row);
    for (let key of keys) {
        const k = key.toLowerCase();
        if (k.includes('מחיר מלא') || k.includes('סה"כ ללקוח') || k === 'מחיר') return parsePrice(row[key]);
    }
    return 0;
};

const formatDate = (val) => {
    if (!val) return '';
    if (typeof val === 'number') {
        const date = new Date(Math.round((val - 25569) * 86400 * 1000));
        return `${String(date.getDate()).padStart(2, '0')}/${String(date.getMonth() + 1).padStart(2, '0')}/${date.getFullYear()} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
    }
    const str = String(val).trim();
    if (str.includes('/')) {
        const p = str.split(/[\/\s:]+/);
        if (p.length >= 3) {
            const year = p[2].length === 2 ? '20' + p[2] : p[2];
            let time = (p[3] && p[4]) ? ` ${p[3].padStart(2, '0')}:${p[4].padStart(2, '0')}` : "";
            return `${p[0].padStart(2, '0')}/${p[1].padStart(2, '0')}/${year}${time}`;
        }
    }
    return str;
};

const getTimestamp = (val) => {
    if (!val) return 0;
    if (typeof val === 'number') return (val - 25569) * 86400 * 1000;
    const p = String(val).trim().split(/[\/\s:]+/);
    if (p.length >= 3) {
        let y = parseInt(p[2]); if (y < 100) y += 2000;
        return new Date(y, parseInt(p[1]) - 1, parseInt(p[0]), p[3] ? parseInt(p[3]) : 0, p[4] ? parseInt(p[4]) : 0).getTime();
    }
    return 0;
};

const isSummaryRow = (row) => {
    if (!row) return false;
    return Object.values(row).some(v => /סה"כ|total|סיכום|summary/i.test(String(v)));
};

const parseCSV = (file) => new Promise((res, rej) => {
    Papa.parse(file, {
        header: true, encoding: 'UTF-8', skipEmptyLines: true,
        complete: (results) => res(results.data.filter(r => !isSummaryRow(r))),
        error: rej
    });
});

const parseExcel = (file) => new Promise((res, rej) => {
    const reader = new FileReader();
    reader.onload = (e) => {
        try {
            const data = new Uint8Array(e.target.result);
            const wb = XLSX.read(data, { type: 'array' });
            const ws = wb.Sheets[wb.SheetNames[0]];
            const json = XLSX.utils.sheet_to_json(ws);
            res(json.filter(r => !isSummaryRow(r)));
        } catch (err) { rej(err); }
    };
    reader.onerror = rej;
    reader.readAsArrayBuffer(file);
});

const extractPassengerIds = (field) => {
    if (!field) return [];
    return field.split(';').map(p => {
        const matched = p.trim().match(/(\d+)$/);
        return matched ? matched[1] : null;
    }).filter(Boolean);
};

// --- Analysis Engine ---

const performMainAnalysis = (mainData, supplier1Data, supplier2Data, employeeLookup) => {
    const s1Comp = [], s2Comp = [], noPass = [], zeroPrice = [], unmapped = new Map(), deptCosts = {};
    const mainMap = {};
    mainData.forEach(r => { if (r['_ID']) mainMap[r['_ID']] = r; });

    const processSupp = (data, target, priceKey, label) => {
        data.forEach(sr => {
            const id = String(sr['מספר ויזה'] || '').trim();
            if (!id) return;
            const sp = getPriceFromRow(sr, priceKey);
            const mr = mainMap[id];
            const date = formatDate(sr['תאריך']);
            if (mr) {
                const op = getPriceFromRow(mr, 'מחיר');
                const diff = Math.abs(op - sp);
                target.push({
                    rideId: id,
                    date: formatDate(mr['תאריך']) || date,
                    passengers: mr['נוסעים'],
                    origin: mr['מוצא'] || mr['Source'] || '',
                    destination: mr['יעד'] || mr['Destination'] || '',
                    ourPrice: op,
                    suppPrice: sp,
                    diff: diff.toFixed(2),
                    status: diff < 0.01 ? 'תקין' : 'פער מחיר',
                    _ts: getTimestamp(mr['תאריך'] || sr['תאריך'])
                });
            } else {
                target.push({
                    rideId: id,
                    date,
                    passengers: '-',
                    origin: '',
                    destination: '',
                    ourPrice: 0,
                    suppPrice: sp,
                    diff: sp.toFixed(2),
                    status: 'חסר במערכת שלנו',
                    _ts: getTimestamp(sr['תאריך'])
                });
            }
        });
    };

    processSupp(supplier1Data, s1Comp, 'סה"כ ללקוח-לאחר הנחה', 'בון תור');
    processSupp(supplier2Data, s2Comp, 'סה"כ ללקוח-לפני מעמ', 'חורי');

    const matchedIds = new Set([...s1Comp, ...s2Comp].map(r => r.rideId));
    mainData.forEach(r => {
        const id = String(r['_ID'] || '').trim();
        if (!id || matchedIds.has(id)) return;
        const op = getPriceFromRow(r, 'מחיר');
        const comp = {
            rideId: id,
            date: formatDate(r['תאריך']),
            passengers: r['נוסעים'],
            origin: r['מוצא'] || r['Source'] || '',
            destination: r['יעד'] || r['Destination'] || '',
            ourPrice: op,
            suppPrice: 0,
            diff: op.toFixed(2),
            status: 'חסר אצל ספק',
            _ts: getTimestamp(r['תאריך'])
        };
        if (r['ספק'] === 'בון תור') s1Comp.push(comp);
        else if (r['ספק'] === 'חורי') s2Comp.push(comp);
    });

    const sortFn = (a, b) => a._ts - b._ts;
    s1Comp.sort(sortFn); s2Comp.sort(sortFn);

    mainData.forEach(r => {
        const id = String(r['_ID'] || '').trim(), pass = r['נוסעים'], price = getPriceFromRow(r, 'מחיר'), date = formatDate(r['תאריך']), supp = r['ספק'] || '';
        if (price === 0) zeroPrice.push({ rideId: id, date, passengers: pass, supplier: supp });
        if (!pass || !pass.trim()) { noPass.push({ rideId: id, date, supplier: supp, price }); return; }

        const pIds = extractPassengerIds(pass);
        pIds.forEach(pid => {
            if (!employeeLookup[pid] && !unmapped.has(pid)) {
                let name = pid; const m = pass.match(new RegExp(`([^;]+)\\s+${pid}`)); if (m) name = m[1].trim();
                unmapped.set(pid, { passengerId: pid, name });
            }
            const dept = employeeLookup[pid];
            if (dept) {
                if (!deptCosts[dept]) deptCosts[dept] = [];
                deptCosts[dept].push({ rideId: id, date, passengers: pass, fullPrice: price, totalPassengers: pIds.length, deptPassengerCount: 1, deptShare: (price / pIds.length).toFixed(2) });
            }
        });
    });

    return { supplier1Comparison: s1Comp, supplier2Comparison: s2Comp, ridesWithoutPassengers: noPass, ridesWithZeroPrice: zeroPrice, unmappedEmployees: Array.from(unmapped.values()), departmentCosts: deptCosts };
};

// --- Main App Component ---

const App = () => {
    // Files
    const [mainFile, setMainFile] = useState(null);
    const [supplier1File, setSupplier1File] = useState(null);
    const [supplier2File, setSupplier2File] = useState(null);
    const [employeeFile, setEmployeeFile] = useState(null);

    // Data
    const [mainData, setMainData] = useState([]);
    const [supplier1Data, setSupplier1Data] = useState([]);
    const [supplier2Data, setSupplier2Data] = useState([]);
    const [employeeData, setEmployeeData] = useState([]);

    // UI & Logic
    const [supplierStage, setSupplierStage] = useState(0); // 0: Bon-Tor, 1: Transitioning, 2: Khoury, 3: Done
    const [departments, setDepartments] = useState([]);
    const [manualAssignments, setManualAssignments] = useState({});
    const [analyzed, setAnalyzed] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [filters, setFilters] = useState({ s1: 'all', s2: 'all' });
    const [exportDept, setExportDept] = useState('');

    useEffect(() => {
        const d = localStorage.getItem('departmentList'), a = localStorage.getItem('manualDepartmentAssignments');
        if (d) setDepartments(JSON.parse(d)); if (a) setManualAssignments(JSON.parse(a));
    }, []);

    useEffect(() => { localStorage.setItem('departmentList', JSON.stringify(departments)); }, [departments]);
    useEffect(() => { localStorage.setItem('manualDepartmentAssignments', JSON.stringify(manualAssignments)); }, [manualAssignments]);

    const handleEmployeeFile = async (f) => {
        setEmployeeFile(f);
        try {
            const data = await parseCSV(f); setEmployeeData(data);
            const depts = new Set(); data.forEach(e => { if (e['מחלקה']?.trim()) depts.add(e['מחלקה'].trim()); });
            setDepartments(Array.from(depts));
        } catch (e) { setError('שגיאה בקובץ עובדים: ' + e.message); }
    };

    const handleSupplierUpload = async (f) => {
        try {
            if (supplierStage === 0) {
                setSupplier1File(f);
                setSupplierStage(1);
                const data = await parseExcel(f); setSupplier1Data(data);
                setTimeout(() => setSupplierStage(2), 1200);
            } else if (supplierStage === 2) {
                setSupplier2File(f);
                const data = await parseExcel(f); setSupplier2Data(data);
                setSupplierStage(3);
            }
        } catch (e) { setError('שגיאה בקובץ ספק: ' + e.message); }
    };

    const analyzeData = async () => {
        setLoading(true); setError('');
        try {
            const md = await parseCSV(mainFile); setMainData(md);
            setAnalyzed(true);
        } catch (e) { setError('שגיאה בניתוח: ' + e.message); }
        finally { setLoading(false); }
    };

    const clearData = () => {
        setMainFile(null); setSupplier1File(null); setSupplier2File(null); setEmployeeFile(null);
        setMainData([]); setSupplier1Data([]); setSupplier2Data([]); setEmployeeData([]);
        setAnalyzed(false); setLoading(false); setError(''); setSupplierStage(0); setExportDept('');
    };

    const employeeLookup = useMemo(() => {
        const l = {}; employeeData.forEach(e => { if (e['מספר נוסע']) l[e['מספר נוסע']] = e['מחלקה'] || ''; });
        return { ...l, ...manualAssignments };
    }, [employeeData, manualAssignments]);

    const results = useMemo(() => {
        if (!analyzed) return null;
        return performMainAnalysis(mainData, supplier1Data, supplier2Data, employeeLookup);
    }, [analyzed, mainData, supplier1Data, supplier2Data, employeeLookup]);

    const exportHandler = (dept) => {
        if (!results || !results.deptCosts[dept]) return alert('אין נתונים');
        const data = results.deptCosts[dept];
        const rows = [['מספר נסיעה', 'תאריך', 'נוסעים', 'מחיר מלא', 'מספר נוסעים', 'חלק המחלקה']];
        let total = 0; data.forEach(r => { rows.push([r.rideId, r.date, r.passengers, r.fullPrice, r.totalPassengers, r.deptShare]); total += parseFloat(r.deptShare); });
        rows.push(['', '', '', '', 'סה"כ', total.toFixed(2)]);
        const ws = XLSX.utils.aoa_to_sheet(rows), wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, dept);
        XLSX.writeFile(wb, `${dept}_report.xlsx`);
    };

    const filterData = (data, filter) => {
        if (filter === 'all') return data;
        if (filter === 'issues') return data.filter(r => r.status !== 'תקין');
        if (filter === 'price_diff') return data.filter(r => r.status === 'פער מחיר');
        if (filter === 'missing') return data.filter(r => r.status.includes('חסר'));
        return data;
    };

    return (
        <div className="max-w-6xl mx-auto p-8 font-['Heebo']">
            <header className="text-center mb-12">
                <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-indigo-500 mb-3 tracking-tighter">RydeCheck</h1>
                <p className="text-gray-400 font-medium">מערכת חכמה להתאמת נסיעות וניהול תקציב</p>
            </header>

            {error && <div className="bg-rose-50 border-r-4 border-rose-500 text-rose-700 p-4 rounded-xl mb-8 flex items-center gap-3">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
                <span className="font-bold">{error}</span>
            </div>}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
                <FileUpload label="קובץ רייד ראשי" accept=".csv" onFileSelect={setMainFile} fileName={mainFile?.name} isSuccess={!!mainFile} />

                <FileUpload
                    label={supplierStage < 2 ? "ספק 1 - בון תור" : "ספק 2 - מוניות חורי"}
                    secondaryLabel={supplierStage === 3 ? "2/2 קבצים נטענו" : supplierStage >= 2 ? "1/2 קבצים נטענו" : "0/2 קבצים נטענו"}
                    accept=".xlsx"
                    onFileSelect={handleSupplierUpload}
                    isLoading={supplierStage === 1}
                    isSuccess={supplierStage === 3}
                    fileName={supplierStage === 3 ? "כל הספקים נטענו" : (supplierStage === 2 ? supplier1File?.name : (supplierStage === 1 ? 'מעבד...' : ''))}
                />

                <FileUpload label="מסד נתונים עובדים" accept=".csv" onFileSelect={handleEmployeeFile} fileName={employeeFile?.name} isSuccess={!!employeeFile} />
            </div>

            <div className="flex justify-center gap-4 mb-12">
                <Button onClick={clearData} variant="ghost" className="text-gray-400 hover:text-gray-600">נקה הכל</Button>
                <Button onClick={analyzeData} disabled={!mainFile || supplierStage < 3 || !employeeFile || loading} className="px-12 py-4 text-lg">
                    {loading ? 'מנתח...' : 'התחל ניתוח נתונים'}
                </Button>
            </div>

            {departments.length > 0 && <DepartmentManager departments={departments.sort()} onAdd={d => setDepartments([...departments, d])} onRemove={d => setDepartments(departments.filter(x => x !== d))} />}

            {results && (
                <div className="space-y-10 animate-in fade-in slide-in-from-bottom-5 duration-700">
                    <ResultsTable
                        title="בון תור - השוואה"
                        columns={[
                            { key: 'rideId', label: 'נסיעה' },
                            { key: 'date', label: 'תאריך' },
                            { key: 'origin', label: 'מוצא' },
                            { key: 'destination', label: 'יעד' },
                            { key: 'ourPrice', label: 'שלנו' },
                            { key: 'suppPrice', label: 'ספק' },
                            { key: 'status', label: 'סטטוס' }
                        ]}
                        data={filterData(results.supplier1Comparison, filters.s1)}
                        currentFilter={filters.s1}
                        onFilterChange={v => setFilters({ ...filters, s1: v })}
                        filterOptions={[{ value: 'all', label: 'הכל' }, { value: 'issues', label: 'בעיות' }]}
                        colorRow={r => r.status !== 'תקין' ? 'bg-amber-50/50' : ''}
                    />
                    <ResultsTable
                        title="חורי - השוואה"
                        columns={[
                            { key: 'rideId', label: 'נסיעה' },
                            { key: 'date', label: 'תאריך' },
                            { key: 'origin', label: 'מוצא' },
                            { key: 'destination', label: 'יעד' },
                            { key: 'ourPrice', label: 'שלנו' },
                            { key: 'suppPrice', label: 'ספק' },
                            { key: 'status', label: 'סטטוס' }
                        ]}
                        data={filterData(results.supplier2Comparison, filters.s2)}
                        currentFilter={filters.s2}
                        onFilterChange={v => setFilters({ ...filters, s2: v })}
                        filterOptions={[{ value: 'all', label: 'הכל' }, { value: 'issues', label: 'בעיות' }]}
                        colorRow={r => r.status !== 'תקין' ? 'bg-amber-50/50' : ''}
                    />

                    {Object.keys(results.departmentCosts).length > 0 && (
                        <Card className="border-t-4 border-indigo-500">
                            <h3 className="text-xl font-bold mb-6">מרכז ייצוא דוקטורים למחלקות</h3>
                            <div className="flex flex-col md:flex-row gap-4">
                                <CustomSelect options={Object.keys(results.departmentCosts).sort()} value={exportDept} onChange={setExportDept} placeholder="בחר מחלקה לייצוא..." className="flex-1" />
                                <Button onClick={() => exportHandler(exportDept)} disabled={!exportDept} variant="purple" className="md:w-64">ייצא דוח Excel</Button>
                            </div>
                        </Card>
                    )}
                </div>
            )}
        </div>
    );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
