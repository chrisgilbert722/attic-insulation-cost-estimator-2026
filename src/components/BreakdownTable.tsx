import { AtticResult } from '../logic/atticCalculations';

interface BreakdownTableProps {
    result: AtticResult;
}

export default function BreakdownTable({ result }: BreakdownTableProps) {
    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value);
    };

    const rows = [
        { label: 'Materials', low: result.materialCostLow, high: result.materialCostHigh },
        { label: 'Labor', low: result.laborCostLow, high: result.laborCostHigh },
        { label: 'Prep / Removal', low: result.prepCostLow, high: result.prepCostHigh }
    ];

    return (
        <div className="card">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>
                Cost Breakdown
            </h2>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                    <tr style={{ borderBottom: '2px solid var(--color-border)' }}>
                        <th style={{ textAlign: 'left', padding: 'var(--space-3)', fontWeight: 600 }}>Category</th>
                        <th style={{ textAlign: 'right', padding: 'var(--space-3)', fontWeight: 600 }}>Low</th>
                        <th style={{ textAlign: 'right', padding: 'var(--space-3)', fontWeight: 600 }}>High</th>
                    </tr>
                </thead>
                <tbody>
                    {rows.map((row) => (
                        <tr key={row.label} style={{ borderBottom: '1px solid var(--color-border)' }}>
                            <td style={{ padding: 'var(--space-3)' }}>{row.label}</td>
                            <td style={{ textAlign: 'right', padding: 'var(--space-3)' }}>{formatCurrency(row.low)}</td>
                            <td style={{ textAlign: 'right', padding: 'var(--space-3)' }}>{formatCurrency(row.high)}</td>
                        </tr>
                    ))}
                    <tr style={{ fontWeight: 600, background: 'var(--color-bg-app)' }}>
                        <td style={{ padding: 'var(--space-3)' }}>Total</td>
                        <td style={{ textAlign: 'right', padding: 'var(--space-3)' }}>{formatCurrency(result.totalLow)}</td>
                        <td style={{ textAlign: 'right', padding: 'var(--space-3)' }}>{formatCurrency(result.totalHigh)}</td>
                    </tr>
                </tbody>
            </table>
            <div style={{ marginTop: 'var(--space-4)', padding: 'var(--space-3)', background: 'var(--color-bg-app)', borderRadius: 'var(--radius-md)', fontSize: '0.875rem' }}>
                <strong>Estimated Annual Energy Savings:</strong> {result.energySavingsLow}–{result.energySavingsHigh}% reduction in heating/cooling costs
            </div>
        </div>
    );
}
