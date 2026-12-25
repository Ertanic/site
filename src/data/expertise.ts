
export interface Expertise {
    title: string;
    description: string;
    technologies: string[];
}

export const expertise: Expertise[] = [
    {
        title: "Серверное администрирование",
        description:
            "Установка, настройка и сопровождение серверных операционных систем, управление службами и пользователями.",
        technologies: [
            "Linux",
            "Debian",
            "Windows Server",
            "SSH",
            "systemd",
        ],
    },
    {
        title: "Виртуализация и контейнеризация",
        description:
            "Развёртывание виртуальной инфраструктуры, управление виртуальными машинами и контейнерами.",
        technologies: [
            "Proxmox VE",
            "KVM",
            "LXC",
            "Docker",
            "VMware"
        ],
    },
    {
        title: "Сетевые технологии",
        description:
            "Настройка сетевой инфраструктуры, адресации, маршрутизации и сетевых служб.",
        technologies: [
            "TCP/IP",
            "DHCP",
            "DNS",
            "VLAN",
            "VPN",
        ],
    },
    {
        title: "Мониторинг и наблюдаемость",
        description:
            "Контроль состояния инфраструктуры, сбор метрик, настройка оповещений и обнаружение проблем.",
        technologies: [
            "Zabbix",
            "Zabbix Agent",
            "PostgreSQL",
        ],
    },
    {
        title: "Веб-инфраструктура",
        description:
            "Настройка веб-серверов, обратных прокси, виртуальных хостов и защищённых соединений.",
        technologies: [
            "Nginx",
            "HTTP",
            "HTTPS",
            "TLS",
        ],
    },
    {
        title: "Системы управления данными",
        description:
            "Развёртывание и базовое администрирование реляционных баз данных.",
        technologies: [
            "PostgreSQL",
            "SQL",
            "1C"
        ],
    },
    {
        title: "Информационная безопасность",
        description:
            "Контроль доступа, защита серверов и применение базовых практик безопасности.",
        technologies: [
            "SSH",
            "Firewall",
            "Access Control",
        ],
    },
    {
        title: "Автоматизация и интеграции",
        description:
            "Взаимодействие с API, интеграция инфраструктурных сервисов и автоматизация задач.",
        technologies: [
            "REST API",
            "JSON",
            "PowerShell",
            "Bash",
            "Ansible"
        ],
    },
    {
        title: "Сетевое оборудование",
        description:
            "Настройка и администрирование сетевого оборудования, управление маршрутизацией, коммутацией и сетевой инфраструктурой.",
        technologies: [
            "MikroTik",
            "RouterOS",
            "Cisco",
            "Switching",
            "Routing",
        ],
    },
    {
        title: "Резервное копирование",
        description:
            "Настройка и мониторинг резервного копирования информационных систем и рабочих мест.",
        technologies: [
            "Veeam",
            "Acronis"
        ],
    },
];