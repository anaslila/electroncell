const brandNewDevices = [
    {
        id: 'ip15pro',
        name: 'iPhone 15 Pro',
        brand: 'Apple',
        category: 'brandNew',
        image: 'https://via.placeholder.com/400x400/000000/FFFFFF?text=iPhone+15+Pro',
        specs: '6.1" | A17 Pro | 128GB',
        mrp: 134900,
        ecsPrice: 129900,
        badge: 'NEW',
        priority: 'high',
        detailedSpecs: [
            { label: 'Display', value: '6.1" Super Retina XDR' },
            { label: 'Processor', value: 'A17 Pro Chip' },
            { label: 'RAM', value: '8GB' },
            { label: 'Storage', value: '128GB' },
            { label: 'Camera', value: '48MP + 12MP + 12MP' },
            { label: 'Battery', value: '3274 mAh' },
            { label: 'OS', value: 'iOS 17' }
        ]
    },
    {
        id: 'ip15promax',
        name: 'iPhone 15 Pro Max',
        brand: 'Apple',
        category: 'brandNew',
        image: 'https://via.placeholder.com/400x400/000000/FFFFFF?text=iPhone+15+Pro+Max',
        specs: '6.7" | A17 Pro | 256GB',
        mrp: 159900,
        ecsPrice: 154900,
        badge: 'NEW',
        priority: 'high',
        detailedSpecs: [
            { label: 'Display', value: '6.7" Super Retina XDR' },
            { label: 'Processor', value: 'A17 Pro Chip' },
            { label: 'RAM', value: '8GB' },
            { label: 'Storage', value: '256GB' },
            { label: 'Camera', value: '48MP + 12MP + 12MP (5x Zoom)' },
            { label: 'Battery', value: '4422 mAh' },
            { label: 'OS', value: 'iOS 17' }
        ]
    },
    {
        id: 'ip14',
        name: 'iPhone 14',
        brand: 'Apple',
        category: 'brandNew',
        image: 'https://via.placeholder.com/400x400/000000/FFFFFF?text=iPhone+14',
        specs: '6.1" | A15 Bionic | 128GB',
        mrp: 69900,
        ecsPrice: 66900,
        badge: '',
        priority: 'regular',
        detailedSpecs: [
            { label: 'Display', value: '6.1" Super Retina XDR' },
            { label: 'Processor', value: 'A15 Bionic' },
            { label: 'RAM', value: '6GB' },
            { label: 'Storage', value: '128GB' },
            { label: 'Camera', value: '12MP + 12MP' },
            { label: 'Battery', value: '3279 mAh' }
        ]
    },
    {
        id: 'ip14plus',
        name: 'iPhone 14 Plus',
        brand: 'Apple',
        category: 'brandNew',
        image: 'https://via.placeholder.com/400x400/000000/FFFFFF?text=iPhone+14+Plus',
        specs: '6.7" | A15 Bionic | 128GB',
        mrp: 79900,
        ecsPrice: 75900,
        badge: '',
        priority: 'regular',
        detailedSpecs: [
            { label: 'Display', value: '6.7" Super Retina XDR' },
            { label: 'Processor', value: 'A15 Bionic' },
            { label: 'RAM', value: '6GB' },
            { label: 'Storage', value: '128GB' },
            { label: 'Camera', value: '12MP + 12MP' },
            { label: 'Battery', value: '4325 mAh' }
        ]
    },
    {
        id: 's24ultra',
        name: 'Galaxy S24 Ultra',
        brand: 'Samsung',
        category: 'brandNew',
        image: 'https://via.placeholder.com/400x400/1a1a1a/FFFFFF?text=Galaxy+S24+Ultra',
        specs: '6.8" | Snapdragon 8 Gen 3 | 12GB+256GB',
        mrp: 129999,
        ecsPrice: 122999,
        badge: 'HOT DEAL',
        priority: 'high',
        detailedSpecs: [
            { label: 'Display', value: '6.8" Dynamic AMOLED 2X' },
            { label: 'Processor', value: 'Snapdragon 8 Gen 3' },
            { label: 'RAM', value: '12GB' },
            { label: 'Storage', value: '256GB' },
            { label: 'Camera', value: '200MP + 50MP + 12MP + 10MP' },
            { label: 'Battery', value: '5000 mAh' },
            { label: 'S Pen', value: 'Included' }
        ]
    },
    {
        id: 's24plus',
        name: 'Galaxy S24+',
        brand: 'Samsung',
        category: 'brandNew',
        image: 'https://via.placeholder.com/400x400/2c3e50/FFFFFF?text=Galaxy+S24+Plus',
        specs: '6.7" | Snapdragon 8 Gen 3 | 12GB+256GB',
        mrp: 99999,
        ecsPrice: 94999,
        badge: '',
        priority: 'regular',
        detailedSpecs: [
            { label: 'Display', value: '6.7" Dynamic AMOLED 2X' },
            { label: 'Processor', value: 'Snapdragon 8 Gen 3' },
            { label: 'RAM', value: '12GB' },
            { label: 'Storage', value: '256GB' },
            { label: 'Camera', value: '50MP + 12MP + 10MP' },
            { label: 'Battery', value: '4900 mAh' }
        ]
    },
    {
        id: 's23fe',
        name: 'Galaxy S23 FE',
        brand: 'Samsung',
        category: 'brandNew',
        image: 'https://via.placeholder.com/400x400/34495e/FFFFFF?text=Galaxy+S23+FE',
        specs: '6.4" | Exynos 2200 | 8GB+128GB',
        mrp: 59999,
        ecsPrice: 54999,
        badge: '',
        priority: 'regular',
        detailedSpecs: [
            { label: 'Display', value: '6.4" Dynamic AMOLED 2X' },
            { label: 'Processor', value: 'Exynos 2200' },
            { label: 'RAM', value: '8GB' },
            { label: 'Storage', value: '128GB' },
            { label: 'Camera', value: '50MP + 12MP + 8MP' },
            { label: 'Battery', value: '4500 mAh' }
        ]
    },
    {
        id: 'op12',
        name: 'OnePlus 12',
        brand: 'OnePlus',
        category: 'brandNew',
        image: 'https://via.placeholder.com/400x400/16a085/FFFFFF?text=OnePlus+12',
        specs: '6.82" | Snapdragon 8 Gen 3 | 12GB+256GB',
        mrp: 64999,
        ecsPrice: 61999,
        badge: 'LATEST',
        priority: 'high',
        detailedSpecs: [
            { label: 'Display', value: '6.82" AMOLED 120Hz' },
            { label: 'Processor', value: 'Snapdragon 8 Gen 3' },
            { label: 'RAM', value: '12GB' },
            { label: 'Storage', value: '256GB' },
            { label: 'Camera', value: '50MP + 64MP + 48MP' },
            { label: 'Battery', value: '5400 mAh' },
            { label: 'Charging', value: '100W SuperVOOC' }
        ]
    },
    {
        id: 'op11r',
        name: 'OnePlus 11R',
        brand: 'OnePlus',
        category: 'brandNew',
        image: 'https://via.placeholder.com/400x400/1abc9c/FFFFFF?text=OnePlus+11R',
        specs: '6.74" | Snapdragon 8+ Gen 1 | 8GB+128GB',
        mrp: 39999,
        ecsPrice: 36999,
        badge: '',
        priority: 'regular',
        detailedSpecs: [
            { label: 'Display', value: '6.74" AMOLED 120Hz' },
            { label: 'Processor', value: 'Snapdragon 8+ Gen 1' },
            { label: 'RAM', value: '8GB' },
            { label: 'Storage', value: '128GB' },
            { label: 'Camera', value: '50MP + 8MP + 2MP' },
            { label: 'Battery', value: '5000 mAh' },
            { label: 'Charging', value: '100W SuperVOOC' }
        ]
    },
    {
        id: 'op12r',
        name: 'OnePlus 12R',
        brand: 'OnePlus',
        category: 'brandNew',
        image: 'https://via.placeholder.com/400x400/27ae60/FFFFFF?text=OnePlus+12R',
        specs: '6.78" | Snapdragon 8 Gen 2 | 8GB+128GB',
        mrp: 42999,
        ecsPrice: 39999,
        badge: 'OFFER',
        priority: 'high',
        detailedSpecs: [
            { label: 'Display', value: '6.78" AMOLED 120Hz' },
            { label: 'Processor', value: 'Snapdragon 8 Gen 2' },
            { label: 'RAM', value: '8GB' },
            { label: 'Storage', value: '128GB' },
            { label: 'Camera', value: '50MP + 8MP + 2MP' },
            { label: 'Battery', value: '5500 mAh' },
            { label: 'Charging', value: '100W SuperVOOC' }
        ]
    },
    {
        id: 'x14pro',
        name: 'Xiaomi 14 Pro',
        brand: 'Xiaomi',
        category: 'brandNew',
        image: 'https://via.placeholder.com/400x400/e74c3c/FFFFFF?text=Xiaomi+14+Pro',
        specs: '6.73" | Snapdragon 8 Gen 3 | 12GB+256GB',
        mrp: 79999,
        ecsPrice: 74999,
        badge: 'NEW',
        priority: 'regular',
        detailedSpecs: [
            { label: 'Display', value: '6.73" AMOLED 120Hz' },
            { label: 'Processor', value: 'Snapdragon 8 Gen 3' },
            { label: 'RAM', value: '12GB' },
            { label: 'Storage', value: '256GB' },
            { label: 'Camera', value: '50MP + 50MP + 50MP (Leica)' },
            { label: 'Battery', value: '4880 mAh' },
            { label: 'Charging', value: '120W HyperCharge' }
        ]
    },
    {
        id: 'x14',
        name: 'Xiaomi 14',
        brand: 'Xiaomi',
        category: 'brandNew',
        image: 'https://via.placeholder.com/400x400/c0392b/FFFFFF?text=Xiaomi+14',
        specs: '6.36" | Snapdragon 8 Gen 3 | 8GB+256GB',
        mrp: 69999,
        ecsPrice: 64999,
        badge: '',
        priority: 'regular',
        detailedSpecs: [
            { label: 'Display', value: '6.36" AMOLED 120Hz' },
            { label: 'Processor', value: 'Snapdragon 8 Gen 3' },
            { label: 'RAM', value: '8GB' },
            { label: 'Storage', value: '256GB' },
            { label: 'Camera', value: '50MP + 50MP + 50MP (Leica)' },
            { label: 'Battery', value: '4610 mAh' }
        ]
    },
    {
        id: 'redmi13',
        name: 'Redmi Note 13 Pro+',
        brand: 'Xiaomi',
        category: 'brandNew',
        image: 'https://via.placeholder.com/400x400/3498db/FFFFFF?text=Redmi+Note+13+Pro',
        specs: '6.67" | MediaTek D7200 | 8GB+256GB',
        mrp: 31999,
        ecsPrice: 28999,
        badge: '',
        priority: 'regular',
        detailedSpecs: [
            { label: 'Display', value: '6.67" AMOLED 120Hz' },
            { label: 'Processor', value: 'MediaTek Dimensity 7200' },
            { label: 'RAM', value: '8GB' },
            { label: 'Storage', value: '256GB' },
            { label: 'Camera', value: '200MP + 8MP + 2MP' },
            { label: 'Battery', value: '5000 mAh' },
            { label: 'Charging', value: '120W HyperCharge' }
        ]
    },
    {
        id: 'realme12pro',
        name: 'Realme 12 Pro+',
        brand: 'Realme',
        category: 'brandNew',
        image: 'https://via.placeholder.com/400x400/f39c12/FFFFFF?text=Realme+12+Pro',
        specs: '6.7" | Snapdragon 7s Gen 2 | 8GB+256GB',
        mrp: 29999,
        ecsPrice: 27499,
        badge: '',
        priority: 'regular',
        detailedSpecs: [
            { label: 'Display', value: '6.7" AMOLED 120Hz' },
            { label: 'Processor', value: 'Snapdragon 7s Gen 2' },
            { label: 'RAM', value: '8GB' },
            { label: 'Storage', value: '256GB' },
            { label: 'Camera', value: '50MP + 64MP + 8MP' },
            { label: 'Battery', value: '5000 mAh' },
            { label: 'Charging', value: '67W SUPERVOOC' }
        ]
    },
    {
        id: 'realme13pro',
        name: 'Realme 13 Pro+',
        brand: 'Realme',
        category: 'brandNew',
        image: 'https://via.placeholder.com/400x400/e67e22/FFFFFF?text=Realme+13+Pro',
        specs: '6.7" | Snapdragon 7s Gen 2 | 8GB+256GB',
        mrp: 32999,
        ecsPrice: 30499,
        badge: 'LATEST',
        priority: 'high',
        detailedSpecs: [
            { label: 'Display', value: '6.7" AMOLED 120Hz' },
            { label: 'Processor', value: 'Snapdragon 7s Gen 2' },
            { label: 'RAM', value: '8GB' },
            { label: 'Storage', value: '256GB' },
            { label: 'Camera', value: '50MP + 50MP + 8MP' },
            { label: 'Battery', value: '5200 mAh' },
            { label: 'Charging', value: '80W SUPERVOOC' }
        ]
    },
    {
        id: 'vivov30',
        name: 'Vivo V30 Pro',
        brand: 'Vivo',
        category: 'brandNew',
        image: 'https://via.placeholder.com/400x400/9b59b6/FFFFFF?text=Vivo+V30+Pro',
        specs: '6.78" | MediaTek D9200 | 12GB+256GB',
        mrp: 46999,
        ecsPrice: 43999,
        badge: '',
        priority: 'regular',
        detailedSpecs: [
            { label: 'Display', value: '6.78" AMOLED 120Hz' },
            { label: 'Processor', value: 'MediaTek Dimensity 9200' },
            { label: 'RAM', value: '12GB' },
            { label: 'Storage', value: '256GB' },
            { label: 'Camera', value: '50MP + 50MP + 50MP (Zeiss)' },
            { label: 'Battery', value: '5000 mAh' },
            { label: 'Charging', value: '80W FlashCharge' }
        ]
    },
    {
        id: 'vivov29',
        name: 'Vivo V29 Pro',
        brand: 'Vivo',
        category: 'brandNew',
        image: 'https://via.placeholder.com/400x400/8e44ad/FFFFFF?text=Vivo+V29+Pro',
        specs: '6.78" | MediaTek D8200 | 8GB+256GB',
        mrp: 39999,
        ecsPrice: 36999,
        badge: '',
        priority: 'regular',
        detailedSpecs: [
            { label: 'Display', value: '6.78" AMOLED 120Hz' },
            { label: 'Processor', value: 'MediaTek Dimensity 8200' },
            { label: 'RAM', value: '8GB' },
            { label: 'Storage', value: '256GB' },
            { label: 'Camera', value: '50MP + 12MP + 8MP' },
            { label: 'Battery', value: '4600 mAh' }
        ]
    },
    {
        id: 'opporeno11',
        name: 'OPPO Reno 11 Pro',
        brand: 'OPPO',
        category: 'brandNew',
        image: 'https://via.placeholder.com/400x400/1abc9c/FFFFFF?text=OPPO+Reno+11',
        specs: '6.7" | MediaTek D8200 | 12GB+256GB',
        mrp: 39999,
        ecsPrice: 36999,
        badge: '',
        priority: 'regular',
        detailedSpecs: [
            { label: 'Display', value: '6.7" AMOLED 120Hz' },
            { label: 'Processor', value: 'MediaTek Dimensity 8200' },
            { label: 'RAM', value: '12GB' },
            { label: 'Storage', value: '256GB' },
            { label: 'Camera', value: '50MP + 32MP + 8MP' },
            { label: 'Battery', value: '4600 mAh' },
            { label: 'Charging', value: '80W SuperVOOC' }
        ]
    },
    {
        id: 'opporeno12',
        name: 'OPPO Reno 12 Pro',
        brand: 'OPPO',
        category: 'brandNew',
        image: 'https://via.placeholder.com/400x400/16a085/FFFFFF?text=OPPO+Reno+12',
        specs: '6.7" | MediaTek D9200 | 12GB+256GB',
        mrp: 42999,
        ecsPrice: 39999,
        badge: 'FEATURED',
        priority: 'high',
        detailedSpecs: [
            { label: 'Display', value: '6.7" AMOLED 120Hz' },
            { label: 'Processor', value: 'MediaTek Dimensity 9200' },
            { label: 'RAM', value: '12GB' },
            { label: 'Storage', value: '256GB' },
            { label: 'Camera', value: '50MP + 50MP + 8MP' },
            { label: 'Battery', value: '5000 mAh' },
            { label: 'Charging', value: '80W SuperVOOC' }
        ]
    }
];
