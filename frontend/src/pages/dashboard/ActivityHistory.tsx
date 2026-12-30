import { useMemo, useState } from 'react';
import {
    Activity,
    CheckCircle2,
    XCircle,
    Upload,
    Sparkles,
    Wrench,
    Search,
    Download,
    Clock,
    User,
    Settings,
    X,
    FileText,
} from 'lucide-react';
import './ActivityHistory.css';

type ActivityCategory =
    | 'HITL Decision'
    | 'Maintenance'
    | 'AI Diagnostics'
    | 'Data Import'
    | 'System';

type ActivityStatus =
    | 'Approved'
    | 'Rejected'
    | 'Completed'
    | 'Detected'
    | 'Imported'
    | 'Updated';

interface ActivityLog {
    id: string;
    timestamp: string;
    dateLabel: string;
    category: ActivityCategory;
    status: ActivityStatus;
    title: string;
    description: string;
    actor: string;
    actorRole: 'Supervisor' | 'Teknisi' | 'AI Agent' | 'System';
    machineName?: string;
    referenceId?: string;
    note?: string;
}

const INITIAL_LOGS: ActivityLog[] = [
    {
        id: 'LOG-9012',
        timestamp: '19:42 WIB',
        dateLabel: '30 Des 2026',
        category: 'HITL Decision',
        status: 'Approved',
        title: 'Rekomendasi AI disetujui & dijadwalkan',
        description: 'Work order WO-2041 untuk Hydraulic Press A2 disetujui untuk inspeksi bearing.',
        actor: 'Alfian',
        actorRole: 'Supervisor',
        machineName: 'Hydraulic Press A2',
        referenceId: 'WO-2041',
        note: 'Dijadwalkan sebelum shift pagi agar tidak mengganggu target produksi.',
    },
    {
        id: 'LOG-9011',
        timestamp: '19:15 WIB',
        dateLabel: '30 Des 2026',
        category: 'AI Diagnostics',
        status: 'Detected',
        title: 'Anomali getaran & suhu terdeteksi',
        description: 'Isolation Forest mendeteksi lonjakan suhu bearing ke 86°C (confidence 94%).',
        actor: 'MECHORA AI Agent',
        actorRole: 'AI Agent',
        machineName: 'Hydraulic Press A2',
        referenceId: 'ANM-118',
        note: 'Rekomendasi otomatis dikirim ke antrean Maintenance untuk approval.',
    },
    {
        id: 'LOG-9010',
        timestamp: '18:50 WIB',
        dateLabel: '30 Des 2026',
        category: 'Data Import',
        status: 'Imported',
        title: 'Dataset sensor berhasil diimpor',
        description: 'File sensor_dec_2026_batch4.csv (1.240 baris) lolos validasi dan masuk database.',
        actor: 'Naufal',
        actorRole: 'Supervisor',
        referenceId: 'CSV-044',
    },
    {
        id: 'LOG-9009',
        timestamp: '16:20 WIB',
        dateLabel: '30 Des 2026',
        category: 'HITL Decision',
        status: 'Rejected',
        title: 'Rekomendasi jadwal perawatan ditolak',
        description: 'Penggantian oli preventif CNC Milling B2 ditunda sementara oleh supervisor.',
        actor: 'Amalia',
        actorRole: 'Supervisor',
        machineName: 'CNC Milling B2',
        referenceId: 'WO-2039',
        note: 'Jadwal bentrok dengan order prioritas shift 2. Dijadwalkan ulang minggu depan.',
    },
    {
        id: 'LOG-9008',
        timestamp: '14:05 WIB',
        dateLabel: '29 Des 2026',
        category: 'Maintenance',
        status: 'Completed',
        title: 'Perawatan rutin selesai dikerjakan',
        description: 'Kalibrasi sensor suhu & cek kebocoran pipa pada Cooling Pump E2 selesai.',
        actor: 'Budi Santoso',
        actorRole: 'Teknisi',
        machineName: 'Cooling Pump E2',
        referenceId: 'WO-2032',
        note: 'Semua parameter kembali normal setelah uji coba 20 menit.',
    },
    {
        id: 'LOG-9007',
        timestamp: '09:30 WIB',
        dateLabel: '29 Des 2026',
        category: 'System',
        status: 'Updated',
        title: 'Batas threshold suhu diperbarui',
        description: 'Ambang peringatan suhu bearing dinaikkan dari 80°C ke 82°C.',
        actor: 'System',
        actorRole: 'System',
        referenceId: 'CFG-012',
    },
];

const CATEGORY_FILTERS: Array<'All' | ActivityCategory> = [
    'All',
    'HITL Decision',
    'Maintenance',
    'AI Diagnostics',
    'Data Import',
    'System',
];

function getCategoryIcon(category: ActivityCategory) {
    switch (category) {
        case 'HITL Decision':
            return <CheckCircle2 size={16} />;
        case 'Maintenance':
            return <Wrench size={16} />;
        case 'AI Diagnostics':
            return <Sparkles size={16} />;
        case 'Data Import':
            return <Upload size={16} />;
        case 'System':
            return <Settings size={16} />;
    }
}

export default function ActivityHistory() {
    const [categoryFilter, setCategoryFilter] = useState<'All' | ActivityCategory>('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedLog, setSelectedLog] = useState<ActivityLog | null>(null);

    const stats = useMemo(() => {
        return {
            total: INITIAL_LOGS.length,
            approved: INITIAL_LOGS.filter((l) => l.status === 'Approved').length,
            rejected: INITIAL_LOGS.filter((l) => l.status === 'Rejected').length,
            completed: INITIAL_LOGS.filter((l) => l.status === 'Completed').length,
        };
    }, []);

    const filteredLogs = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        return INITIAL_LOGS.filter((log) => {
            const matchCategory = categoryFilter === 'All' || log.category === categoryFilter;
            const matchQuery =
                !q ||
                log.id.toLowerCase().includes(q) ||
                log.title.toLowerCase().includes(q) ||
                log.description.toLowerCase().includes(q) ||
                log.actor.toLowerCase().includes(q) ||
                (log.machineName?.toLowerCase().includes(q) ?? false) ||
                (log.referenceId?.toLowerCase().includes(q) ?? false);
            return matchCategory && matchQuery;
        });
    }, [categoryFilter, searchQuery]);

    const handleExportCsv = () => {
        const headers = ['ID', 'Tanggal', 'Waktu', 'Kategori', 'Status', 'Judul', 'Mesin', 'Ref ID', 'Aktor', 'Catatan'];
        const rows = filteredLogs.map((log) => [
            log.id,
            log.dateLabel,
            log.timestamp,
            log.category,
            log.status,
            log.title,
            log.machineName ?? '-',
            log.referenceId ?? '-',
            `${log.actor} (${log.actorRole})`,
            log.note ?? '-',
        ]);

        const escapeCsv = (value: string) => `"${value.replace(/"/g, '""')}"`;
        const csvContent = [
            headers.map(escapeCsv).join(','),
            ...rows.map((row) => row.map(escapeCsv).join(',')),
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'mechora-activity-history.csv';
        link.click();
        URL.revokeObjectURL(url);
    };

    return (
        <div className="act-page">
            {/* Header */}
            <div className="act-header">
                <div>
                    <h1 className="act-title">Activity History</h1>
                    <p className="act-subtitle">
                        Rekam jejak audit seluruh aktivitas sistem, diagnosa AI, keputusan approval, dan maintenance.
                    </p>
                </div>
                <button className="act-btn act-btn-outline" onClick={handleExportCsv}>
                    <Download size={16} />
                    Export CSV
                </button>
            </div>

            {/* KPI Strip */}
            <div className="act-kpi-grid">
                <div className="act-kpi-card">
                    <div className="act-kpi-icon act-icon-teal">
                        <Activity size={18} />
                    </div>
                    <div>
                        <p className="act-kpi-label">Total Aktivitas</p>
                        <p className="act-kpi-value">{stats.total}</p>
                    </div>
                </div>
                <div className="act-kpi-card">
                    <div className="act-kpi-icon act-icon-green">
                        <CheckCircle2 size={18} />
                    </div>
                    <div>
                        <p className="act-kpi-label">Approved</p>
                        <p className="act-kpi-value">{stats.approved}</p>
                    </div>
                </div>
                <div className="act-kpi-card">
                    <div className="act-kpi-icon act-icon-red">
                        <XCircle size={18} />
                    </div>
                    <div>
                        <p className="act-kpi-label">Rejected</p>
                        <p className="act-kpi-value">{stats.rejected}</p>
                    </div>
                </div>
                <div className="act-kpi-card">
                    <div className="act-kpi-icon act-icon-sky">
                        <Wrench size={18} />
                    </div>
                    <div>
                        <p className="act-kpi-label">Completed</p>
                        <p className="act-kpi-value">{stats.completed}</p>
                    </div>
                </div>
            </div>

            {/* Toolbar & Timeline */}
            <section className="act-panel">
                <div className="act-toolbar">
                    <div className="act-tabs">
                        {CATEGORY_FILTERS.map((cat) => (
                            <button
                                key={cat}
                                className={`act-tab ${categoryFilter === cat ? 'active' : ''}`}
                                onClick={() => setCategoryFilter(cat)}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    <div className="act-search">
                        <Search size={16} />
                        <input
                            type="text"
                            placeholder="Cari aktivitas, mesin, aktor, ID..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>

                <div className="act-timeline">
                    {filteredLogs.length === 0 ? (
                        <div className="act-empty">
                            <FileText size={24} />
                            <p>Tidak ada log aktivitas yang cocok dengan filter.</p>
                        </div>
                    ) : (
                        filteredLogs.map((log) => (
                            <article key={log.id} className="act-item">
                                <div className={`act-node act-node-${log.status.toLowerCase()}`}>
                                    {getCategoryIcon(log.category)}
                                </div>

                                <div className="act-item-card">
                                    <div className="act-item-top">
                                        <div className="act-item-heading">
                                            <span className="act-id">{log.id}</span>
                                            <span className="act-category">{log.category}</span>
                                            <span className={`act-status act-status-${log.status.toLowerCase()}`}>
                                                {log.status}
                                            </span>
                                        </div>
                                        <span className="act-time">
                                            <Clock size={13} /> {log.dateLabel} · {log.timestamp}
                                        </span>
                                    </div>

                                    <h3>{log.title}</h3>
                                    <p className="act-desc">{log.description}</p>

                                    <div className="act-item-bottom">
                                        <div className="act-meta">
                                            <span>
                                                <User size={13} /> {log.actor} ({log.actorRole})
                                            </span>
                                            {log.machineName && <span>Mesin: {log.machineName}</span>}
                                            {log.referenceId && <span className="act-ref">Ref: {log.referenceId}</span>}
                                        </div>
                                        <button
                                            className="act-btn-link"
                                            onClick={() => setSelectedLog(log)}
                                        >
                                            Lihat Detail
                                        </button>
                                    </div>
                                </div>
                            </article>
                        ))
                    )}
                </div>
            </section>

            {/* Detail Modal */}
            {selectedLog && (
                <div className="act-modal-overlay" onClick={() => setSelectedLog(null)}>
                    <div className="act-modal" onClick={(e) => e.stopPropagation()}>
                        <div className="act-modal-header">
                            <div>
                                <span className="act-id">{selectedLog.id} · {selectedLog.category}</span>
                                <h3>{selectedLog.title}</h3>
                            </div>
                            <button className="act-icon-btn" onClick={() => setSelectedLog(null)}>
                                <X size={18} />
                            </button>
                        </div>

                        <div className="act-modal-body">
                            <div className="act-detail-grid">
                                <div>
                                    <span className="act-detail-label">Waktu</span>
                                    <p>{selectedLog.dateLabel} · {selectedLog.timestamp}</p>
                                </div>
                                <div>
                                    <span className="act-detail-label">Status</span>
                                    <p>
                                        <span className={`act-status act-status-${selectedLog.status.toLowerCase()}`}>
                                            {selectedLog.status}
                                        </span>
                                    </p>
                                </div>
                                <div>
                                    <span className="act-detail-label">Aktor</span>
                                    <p>{selectedLog.actor} ({selectedLog.actorRole})</p>
                                </div>
                                <div>
                                    <span className="act-detail-label">Referensi</span>
                                    <p>{selectedLog.referenceId ?? '-'}</p>
                                </div>
                            </div>

                            {selectedLog.machineName && (
                                <div>
                                    <span className="act-detail-label">Mesin</span>
                                    <p>{selectedLog.machineName}</p>
                                </div>
                            )}

                            <div>
                                <span className="act-detail-label">Deskripsi</span>
                                <p>{selectedLog.description}</p>
                            </div>

                            {selectedLog.note && (
                                <div className="act-note-box">
                                    <span className="act-detail-label">Catatan Tambahan</span>
                                    <p>{selectedLog.note}</p>
                                </div>
                            )}
                        </div>

                        <div className="act-modal-footer">
                            <button className="act-btn act-btn-outline" onClick={() => setSelectedLog(null)}>
                                Tutup
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
