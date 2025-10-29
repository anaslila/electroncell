const repairServices = [
    {
        id: 'screen-repair',
        title: 'Screen Replacement',
        icon: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
            <line x1="12" y1="18" x2="12.01" y2="18"></line>
        </svg>`,
        time: '30-60 minutes',
        startingPrice: 1499,
        brands: ['apple', 'samsung', 'oneplus', 'xiaomi', 'others'],
        badge: 'POPULAR',
        priority: 'high'
    },
    {
        id: 'battery-replace',
        title: 'Battery Replacement',
        icon: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="1" y="6" width="18" height="12" rx="2" ry="2"></rect>
            <line x1="23" y1="13" x2="23" y2="11"></line>
        </svg>`,
        time: '20-40 minutes',
        startingPrice: 999,
        brands: ['apple', 'samsung', 'oneplus', 'xiaomi', 'others'],
        badge: 'POPULAR',
        priority: 'high'
    },
    {
        id: 'charging-port',
        title: 'Charging Port Repair',
        icon: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
        </svg>`,
        time: '30-45 minutes',
        startingPrice: 799,
        brands: ['apple', 'samsung', 'oneplus', 'xiaomi', 'others'],
        badge: 'POPULAR',
        priority: 'high'
    },
    {
        id: 'camera-repair',
        title: 'Camera Repair',
        icon: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
            <circle cx="12" cy="13" r="4"></circle>
        </svg>`,
        time: '40-60 minutes',
        startingPrice: 1999,
        brands: ['apple', 'samsung', 'oneplus', 'xiaomi', 'others'],
        badge: '',
        priority: 'regular'
    },
    {
        id: 'speaker-repair',
        title: 'Speaker/Microphone Fix',
        icon: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
        </svg>`,
        time: '30-45 minutes',
        startingPrice: 699,
        brands: ['apple', 'samsung', 'oneplus', 'xiaomi', 'others'],
        badge: '',
        priority: 'regular'
    },
    {
        id: 'water-damage',
        title: 'Water Damage Repair',
        icon: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"></path>
        </svg>`,
        time: '2-4 hours',
        startingPrice: 2499,
        brands: ['apple', 'samsung', 'oneplus', 'xiaomi', 'others'],
        badge: 'URGENT',
        priority: 'high'
    },
    {
        id: 'back-panel',
        title: 'Back Panel Replacement',
        icon: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"></rect>
            <line x1="7" y1="2" x2="7" y2="22"></line>
            <line x1="17" y1="2" x2="17" y2="22"></line>
        </svg>`,
        time: '40-60 minutes',
        startingPrice: 1299,
        brands: ['apple', 'samsung', 'oneplus', 'xiaomi', 'others'],
        badge: '',
        priority: 'regular'
    },
    {
        id: 'software-fix',
        title: 'Software Issues',
        icon: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="3"></circle>
            <path d="M12 1v6m0 6v6M5.64 5.64l4.24 4.24m4.24 4.24l4.24 4.24M1 12h6m6 0h6M5.64 18.36l4.24-4.24m4.24-4.24l4.24-4.24"></path>
        </svg>`,
        time: '30-90 minutes',
        startingPrice: 499,
        brands: ['apple', 'samsung', 'oneplus', 'xiaomi', 'others'],
        badge: '',
        priority: 'regular'
    },
    {
        id: 'data-recovery',
        title: 'Data Recovery',
        icon: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
            <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path>
            <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>
        </svg>`,
        time: '1-3 hours',
        startingPrice: 1999,
        brands: ['apple', 'samsung', 'oneplus', 'xiaomi', 'others'],
        badge: '',
        priority: 'regular'
    },
    {
        id: 'button-repair',
        title: 'Power/Volume Button Fix',
        icon: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
            <line x1="9" y1="9" x2="15" y2="9"></line>
            <line x1="9" y1="15" x2="15" y2="15"></line>
        </svg>`,
        time: '25-40 minutes',
        startingPrice: 599,
        brands: ['apple', 'samsung', 'oneplus', 'xiaomi', 'others'],
        badge: '',
        priority: 'regular'
    },
    {
        id: 'motherboard-repair',
        title: 'Motherboard Repair',
        icon: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect>
            <rect x="9" y="9" width="6" height="6"></rect>
            <line x1="9" y1="1" x2="9" y2="4"></line>
            <line x1="15" y1="1" x2="15" y2="4"></line>
            <line x1="9" y1="20" x2="9" y2="23"></line>
            <line x1="15" y1="20" x2="15" y2="23"></line>
            <line x1="20" y1="9" x2="23" y2="9"></line>
            <line x1="20" y1="14" x2="23" y2="14"></line>
            <line x1="1" y1="9" x2="4" y2="9"></line>
            <line x1="1" y1="14" x2="4" y2="14"></line>
        </svg>`,
        time: '3-6 hours',
        startingPrice: 3999,
        brands: ['apple', 'samsung', 'oneplus', 'xiaomi', 'others'],
        badge: 'EXPERT',
        priority: 'high'
    },
    {
        id: 'wifi-bluetooth',
        title: 'WiFi/Bluetooth Fix',
        icon: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M5 12.55a11 11 0 0 1 14.08 0"></path>
            <path d="M1.42 9a16 16 0 0 1 21.16 0"></path>
            <path d="M8.53 16.11a6 6 0 0 1 6.95 0"></path>
            <line x1="12" y1="20" x2="12.01" y2="20"></line>
        </svg>`,
        time: '1-2 hours',
        startingPrice: 1499,
        brands: ['apple', 'samsung', 'oneplus', 'xiaomi', 'others'],
        badge: '',
        priority: 'regular'
    },
    {
        id: 'display-glass',
        title: 'Display Glass Only',
        icon: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
        </svg>`,
        time: '45-75 minutes',
        startingPrice: 1799,
        brands: ['apple', 'samsung', 'oneplus', 'xiaomi', 'others'],
        badge: 'FEATURED',
        priority: 'high'
    },
    {
        id: 'face-id',
        title: 'Face ID/Fingerprint Repair',
        icon: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
        </svg>`,
        time: '1-2 hours',
        startingPrice: 2999,
        brands: ['apple', 'samsung', 'oneplus', 'xiaomi', 'others'],
        badge: '',
        priority: 'regular'
    },
    {
        id: 'vibration-motor',
        title: 'Vibration Motor Fix',
        icon: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"></path>
            <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"></path>
            <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"></path>
            <line x1="2" y1="2" x2="22" y2="22"></line>
        </svg>`,
        time: '30-50 minutes',
        startingPrice: 899,
        brands: ['apple', 'samsung', 'oneplus', 'xiaomi', 'others'],
        badge: '',
        priority: 'regular'
    },
    {
        id: 'sim-tray',
        title: 'SIM Tray/Card Reader',
        icon: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="2" y="4" width="20" height="16" rx="2" ry="2"></rect>
            <path d="M7 15h0M2 9.5h20"></path>
        </svg>`,
        time: '20-35 minutes',
        startingPrice: 499,
        brands: ['apple', 'samsung', 'oneplus', 'xiaomi', 'others'],
        badge: '',
        priority: 'regular'
    },
    {
        id: 'proximity-sensor',
        title: 'Proximity/Light Sensor',
        icon: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="12" y1="8" x2="12" y2="12"></line>
            <line x1="12" y1="16" x2="12.01" y2="16"></line>
        </svg>`,
        time: '40-60 minutes',
        startingPrice: 1299,
        brands: ['apple', 'samsung', 'oneplus', 'xiaomi', 'others'],
        badge: '',
        priority: 'regular'
    },
    {
        id: 'headphone-jack',
        title: 'Headphone Jack Repair',
        icon: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M3 18v-6a9 9 0 0 1 18 0v6"></path>
            <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"></path>
        </svg>`,
        time: '30-45 minutes',
        startingPrice: 799,
        brands: ['samsung', 'oneplus', 'xiaomi', 'others'],
        badge: '',
        priority: 'regular'
    }
];
