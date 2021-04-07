import { DatePipe, DecimalPipe } from '@angular/common'

export const eventToolbarButtons = [
  {
    'name': 'add',
    'icon': 'plus',
    'action': 'new',
    'tooltip': 'Adicionar'
  },
  {
    'name': 'add-multiple',
    'icon': 'add_multiple',
    'action': 'addMultiple',
    'tooltip': 'Adicionar',
  },
  {
    'name': 'edit',
    'icon': 'mode_edit',
    'action': 'logSelection',
    'tooltip': 'Editar',
    'disabled': true,
  },
  {
    'name': 'delete',
    'icon': 'delete',
    'action': 'deleteMultiple',
    'tooltip': 'Deletar',
    'disabled': true,
  },
  {
    'name': 'download',
    'icon': 'cloud_download',
    'action': 'exportAsExcel',
    'tooltip': 'Exportar para Excel'
  }
]

export const mountColumns = [
  {
    'header': 'Data',
    'value': 'date',
    'pipe': DatePipe,
    'pipeArgs': ['dd/MM/yyyy'],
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

export const calvingColumns = [
  {
    'header': 'Data',
    'value': 'date',
    'pipe': DatePipe,
    'pipeArgs': ['dd/MM/yyyy'],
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
    'header': 'Data',
    'value': 'date',
    'pipe': DatePipe,
    'pipeArgs': ['dd/MM/yyyy'],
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
    'header': 'Animal',
    'value': 'dead.name'
  },
  {
    'header': 'Data',
    'value': 'date',
    'pipe': DatePipe,
    'pipeArgs': ['dd/MM/yyyy'],
  },
  {
    'header': 'Cause',
    'value': 'cause'
  },
  {
    'header': 'Idade',
    'value': 'age',
    'pipe': DecimalPipe,
    'pipeArgs': ['1.2-2'],
  }
]
