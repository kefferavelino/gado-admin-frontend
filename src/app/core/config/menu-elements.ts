export const sideMenu = [
    {
        'name': 'Painel',
        'icon': 'icon-stats',
        'link': '/dashboard',
        'open': false,
        'chip': false,
    },
    {
        'name': 'Rebanho',
        'icon': 'icon-cattle',
        'link': false,
        'open': false,
        'sub': [
            {
                'name': 'Ativo',
                'link': '/cattle/active',
                'icon': 'icon-cattle-list',
                'chip': false,
                'open': false,
            },
            {
                'name': 'Arquivo',
                'link': '/cattle/inactive',
                'icon': 'icon-cattle-arq',
                'chip': false,
                'open': false,
            },
            {
                'name': 'Externo',
                'link': '/cattle/sires',
                'icon': 'icon-cattle-ext',
                'chip': false,
                'open': false,
            }
          ]
    },
    {
        'name': 'Manejos',
        'icon': 'icon-clipboard-list',
        'link': false,
        'open': false,
        'sub': [
            {
                'name': 'Monta',
                'link': '/events/mounts',
                'icon': 'icon-venus-mars',
                'chip': false,
                'open': false,
            },
            {
                'name': 'Parto',
                'link': '/events/calvings',
                'icon': 'icon-calf',
                'chip': false,
                'open': false,
            },
            // {
            //     'name': 'Vacinação',
            //     'link': '/events/vaccinations',
            //     'icon': 'icon-injection',
            //     'chip': false,
            //     'open': false,
            // },
            {
                'name': 'Desmame',
                'link': '/events/weanings',
                'icon': 'icon-call_split',
                'chip': false,
                'open': false,
            },
            {
                'name': 'Morte',
                'link': '/events/deaths',
                'icon': 'icon-plus',
                'chip': false,
                'open': false,
            },
          ]
    },
    {
        'name': 'Transações',
        'icon': 'icon-attach_money',
        'link': false,
        'open': false,
        'sub': [
            {
                'name': 'Vendas',
                'link': '/transactions/sellings',
                'icon': 'icon-dollar',
                'chip': false,
                'open': false,
            },
            {
                'name': 'Compras',
                'link': '/transactions/buyings',
                'icon': 'icon-dollar',
                'chip': false,
                'open': false,
            },
          ]
    },
];
