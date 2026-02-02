export default function Header() {
    return (
        <header style={{ textAlign: 'center', marginBottom: 'var(--space-6)' }}>
            <h1 style={{ fontSize: '1.875rem', fontWeight: 700, marginBottom: 'var(--space-2)' }}>
                Attic Insulation Cost Estimator
            </h1>
            <p style={{ color: 'var(--color-text-secondary)' }}>
                Calculate the cost of insulating your attic based on material type, R-value, and accessibility
            </p>
        </header>
    );
}
