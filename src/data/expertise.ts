export interface Expertise {
    title: string;
    description: string;
    technologies: string[];
}

export const expertise: Expertise[] = [
    {
        title: "Серверное администрирование",
        description:
            "Установка, настройка и сопровождение серверных операционных систем.",
        technologies: [
            "Linux",
            "Debian",
            "Windows Server",
            "SSH",
        ],
    },
    {
        title: "Виртуализация",
        description:
            "Развёртывание виртуальных машин и контейнерной инфраструктуры.",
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
            "Настройка сетевой инфраструктуры, адресации и сетевых сервисов.",
        technologies: [
            "TCP/IP",
            "DHCP",
            "DNS",
            "VLAN",
            "VPN",
        ],
    },
    {
        title: "Мониторинг",
        description:
            "Контроль состояния инфраструктуры, сбор метрик и обнаружение проблем.",
        technologies: [
            "Zabbix",
            "PostgreSQL",
            "Nginx",
        ],
    },
];