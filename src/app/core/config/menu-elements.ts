export const sideMenu = [
    {
        'name': 'Painel',
        'icon': 'icon-line-chart',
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
                'link': '/cattle/cattle-active',
                'icon': 'icon-cattle-list',
                'chip': false,
                'open': false,
            },
            {
                'name': 'Inativo',
                'link': '/cattle/cattle-inactive',
                'icon': 'icon-cattle-arq',
                'chip': false,
                'open': false,
            },
            {
                'name': 'Reprodutores',
                'link': '/cattle/sires',
                'icon': 'icon-cattle-rep',
                'chip': false,
                'open': false,
            }
          ]
    },
    {
        'name': 'Manejos',
        'icon': 'icon-assignment_ind',
        'link': false,
        'open': false,
        'sub': [
            {
                'name': 'Monta',
                'link': '/handling/mounts',
                'icon': 'icon-venus-mars',
                'chip': false,
                'open': false,
            },
            {
                'name': 'Toque',
                'link': '.',
                'icon': 'icon-medicine',
                'chip': false,
                'open': false,
            },
            {
                'name': 'Parto',
                'link': '/handling/calvings',
                'icon': 'icon-calf',
                'chip': false,
                'open': false,
            },
            {
                'name': 'Vacinação',
                'link': '/handling/vaccinations',
                'icon': 'icon-injection',
                'chip': false,
                'open': false,
            },
            {
                'name': 'Desmame',
                'link': '/handling/weanings',
                'icon': 'icon-call_split',
                'chip': false,
                'open': false,
            }
          ]
    }
];
