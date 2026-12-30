import { useState, type FormEvent } from "react";
import { Bell, Gauge, Save, User, type LucideIcon } from "lucide-react";
import "./Settings.css";

const DEFAULTS = {
    name: "Admin",
    email: "admin@mechora.com",
    role: "Supervisor",
    maxTemperature: "85",
    maxVibration: "4.5",
    criticalAlerts: true,
    maintenanceReminder: true,
    emailReport: false,
};

type SettingsData = typeof DEFAULTS;
type ToggleKey = "criticalAlerts" | "maintenanceReminder" | "emailReport";

const STORAGE_KEY = "mechora-settings";

const TOGGLES: { key: ToggleKey; title: string; description: string }[] = [
    { key: "criticalAlerts", title: "Critical alerts", description: "Notify me when a machine is in critical condition." },
    { key: "maintenanceReminder", title: "Maintenance reminders", description: "Remind me before scheduled maintenance." },
    { key: "emailReport", title: "Weekly email report", description: "Send a weekly summary to my email." },
];

const loadSettings = (): SettingsData => {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? { ...DEFAULTS, ...JSON.parse(saved) } : DEFAULTS;
    } catch {
        return DEFAULTS;
    }
};

function SectionTitle({ icon: Icon, title, description }: { icon: LucideIcon; title: string; description: string }) {
    return (
        <div className="st-section-title">
            <div className="st-icon">
                <Icon size={22} />
            </div>
            <div>
                <h2>{title}</h2>
                <p>{description}</p>
            </div>
        </div>
    );
}

export default function Settings() {
    const [form, setForm] = useState<SettingsData>(loadSettings);
    const [message, setMessage] = useState("");

    const update = <K extends keyof SettingsData>(key: K, value: SettingsData[K]) => {
        setForm((prev) => ({ ...prev, [key]: value }));
        setMessage("");
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(form));
            setMessage("Settings saved.");
        } catch {
            setMessage("Could not save settings in this browser.");
        }
    };

    const reset = () => {
        setForm(DEFAULTS);
        setMessage("Default values restored. Click Save to keep them.");
    };

    return (
        <div className="st-page">
            <header className="st-header">
                <div>
                    <h1>Settings</h1>
                    <p>Manage your profile, machine limits, and notifications.</p>
                </div>
                <span className="st-badge">
                    <span className="st-dot" /> Simulation Data
                </span>
            </header>

            <form onSubmit={handleSubmit}>
                <section className="st-card">
                    <SectionTitle icon={User} title="Profile" description="Your account information." />
                    <div className="st-grid">
                        <label>
                            Full name
                            <input required value={form.name} onChange={(e) => update("name", e.target.value)} />
                        </label>
                        <label>
                            Email
                            <input type="email" required value={form.email} onChange={(e) => update("email", e.target.value)} />
                        </label>
                        <label>
                            Role
                            <select value={form.role} onChange={(e) => update("role", e.target.value)}>
                                <option>Supervisor</option>
                                <option>Technician</option>
                                <option>Operator</option>
                            </select>
                        </label>
                    </div>
                </section>

                <section className="st-card">
                    <SectionTitle icon={Gauge} title="Machine Thresholds" description="Limits used to trigger warnings." />
                    <div className="st-grid">
                        <label>
                            Max temperature (°C)
                            <input type="number" min="0" max="200" required value={form.maxTemperature} onChange={(e) => update("maxTemperature", e.target.value)} />
                        </label>
                        <label>
                            Max vibration (mm/s)
                            <input type="number" min="0" max="50" step="0.1" required value={form.maxVibration} onChange={(e) => update("maxVibration", e.target.value)} />
                        </label>
                    </div>
                </section>

                <section className="st-card">
                    <SectionTitle icon={Bell} title="Notifications" description="Choose what you want to be told about." />
                    {TOGGLES.map(({ key, title, description }) => (
                        <label className="st-toggle" key={key}>
                            <span>
                                <strong>{title}</strong>
                                <small>{description}</small>
                            </span>
                            <input type="checkbox" role="switch" checked={form[key]} onChange={(e) => update(key, e.target.checked)} />
                        </label>
                    ))}
                </section>

                <div className="st-actions">
                    <span role="status">{message}</span>
                    <button type="button" className="st-button" onClick={reset}>Reset</button>
                    <button type="submit" className="st-button st-primary">
                        <Save size={18} /> Save Changes
                    </button>
                </div>
            </form>
        </div>
    );
}