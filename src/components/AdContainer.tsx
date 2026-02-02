interface AdContainerProps {
    slot: string;
    format?: 'horizontal' | 'vertical' | 'rectangle';
    sticky?: boolean;
}

export default function AdContainer({ slot, format = 'horizontal', sticky = false }: AdContainerProps) {
    const getMinHeight = () => {
        switch (format) {
            case 'vertical': return '600px';
            case 'rectangle': return '250px';
            default: return '90px';
        }
    };

    return (
        <div
            style={{
                minHeight: getMinHeight(),
                background: 'var(--color-bg-app)',
                border: '1px dashed var(--color-border)',
                borderRadius: 'var(--radius-md)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--color-text-secondary)',
                fontSize: '0.875rem',
                marginBottom: sticky ? 0 : 'var(--space-4)',
                position: sticky ? 'sticky' : 'relative',
                bottom: sticky ? 'var(--space-4)' : 'auto'
            }}
            data-ad-slot={slot}
            data-ad-format={format}
        >
            Ad Space ({slot})
        </div>
    );
}
