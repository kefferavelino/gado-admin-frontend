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
    'value': 'id'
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
    'value': 'hour'
  },
  {
    'header': 'Tipo',
    'value': 'type'
  },
  {
    'header': 'Prenha?',
    'value': 'confirmed'
  },
]

export const birthColumns = [

  {
    'header': '#',
    'value': 'id'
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
    'header': 'Bezerro',
    'value': 'calfName'
  }
]
