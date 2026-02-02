export default function Footer() {
    return (
        <footer style={{
            textAlign: 'center',
            padding: 'var(--space-6) 0',
            borderTop: '1px solid var(--color-border)',
            marginTop: 'var(--space-6)',
            color: 'var(--color-text-secondary)',
            fontSize: '0.875rem'
        }}>
            <p style={{ marginBottom: 'var(--space-2)' }}>
                © 2026 Scenario Calculators. All rights reserved.
            </p>
            <p>
                <a href="https://scenariocalculators.com/privacy" style={{ color: 'var(--color-accent)', textDecoration: 'none' }}>
                    Privacy Policy
                </a>
                {' • '}
                <a href="https://scenariocalculators.com/terms" style={{ color: 'var(--color-accent)', textDecoration: 'none' }}>
                    Terms of Service
                </a>
            </p>
        </footer>
    );
}
