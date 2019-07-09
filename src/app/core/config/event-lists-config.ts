export const eventToolbarButtons = [
  {
    'name': 'add',
    'icon': 'icon-plus',
    'action': 'logSelection',
    'tooltip': 'Adicionar'
  },
  {
    'name': 'edit',
    'icon': 'icon-mode_edit',
    'action': 'logSelection',
    'tooltip': 'Editar'
  },
  {
    'name': 'delete',
    'icon': 'icon-delete',
    'action': 'logSelection',
    'tooltip': 'Deletar'
  },
  {
    'name': 'download',
    'icon': 'icon-cloud_download',
    'action': 'exportAsExcel',
    'tooltip': 'Exportar para Excel'
  }
]

export const mountColumns = [
  {
    'header': '#',
    'value': 'id',
    'small-hide': true
  },
  {
    'header': 'Data',
    'value': 'date'
  },
  {
    'header': 'Matriz',
    'value': 'dam.name'
  },
  {
    'header': 'Reprodutor',
    'value': 'sire.name'
  },
  {
    'header': 'Hora',
    'value': 'hour',
    'small-hide': true
  },
  {
    'header': 'Tipo',
    'value': 'type',
    'small-hide': true
  },
  {
    'header': 'Prenha?',
    'value': 'confirmed',
    'small-hide': true
  },
]

export const birthColumns = [

  {
    'header': '#',
    'value': 'id',
    'small-hide': true
  },
  {
    'header': 'Data',
    'value': 'date'
  },
  {
    'header': 'Matriz',
    'value': 'dam.name'
  },
  {
    'header': 'Reprodutor',
    'value': 'sire.name',
    'small-hide': true
  },
  {
    'header': 'Bezerro',
    'value': 'calf.name'
  }
]

export const weaningColumns = [

  {
    'header': '#',
    'value': 'id',
    'small-hide': true
  },
  {
    'header': 'Data',
    'value': 'date'
  },
  {
    'header': 'Bezerro',
    'value': 'calf.name'
  },
  {
    'header': 'Matriz',
    'value': 'dam.name'
  }

]

export const deathColumns = [

  {
    'header': '#',
    'value': 'id',
    'small-hide': true
  },
  {
    'header': 'Animal',
    'value': 'dead.name'
  },
  {
    'header': 'Data',
    'value': 'date'
  },
  {
    'header': 'Cause',
    'value': 'cause'
  },
  {
    'header': 'Idade',
    'value': 'age'
  }
]
