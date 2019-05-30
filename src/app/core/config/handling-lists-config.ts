export const handlingToolbarButtons = [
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
    'value': 'damName'
  },
  {
    'header': 'Reprodutor',
    'value': 'sireName'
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
    'value': 'damName'
  },
  {
    'header': 'Reprodutor',
    'value': 'sireName',
    'small-hide': true
  },
  {
    'header': 'Bezerro',
    'value': 'calfName'
  }
]
