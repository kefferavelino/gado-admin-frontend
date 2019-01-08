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
                'link': '/cattle-active',
                'icon': 'icon-cattle-list',
                'chip': false,
                'open': false,
            },
            {
                'name': 'Inativo',
                'link': '/cattle-inactive',
                'icon': 'icon-cattle-arq',
                'chip': false,
                'open': false,
            },
            {
                'name': 'Reprodutores',
                'link': '/sires',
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
                'link': '.',
                'icon': 'icon-add_circle',
                'chip': false,
                'open': false,
            },
            {
                'name': 'Toque',
                'link': '.',
                'icon': 'icon-add_circle',
                'chip': false,
                'open': false,
            },
            {
                'name': 'Parto',
                'link': '.',
                'icon': 'icon-add_circle',
                'chip': false,
                'open': false,
            },
            {
                'name': 'Vacinação',
                'link': '.',
                'icon': 'icon-add_circle',
                'chip': false,
                'open': false,
            }
          ]
    }
];
