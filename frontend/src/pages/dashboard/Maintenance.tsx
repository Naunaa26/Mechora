import React, { useState } from 'react';
import {
  Wrench,
  Calendar,
  AlertCircle,
  Clock,
  Plus,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import './Maintenance.css';

interface WorkOrder {
  id: string;
  asset: string;
  issue: string;
  technician: string;
  priority: 'CRITICAL' | 'HIGH' | 'ROUTINE';
  dueDate: string;
  status: 'IN PROGRESS' | 'SCHEDULED' | 'COMPLETED';
}

const INITIAL_ORDERS: WorkOrder[] = [
  {
    id: 'WO-2026-084',
    asset: 'Rotary Turbocompressor-04',
    issue: 'Main Shaft Bearing Assembly #2 Replacement',
    technician: 'M. Vance',
    priority: 'CRITICAL',
    dueDate: 'Dec 31, 2026',
    status: 'IN PROGRESS',
  },
  {
    id: 'WO-2026-085',
    asset: 'Pump Unit-02',
    issue: 'Hydraulic Seal Leak & Pressure Calibration',
    technician: 'S. Lin',
    priority: 'HIGH',
    dueDate: 'Jan 01, 2027',
    status: 'SCHEDULED',
  },
  {
    id: 'WO-2026-086',
    asset: 'Motor Cooling Fan #1',
    issue: 'Dust Extraction & Grill Mesh Cleaning',
    technician: 'T. Miller',
    priority: 'ROUTINE',
    dueDate: 'Jan 03, 2027',
    status: 'SCHEDULED',
  },
  {
    id: 'WO-2026-083',
    asset: 'Air Compressor-03',
    issue: 'Standard Lubricant Top-Up & Filter Swap',
    technician: 'K. Patel',
    priority: 'ROUTINE',
    dueDate: 'Dec 29, 2026',
    status: 'COMPLETED',
  },
];

const SCHEDULE_ITEMS = [
  {
    id: 1,
    title: 'Rotary Turbocompressor-04 - Bearing Replacement',
    time: 'Dec 30, 08:00',
    color: 'red',
    colStart: 3,
    colSpan: 2,
  },
  {
    id: 2,
    title: 'Pump Unit-02 - Hydraulic Seal Inspection',
    time: 'Dec 31, 14:00',
    color: 'amber',
    colStart: 4,
    colSpan: 2,
  },
  {
    id: 3,
    title: 'Cooling Tower #1 - Lubrication Service',
    time: 'Jan 02, 10:00',
    color: 'teal',
    colStart: 6,
    colSpan: 2,
  },
];

const DAYS = ['Dec 28', 'Dec 29', 'Dec 30', 'Dec 31', 'Jan 01', 'Jan 02', 'Jan 03'];

export const Maintenance: React.FC = () => {
  const [orders, setOrders] = useState<WorkOrder[]>(INITIAL_ORDERS);
  const [statusFilter, setStatusFilter] = useState<string>('ALL');

  // State untuk form tambah Work Order baru
  const [asset, setAsset] = useState('Rotary Turbocompressor-04');
  const [type, setType] = useState('Preventive Maintenance');
  const [priority, setPriority] = useState<'CRITICAL' | 'HIGH' | 'ROUTINE'>('HIGH');
  const [technician, setTechnician] = useState('Sarah Lin');

  const handleCreateOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const newId = `WO-2026-0${orders.length + 84}`;
    const newOrder: WorkOrder = {
      id: newId,
      asset,
      issue: `${type} - Quick Draft Task`,
      technician,
      priority,
      dueDate: 'Jan 04, 2027',
      status: 'SCHEDULED',
    };
    setOrders([newOrder, ...orders]);
  };

  const handleMarkDone = (id: string) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === id ? { ...order, status: 'COMPLETED' } : order
      )
    );
  };

  const filteredOrders =
    statusFilter === 'ALL'
      ? orders
      : orders.filter((o) => o.status === statusFilter);

  const openCount = orders.filter((o) => o.status !== 'COMPLETED').length;
  const criticalCount = orders.filter(
    (o) => o.priority === 'CRITICAL' && o.status !== 'COMPLETED'
  ).length;

  return (
    <div className="maint-container">
      {/* Header */}
      <header className="maint-header">
        <div>
          <h1 className="maint-title">Maintenance</h1>
          <p className="maint-subtitle">
            Work Orders, Preventive Scheduling &amp; Asset Repair
          </p>
        </div>

        <div className="maint-filters">
          <select
            className="maint-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="ALL">Status: All Work Orders</option>
            <option value="IN PROGRESS">In Progress</option>
            <option value="SCHEDULED">Scheduled</option>
            <option value="COMPLETED">Completed</option>
          </select>
        </div>
      </header>

      {/* 4 Kartu Angka (KPI) */}
      <section className="maint-kpi-grid">
        <div className="maint-kpi-card">
          <div className="maint-kpi-top">
            <span>Open Work Orders</span>
            <Wrench size={16} className="color-teal" />
          </div>
          <div className="maint-kpi-value">{openCount}</div>
          <div className="maint-kpi-sub">Active &amp; pending repairs</div>
        </div>

        <div className="maint-kpi-card">
          <div className="maint-kpi-top">
            <span>Scheduled PM</span>
            <Calendar size={16} className="color-teal" />
          </div>
          <div className="maint-kpi-value">8</div>
          <div className="maint-kpi-sub">Preventive maintenance tasks</div>
        </div>

        <div className="maint-kpi-card">
          <div className="maint-kpi-top">
            <span>Critical Repairs</span>
            <AlertCircle size={16} className="color-red" />
          </div>
          <div className="maint-kpi-value">{criticalCount}</div>
          <div className="maint-kpi-sub color-red">Requires immediate attention</div>
        </div>

        <div className="maint-kpi-card">
          <div className="maint-kpi-top">
            <span>Avg. MTTR</span>
            <Clock size={16} className="color-teal" />
          </div>
          <div className="maint-kpi-value">4.2 hrs</div>
          <div className="maint-kpi-sub">Mean Time to Repair</div>
        </div>
      </section>

      {/* Bagian Tengah: Kalender & Form Cepat */}
      <section className="maint-mid-grid">
        {/* Kiri: Jadwal Kalender */}
        <div className="maint-card">
          <div className="maint-card-header">
            <span>Upcoming Maintenance Schedule</span>
            <div className="maint-nav-arrows">
              <button type="button" aria-label="Previous"><ChevronLeft size={16} /></button>
              <button type="button" aria-label="Next"><ChevronRight size={16} /></button>
            </div>
          </div>

          <div className="maint-timeline">
            <div className="maint-timeline-days">
              {DAYS.map((day) => (
                <div key={day} className="maint-day-label">
                  {day}
                </div>
              ))}
            </div>
            <div className="maint-timeline-body">
              {SCHEDULE_ITEMS.map((item) => (
                <div
                  key={item.id}
                  className={`maint-event event-${item.color}`}
                  style={{
                    gridColumn: `${item.colStart} / span ${item.colSpan}`,
                  }}
                >
                  <strong>{item.title}</strong>
                  <small>{item.time}</small>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Kanan: Form Buat Tugas Baru */}
        <form className="maint-card" onSubmit={handleCreateOrder}>
          <div className="maint-card-header">
            <span>Quick Action / Draft Work Order</span>
          </div>

          <div className="maint-form-grid">
            <label className="maint-field">
              <span>Select Asset</span>
              <select value={asset} onChange={(e) => setAsset(e.target.value)}>
                <option>Rotary Turbocompressor-04</option>
                <option>Pump Unit-02</option>
                <option>Motor Cooling Fan #1</option>
                <option>Air Compressor-03</option>
              </select>
            </label>

            <label className="maint-field">
              <span>Maintenance Type</span>
              <select value={type} onChange={(e) => setType(e.target.value)}>
                <option>Preventive Maintenance</option>
                <option>Corrective Repair</option>
                <option>Emergency Inspection</option>
              </select>
            </label>

            <label className="maint-field">
              <span>Priority</span>
              <select
                value={priority}
                onChange={(e) =>
                  setPriority(e.target.value as 'CRITICAL' | 'HIGH' | 'ROUTINE')
                }
              >
                <option value="CRITICAL">CRITICAL</option>
                <option value="HIGH">HIGH</option>
                <option value="ROUTINE">ROUTINE</option>
              </select>
            </label>

            <label className="maint-field">
              <span>Assigned Technician</span>
              <input
                type="text"
                value={technician}
                onChange={(e) => setTechnician(e.target.value)}
                placeholder="Nama teknisi"
              />
            </label>
          </div>

          <button type="submit" className="maint-btn-create">
            <Plus size={16} /> Create Work Order
          </button>
        </form>
      </section>

      {/* Tabel Bawah: Daftar Active Work Orders */}
      <section className="maint-card">
        <div className="maint-card-header">
          <span>Active Work Orders</span>
        </div>

        <div className="maint-table-wrap">
          <table className="maint-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Machine / Asset</th>
                <th>Issue Description</th>
                <th>Technician</th>
                <th>Priority</th>
                <th>Due Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order) => (
                <tr key={order.id}>
                  <td className="font-mono">{order.id}</td>
                  <td className="font-semibold">{order.asset}</td>
                  <td>{order.issue}</td>
                  <td>{order.technician}</td>
                  <td>
                    <span
                      className={`maint-badge prio-${order.priority.toLowerCase()}`}
                    >
                      {order.priority}
                    </span>
                  </td>
                  <td>{order.dueDate}</td>
                  <td>
                    <button
                      type="button"
                      className={`maint-status-btn stat-${order.status
                        .replace(' ', '-')
                        .toLowerCase()}`}
                      onClick={() => handleMarkDone(order.id)}
                      disabled={order.status === 'COMPLETED'}
                      title="Klik untuk tandai selesai"
                    >
                      {order.status === 'COMPLETED' && <CheckCircle2 size={13} />}
                      {order.status}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default Maintenance;