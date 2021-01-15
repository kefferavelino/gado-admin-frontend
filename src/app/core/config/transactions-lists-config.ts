import { DatePipe, CurrencyPipe } from '@angular/common'

export const transactionsToolbarButtons = [
  {
    'name': 'add',
    'icon': 'plus',
    'action': 'new',
    'tooltip': 'Adicionar'
  },
  {
    'name': 'edit',
    'icon': 'mode_edit',
    'action': 'logSelection',
    'tooltip': 'Editar'
  },
  {
    'name': 'delete',
    'icon': 'delete',
    'action': 'logSelection',
    'tooltip': 'Deletar'
  },
  {
    'name': 'download',
    'icon': 'cloud_download',
    'action': 'exportAsExcel',
    'tooltip': 'Exportar para Excel'
  }
]

export const transactionsColumns = [
  {
    'header': 'Data',
    'value': 'date',
    'pipe': DatePipe,
    'pipeArgs': ['dd/MM/yyyy'],
  },
  {
    'header': 'Contraparte',
    'value': 'counterpart'
  },
  {
    'header': 'Lote',
    'value': 'lotSize',
    'small-hide': true
  },
  {
    'header': 'Total',
    'value': 'total',
    'pipe': CurrencyPipe,
    'pipeArgs': ['BRL']
  },
]
