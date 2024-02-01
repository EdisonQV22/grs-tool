import { Metadata } from 'next';
import Layout from '../../../layout/layout';
// import Layout from '.././layout';

interface AppLayoutProps {
    children: React.ReactNode;
}

export const metadata: Metadata = {
    title: 'GRS Computación',
    description: 'Herramienta para la gestión de requisitos de software',
    robots: { index: false, follow: false },
    viewport: { initialScale: 1, width: 'device-width' },
    openGraph: {
        type: 'website',
        title: 'GRS Computación',
        url: '',
        description: 'Herramienta para la gestión de requisitos de software',
        images: [''],
        ttl: 604800
    },
    icons: {
        icon: '/favicon.ico'
    }
};

export default function AppLayout({ children }: AppLayoutProps) {
    return <Layout>{children}</Layout>;
}
