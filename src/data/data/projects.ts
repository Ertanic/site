export interface Project {
    title: string;
    category: string;
    description: string;
    details: string[];
    technologies: string[];
    type: "homelab" | "professional";
    status: string;
}

export const projects: Project[] = [
    {
        title: "Виртуальная инфраструктура Proxmox",
        category: "Виртуализация",
        description:
            "Развёртывание виртуализированной инфраструктуры " +
            "с использованием Proxmox VE.",

        details: [
            "Настройка гипервизора Proxmox VE.",
            "Создание и управление LXC-контейнерами.",
            "Настройка сетевого взаимодействия.",
            "Организация системного хранилища.",
            "Настройка резервного копирования виртуальных машин"
        ],

        technologies: [
            "Proxmox VE",
            "Proxmox BS",
            "Debian",
            "LXC",
            "Linux",
        ],

        type: "homelab",
        status: "В эксплуатации",
    },

    {
        title: "Система мониторинга Zabbix",
        category: "Мониторинг",
        description:
            "Развёртывание централизованной системы мониторинга " +
            "серверной инфраструктуры.",

        details: [
            "Установка Zabbix Server.",
            "Настройка PostgreSQL.",
            "Настройка Nginx и веб-интерфейса.",
            "Подготовка интеграции с Proxmox VE.",
        ],

        technologies: [
            "Zabbix",
            "PostgreSQL",
            "Nginx",
            "Debian",
            "Proxmox VE",
        ],

        type: "homelab",
        status: "Настраивается",
    },
];